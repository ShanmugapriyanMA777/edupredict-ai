'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../dashboard/dashboard.css';
import './analytics.css';

export default function AnalyticsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  return (
    <div className="dashboard-layout">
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
          <Link href="/prediction" className="nav-item">
            <span className="nav-icon">🎯</span>
            <span className="nav-text">Prediction</span>
          </Link>
          <Link href="/analytics" className="nav-item active">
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

      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1 className="page-title">Advanced Analytics 📈</h1>
            <p className="page-subtitle">Comprehensive analysis of your academic performance</p>
          </div>
          <Link href="/dashboard" className="btn-back">← Back to Dashboard</Link>
        </div>

        <div className="analytics-grid">
          {/* Performance Distribution */}
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <h3 className="card-title">Performance Distribution</h3>
              <select className="chart-filter">
                <option>Current Semester</option>
                <option>Last Semester</option>
                <option>Academic Year</option>
              </select>
            </div>
            <div className="card-content">
              <div className="distribution-chart">
                <div className="distribution-bar excellent">
                  <div className="bar-container">
                    <div className="bar-fill" style={{ height: '85%' }}></div>
                  </div>
                  <div className="bar-label">Excellent<br/>85%</div>
                </div>
                <div className="distribution-bar good">
                  <div className="bar-container">
                    <div className="bar-fill" style={{ height: '70%' }}></div>
                  </div>
                  <div className="bar-label">Good<br/>70%</div>
                </div>
                <div className="distribution-bar average">
                  <div className="bar-container">
                    <div className="bar-fill" style={{ height: '55%' }}></div>
                  </div>
                  <div className="bar-label">Average<br/>55%</div>
                </div>
                <div className="distribution-bar poor">
                  <div className="bar-container">
                    <div className="bar-fill" style={{ height: '30%' }}></div>
                  </div>
                  <div className="bar-label">Poor<br/>30%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject-wise Performance */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Subject-wise Performance</h3>
            </div>
            <div className="card-content">
              <div className="subject-item">
                <div className="subject-info">
                  <span className="subject-name">Data Structures</span>
                  <span className="subject-score">92%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div className="subject-item">
                <div className="subject-info">
                  <span className="subject-name">Machine Learning</span>
                  <span className="subject-score">88%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill info" style={{ width: '88%' }}></div>
                </div>
              </div>
              <div className="subject-item">
                <div className="subject-info">
                  <span className="subject-name">Database Systems</span>
                  <span className="subject-score">85%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="subject-item">
                <div className="subject-info">
                  <span className="subject-name">Web Development</span>
                  <span className="subject-score">78%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill warning" style={{ width: '78%' }}></div>
                </div>
              </div>
              <div className="subject-item">
                <div className="subject-info">
                  <span className="subject-name">Mathematics</span>
                  <span className="subject-score">65%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill danger" style={{ width: '65%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Progress */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Monthly Progress Trend</h3>
            </div>
            <div className="card-content">
              <div className="line-chart">
                <svg viewBox="0 0 400 200" className="chart-svg">
                  <polyline
                    points="20,150 70,120 120,100 170,90 220,75 270,65 320,60 370,55"
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  {[20, 70, 120, 170, 220, 270, 320, 370].map((x, i) => (
                    <circle
                      key={i}
                      cx={x}
                      cy={[150, 120, 100, 90, 75, 65, 60, 55][i]}
                      r="5"
                      fill="#6366F1"
                    />
                  ))}
                </svg>
                <div className="chart-labels">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                </div>
              </div>
            </div>
          </div>

          {/* Study Hours Analysis */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Study Hours Analysis</h3>
            </div>
            <div className="card-content">
              <div className="study-stats">
                <div className="study-stat">
                  <div className="stat-icon-large">📚</div>
                  <div className="stat-info">
                    <div className="stat-value-large">42h</div>
                    <div className="stat-label-large">This Week</div>
                  </div>
                </div>
                <div className="study-stat">
                  <div className="stat-icon-large">⏰</div>
                  <div className="stat-info">
                    <div className="stat-value-large">6h</div>
                    <div className="stat-label-large">Daily Average</div>
                  </div>
                </div>
              </div>
              <div className="weekly-chart">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                  <div key={day} className="day-bar">
                    <div className="day-fill-container">
                      <div
                        className="day-fill"
                        style={{ height: `${[70, 85, 75, 90, 65, 80, 60][i]}%` }}
                      ></div>
                    </div>
                    <div className="day-label">{day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Strengths & Weaknesses</h3>
            </div>
            <div className="card-content">
              <div className="strength-section">
                <h4 className="section-subtitle">💪 Strengths</h4>
                <div className="strength-list">
                  <div className="strength-item success">
                    <span className="strength-icon">✓</span>
                    <span>Excellent attendance record (95%)</span>
                  </div>
                  <div className="strength-item success">
                    <span className="strength-icon">✓</span>
                    <span>Strong performance in technical subjects</span>
                  </div>
                  <div className="strength-item success">
                    <span className="strength-icon">✓</span>
                    <span>Consistent study schedule</span>
                  </div>
                </div>
              </div>
              <div className="weakness-section">
                <h4 className="section-subtitle">📉 Areas to Improve</h4>
                <div className="strength-list">
                  <div className="strength-item warning">
                    <span className="strength-icon">!</span>
                    <span>Mathematics needs more practice</span>
                  </div>
                  <div className="strength-item warning">
                    <span className="strength-icon">!</span>
                    <span>Assignment submission can be improved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparative Analysis */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Class Comparative Analysis</h3>
            </div>
            <div className="card-content">
              <div className="comparison-item">
                <div className="comparison-header">
                  <span>Your Score</span>
                  <span className="comparison-value">85%</span>
                </div>
                <div className="comparison-bars">
                  <div className="comparison-bar you" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="comparison-item">
                <div className="comparison-header">
                  <span>Class Average</span>
                  <span className="comparison-value">72%</span>
                </div>
                <div className="comparison-bars">
                  <div className="comparison-bar average" style={{ width: '72%' }}></div>
                </div>
              </div>
              <div className="comparison-item">
                <div className="comparison-header">
                  <span>Top Performer</span>
                  <span className="comparison-value">95%</span>
                </div>
                <div className="comparison-bars">
                  <div className="comparison-bar top" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div className="ranking-badge">
                <div className="rank-icon">🏆</div>
                <div className="rank-info">
                  <div className="rank-position">Rank #8</div>
                  <div className="rank-total">out of 60 students</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
