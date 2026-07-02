import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { predictions, studyTracker, achievements, alerts, students } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { getAuthToken, verifyToken } from '@/utils/auth';

export async function GET(request: NextRequest) {
  try {
    const token = getAuthToken(request);
    
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    
    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    let studentId = payload.studentId;

    const url = new URL(request.url);
    const queryStudentIdStr = url.searchParams.get('studentId');
    const queryStudentId = queryStudentIdStr && queryStudentIdStr !== 'undefined' ? parseInt(queryStudentIdStr) : null;

    if (payload.role === 'admin') {
      if (queryStudentId) {
        studentId = queryStudentId;
      } else {
        const allStudents = await db.select().from(students).limit(1);
        if (allStudents && allStudents.length > 0) {
          studentId = allStudents[0].id;
        } else {
          return NextResponse.json({
            predictedScore: 75,
            attendance: 85,
            riskLevel: 'Low',
            studyHours: 42,
            targetScore: 85,
            recentPredictions: [],
            achievements: [],
            alerts: [],
          });
        }
      }
    } else {
      if (!studentId) {
        const student = await db.select().from(students).where(eq(students.userId, payload.userId)).limit(1);
        if (student && student.length > 0) {
          studentId = student[0].id;
        } else {
          return NextResponse.json(
            { error: 'Student profile not found' },
            { status: 404 }
          );
        }
      }
    }

    // Get recent predictions
    const recentPredictions = await db.select()
      .from(predictions)
      .where(eq(predictions.studentId, studentId))
      .orderBy(desc(predictions.createdAt))
      .limit(5);

    // Get study tracker data
    const studyData = await db.select()
      .from(studyTracker)
      .where(eq(studyTracker.studentId, studentId))
      .orderBy(desc(studyTracker.date))
      .limit(7);

    // Calculate total study hours
    const totalStudyHours = studyData.reduce((sum, record) => sum + (record.studyHours || 0), 0);

    // Get achievements
    const studentAchievements = await db.select()
      .from(achievements)
      .where(eq(achievements.studentId, studentId))
      .orderBy(desc(achievements.earnedAt))
      .limit(10);

    // Get alerts
    const studentAlerts = await db.select()
      .from(alerts)
      .where(eq(alerts.studentId, studentId))
      .orderBy(desc(alerts.createdAt))
      .limit(5);

    // Calculate stats from latest prediction or defaults
    const latestPrediction = recentPredictions[0];
    const predictedScore = latestPrediction?.predictedScore || 75;
    const attendance = latestPrediction?.attendance || 85;
    const riskLevel = latestPrediction?.riskLevel || 'Low';

    return NextResponse.json({
      predictedScore: Math.round(predictedScore * 10) / 10,
      attendance: Math.round(attendance * 10) / 10,
      riskLevel,
      studyHours: Math.round(totalStudyHours * 10) / 10,
      targetScore: 85,
      recentPredictions,
      achievements: studentAchievements,
      alerts: studentAlerts,
    });
  } catch (error: any) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
