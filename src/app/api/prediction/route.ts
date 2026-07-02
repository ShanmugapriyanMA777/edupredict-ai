import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { predictions, alerts } from '@/db/schema';
import { getAuthToken, verifyToken } from '@/utils/auth';

// Simple ML Model - Linear Regression with weighted features
function predictScore(data: {
  studyHours: number;
  attendance: number;
  previousMarks: number;
  internalMarks: number;
  assignmentScore: number;
}) {
  const { studyHours, attendance, previousMarks, internalMarks, assignmentScore } = data;

  // Feature weights (based on typical educational importance)
  const weights = {
    studyHours: 0.20,
    attendance: 0.15,
    previousMarks: 0.30,
    internalMarks: 0.20,
    assignmentScore: 0.15,
  };

  // Normalize study hours (0-12 hours to 0-100 scale)
  const normalizedStudyHours = Math.min((studyHours / 8) * 100, 100);

  // Calculate weighted score
  let predictedScore =
    normalizedStudyHours * weights.studyHours +
    attendance * weights.attendance +
    previousMarks * weights.previousMarks +
    internalMarks * weights.internalMarks +
    assignmentScore * weights.assignmentScore;

  // Add some realistic variance based on consistency
  const consistency = Math.abs(attendance - previousMarks) + Math.abs(internalMarks - assignmentScore);
  const varianceFactor = Math.max(0.85, 1 - consistency / 200);
  predictedScore *= varianceFactor;

  // Ensure score is within bounds
  predictedScore = Math.max(0, Math.min(100, predictedScore));

  // Calculate confidence based on data quality
  const dataQuality = (attendance + Math.min(normalizedStudyHours, 100) + 
    (previousMarks > 0 ? 100 : 0) + (internalMarks > 0 ? 100 : 0) + 
    (assignmentScore > 0 ? 100 : 0)) / 5;
  const confidence = Math.min(95, dataQuality * 0.95);

  // Determine category
  let category = '';
  let riskLevel = '';
  
  if (predictedScore >= 90) {
    category = 'Excellent';
    riskLevel = 'Low';
  } else if (predictedScore >= 75) {
    category = 'Good';
    riskLevel = 'Low';
  } else if (predictedScore >= 60) {
    category = 'Average';
    riskLevel = 'Medium';
  } else if (predictedScore >= 40) {
    category = 'Needs Improvement';
    riskLevel = 'High';
  } else {
    category = 'At Risk';
    riskLevel = 'Very High';
  }

  // Generate recommendations
  const recommendations = [];
  
  if (studyHours < 4) {
    recommendations.push('Increase daily study hours to at least 4-5 hours for better performance.');
  }
  
  if (attendance < 75) {
    recommendations.push('Improve attendance to at least 75% to avoid academic penalties.');
  }
  
  if (assignmentScore < 70) {
    recommendations.push('Focus on completing assignments with higher quality and on time.');
  }
  
  if (internalMarks < 70) {
    recommendations.push('Review internal exam topics and practice more regularly.');
  }
  
  if (previousMarks < 60) {
    recommendations.push('Seek help from professors or tutors to strengthen foundational concepts.');
  }

  if (recommendations.length === 0) {
    recommendations.push('Excellent work! Maintain your current study habits.');
    recommendations.push('Consider helping peers to reinforce your own understanding.');
  }

  // Calculate feature importance (as percentages)
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  const featureImportance = {
    'Previous Marks': (weights.previousMarks / totalWeight) * 100,
    'Study Hours': (weights.studyHours / totalWeight) * 100,
    'Internal Marks': (weights.internalMarks / totalWeight) * 100,
    'Attendance': (weights.attendance / totalWeight) * 100,
    'Assignments': (weights.assignmentScore / totalWeight) * 100,
  };

  return {
    predictedScore,
    confidence,
    category,
    riskLevel,
    recommendations,
    featureImportance,
  };
}

export async function POST(request: NextRequest) {
  try {
    const token = getAuthToken(request);
    
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    
    if (!payload || !payload.studentId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { studyHours, attendance, previousMarks, internalMarks, assignmentScore, studentId } = await request.json();

    // Convert to numbers
    const data = {
      studyHours: parseFloat(studyHours),
      attendance: parseFloat(attendance),
      previousMarks: parseFloat(previousMarks),
      internalMarks: parseFloat(internalMarks),
      assignmentScore: parseFloat(assignmentScore),
    };

    // Get prediction
    const result = predictScore(data);

    // Save prediction to database
    await db.insert(predictions).values({
      studentId: payload.studentId,
      studyHours: data.studyHours,
      attendance: data.attendance,
      previousMarks: data.previousMarks,
      internalMarks: data.internalMarks,
      assignmentScore: data.assignmentScore,
      predictedScore: result.predictedScore,
      confidence: result.confidence,
      riskLevel: result.riskLevel,
    });

    // Create alerts based on risk level
    if (result.riskLevel === 'High' || result.riskLevel === 'Very High') {
      await db.insert(alerts).values({
        studentId: payload.studentId,
        message: `Your predicted score is ${result.predictedScore.toFixed(1)}%. Immediate action required!`,
        type: 'danger',
      });
    } else if (result.riskLevel === 'Medium') {
      await db.insert(alerts).values({
        studentId: payload.studentId,
        message: `Your performance can be improved. Check recommendations.`,
        type: 'warning',
      });
    }

    // Check attendance alert
    if (data.attendance < 75) {
      await db.insert(alerts).values({
        studentId: payload.studentId,
        message: `Warning: Your attendance is ${data.attendance}%. Minimum 75% required.`,
        type: 'warning',
      });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Prediction error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
