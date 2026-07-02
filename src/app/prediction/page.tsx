'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './prediction.css';

interface User {
  studentId?: number;
  name?: string;
  registerNumber?: string;
  department?: string;
  year?: number;
}

interface PredictionResult {
  predictedScore: number;
  confidence: number;
  category: string;
  riskLevel: string;
  recommendations: string[];
  featureImportance: { [key: string]: number };
}

export default function PredictionPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  
  const [formData, setFormData] = useState({
    studyHours: '5',
    attendance: '85',
    previousMarks: '75',
    internalMarks: '80',
    assignmentScore: '85',
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (name: string, value: number) => {
    setFormData(prev => ({ ...prev, [name]: value.toString() }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          studentId: user?.studentId,
        }),
      });

      if (!response.ok) {
        throw new Error('Prediction failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Failed to get prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <Link href="/" className="sidebar-logo">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduPredict AI</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link href="/dashboard" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </Link>
          <Link href="/prediction" className="nav-item active">
            <span className="nav-icon">🎯</span>
            <span className="nav-text">Prediction</span>
          </Link>
          <Link href="/analytics" className="nav-item">
            <span className="nav-icon">📈</span>
            <span className="nav-text">Analytics</span>
          </Link>
          <Link href="/recommendation" className="nav-item">
            <span className="nav-icon">💡</span>
            <span className="nav-text">Recommendations</span>
          </Link>
          <Link href="/study-tracker" className="nav-item">
            <span className="nav-icon">📚</span>
            <span className="nav-text">Study Tracker</span>
          </Link>
          <Link href="/chatbot" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-text">AI Chatbot</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1 className="page-title">Score Prediction 🎯</h1>
            <p className="page-subtitle">Get AI-powered predictions of your final score</p>
          </div>
          <Link href="/dashboard" className="btn-back">← Back to Dashboard</Link>
        </div>

        <div className="prediction-container">
          <div className="prediction-grid">
            {/* Input Form */}
            <div className="prediction-card">
              <h2 className="card-title">Student Information</h2>
              <div className="student-info">
                <div className="info-item">
                  <span className="info-label">Name:</span>
                  <span className="info-value">{user?.name}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Register Number:</span>
                  <span className="info-value">{user?.registerNumber}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Department:</span>
                  <span className="info-value">{user?.department}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Year:</span>
                  <span className="info-value">Year {user?.year}</span>
                </div>
              </div>

              <h2 className="card-title" style={{ marginTop: '30px' }}>Academic Data</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">
                    Daily Study Hours: <strong>{formData.studyHours}h</strong>
                  </label>
                  <input
                    type="range"
                    name="studyHours"
                    min="0"
                    max="12"
                    step="0.5"
                    value={formData.studyHours}
                    onChange={(e) => handleSliderChange('studyHours', parseFloat(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0h</span>
                    <span>6h</span>
                    <span>12h</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Attendance: <strong>{formData.attendance}%</strong>
                  </label>
                  <input
                    type="range"
                    name="attendance"
                    min="0"
                    max="100"
                    step="1"
                    value={formData.attendance}
                    onChange={(e) => handleSliderChange('attendance', parseFloat(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Previous Semester Marks: <strong>{formData.previousMarks}%</strong>
                  </label>
                  <input
                    type="range"
                    name="previousMarks"
                    min="0"
                    max="100"
                    step="1"
                    value={formData.previousMarks}
                    onChange={(e) => handleSliderChange('previousMarks', parseFloat(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Internal Marks: <strong>{formData.internalMarks}%</strong>
                  </label>
                  <input
                    type="range"
                    name="internalMarks"
                    min="0"
                    max="100"
                    step="1"
                    value={formData.internalMarks}
                    onChange={(e) => handleSliderChange('internalMarks', parseFloat(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Assignment Score: <strong>{formData.assignmentScore}%</strong>
                  </label>
                  <input
                    type="range"
                    name="assignmentScore"
                    min="0"
                    max="100"
                    step="1"
                    value={formData.assignmentScore}
                    onChange={(e) => handleSliderChange('assignmentScore', parseFloat(e.target.value))}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <button type="submit" className="btn-predict" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner-small"></span>
                      Predicting...
                    </>
                  ) : (
                    <>
                      🎯 Predict Score
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Results */}
            {result && (
              <div className="prediction-card result-card">
                <h2 className="card-title">Prediction Results</h2>
                
                <div className="result-score">
                  <div className="score-circle">
                    <svg className="score-svg" viewBox="0 0 200 200">
                      <circle
                        className="score-bg"
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="20"
                      />
                      <circle
                        className="score-progress"
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="20"
                        strokeDasharray={`${(result.predictedScore / 100) * 534} 534`}
                        strokeLinecap="round"
                        transform="rotate(-90 100 100)"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6366F1" />
                          <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="score-text">
                      <div className="score-value">{result.predictedScore.toFixed(1)}%</div>
                      <div className="score-label">Predicted Score</div>
                    </div>
                  </div>
                </div>

                <div className="result-metrics">
                  <div className="metric-item">
                    <div className="metric-icon">📊</div>
                    <div className="metric-content">
                      <div className="metric-label">Category</div>
                      <div className="metric-value">{result.category}</div>
                    </div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-icon">⚡</div>
                    <div className="metric-content">
                      <div className="metric-label">Confidence</div>
                      <div className="metric-value">{result.confidence.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="metric-item">
                    <div className={`metric-icon ${result.riskLevel.toLowerCase()}`}>⚠️</div>
                    <div className="metric-content">
                      <div className="metric-label">Risk Level</div>
                      <div className="metric-value">{result.riskLevel}</div>
                    </div>
                  </div>
                </div>

                <div className="feature-importance">
                  <h3 className="section-title">Feature Importance</h3>
                  {Object.entries(result.featureImportance).map(([key, value]) => (
                    <div key={key} className="importance-item">
                      <span className="importance-label">{key}</span>
                      <div className="importance-bar">
                        <div
                          className="importance-fill"
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                      <span className="importance-value">{value.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>

                <div className="recommendations">
                  <h3 className="section-title">Recommendations</h3>
                  {result.recommendations.map((rec, index) => (
                    <div key={index} className="recommendation-item">
                      <span className="rec-icon">💡</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>

                <Link href="/recommendation" className="btn-view-details">
                  View Detailed Recommendations →
                </Link>
              </div>
            )}

            {!result && (
              <div className="prediction-card placeholder-card">
                <div className="placeholder-content">
                  <div className="placeholder-icon">🎯</div>
                  <h3>Ready to Predict?</h3>
                  <p>Fill in your academic data and click "Predict Score" to get AI-powered predictions with personalized recommendations.</p>
                  <div className="placeholder-features">
                    <div className="feature-tag">✓ 95% Accuracy</div>
                    <div className="feature-tag">✓ Instant Results</div>
                    <div className="feature-tag">✓ Personalized Tips</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
