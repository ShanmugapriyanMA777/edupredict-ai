'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../dashboard/dashboard.css';
import './recommendation.css';

export default function RecommendationPage() {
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
          <Link href="/analytics" className="nav-item">
            <span className="nav-icon">📈</span>
            <span className="nav-text">Analytics</span>
          </Link>
          <Link href="/recommendation" className="nav-item active">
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
            <h1 className="page-title">AI Recommendations 💡</h1>
            <p className="page-subtitle">Personalized suggestions to improve your performance</p>
          </div>
          <Link href="/dashboard" className="btn-back">← Back to Dashboard</Link>
        </div>

        <div className="recommendation-grid">
          {/* Current Status */}
          <div className="dashboard-card status-card">
            <h3 className="card-title">Current Status</h3>
            <div className="status-content">
              <div className="status-score">
                <div className="score-circle-small">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" strokeWidth="10"/>
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="url(#statusGradient)"
                      strokeWidth="10"
                      strokeDasharray="283"
                      strokeDashoffset="42"
                      transform="rotate(-90 50 50)"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="statusGradient">
                        <stop offset="0%" stopColor="#22C55E"/>
                        <stop offset="100%" stopColor="#10B981"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="score-text-small">
                    <div className="score-value-small">85%</div>
                  </div>
                </div>
                <div className="status-info">
                  <div className="status-label">Current Performance</div>
                  <div className="status-category good">Good Performance</div>
                  <div className="status-desc">You're on track to achieve your goals!</div>
                </div>
              </div>
            </div>
          </div>

          {/* Priority Actions */}
          <div className="dashboard-card priority-card">
            <h3 className="card-title">Priority Actions 🎯</h3>
            <div className="priority-actions">
              <div className="priority-item high">
                <div className="priority-badge">High Priority</div>
                <div className="priority-content">
                  <h4>Increase Mathematics Study Hours</h4>
                  <p>Your Mathematics score is below target. Dedicate 2 additional hours daily to improve fundamentals.</p>
                </div>
              </div>
              <div className="priority-item medium">
                <div className="priority-badge">Medium Priority</div>
                <div className="priority-content">
                  <h4>Improve Assignment Submission Rate</h4>
                  <p>Complete pending assignments and maintain consistent submission schedule.</p>
                </div>
              </div>
              <div className="priority-item low">
                <div className="priority-badge">Low Priority</div>
                <div className="priority-content">
                  <h4>Join Study Groups</h4>
                  <p>Collaborative learning can help reinforce concepts and discover new perspectives.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Study Plan */}
          <div className="dashboard-card">
            <h3 className="card-title">Personalized Study Plan 📚</h3>
            <div className="study-plan">
              <div className="plan-day">
                <div className="plan-day-header">
                  <span className="day-name">Monday</span>
                  <span className="day-hours">6 hours</span>
                </div>
                <div className="plan-subjects">
                  <div className="plan-subject">
                    <span className="subject-dot math"></span>
                    <span>Mathematics (2h) - Calculus revision</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot ds"></span>
                    <span>Data Structures (2h) - Tree algorithms</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot ml"></span>
                    <span>Machine Learning (2h) - Neural networks</span>
                  </div>
                </div>
              </div>
              <div className="plan-day">
                <div className="plan-day-header">
                  <span className="day-name">Tuesday</span>
                  <span className="day-hours">5 hours</span>
                </div>
                <div className="plan-subjects">
                  <div className="plan-subject">
                    <span className="subject-dot math"></span>
                    <span>Mathematics (2h) - Practice problems</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot web"></span>
                    <span>Web Development (2h) - React components</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot db"></span>
                    <span>Database (1h) - SQL queries</span>
                  </div>
                </div>
              </div>
              <div className="plan-day">
                <div className="plan-day-header">
                  <span className="day-name">Wednesday</span>
                  <span className="day-hours">6 hours</span>
                </div>
                <div className="plan-subjects">
                  <div className="plan-subject">
                    <span className="subject-dot math"></span>
                    <span>Mathematics (2.5h) - Mock test</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot ml"></span>
                    <span>Machine Learning (2h) - Practice coding</span>
                  </div>
                  <div className="plan-subject">
                    <span className="subject-dot ds"></span>
                    <span>Data Structures (1.5h) - Revision</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resource Recommendations */}
          <div className="dashboard-card">
            <h3 className="card-title">Recommended Resources 📖</h3>
            <div className="resources">
              <div className="resource-item">
                <div className="resource-icon">📺</div>
                <div className="resource-content">
                  <h4>Khan Academy - Calculus</h4>
                  <p>Comprehensive video tutorials for mathematics fundamentals</p>
                  <a href="#" className="resource-link">View Course →</a>
                </div>
              </div>
              <div className="resource-item">
                <div className="resource-icon">📚</div>
                <div className="resource-content">
                  <h4>GeeksforGeeks - Data Structures</h4>
                  <p>Practice problems and detailed explanations</p>
                  <a href="#" className="resource-link">Start Learning →</a>
                </div>
              </div>
              <div className="resource-item">
                <div className="resource-icon">💻</div>
                <div className="resource-content">
                  <h4>Coursera - ML Specialization</h4>
                  <p>Andrew Ng's machine learning course</p>
                  <a href="#" className="resource-link">Enroll Now →</a>
                </div>
              </div>
              <div className="resource-item">
                <div className="resource-icon">🎓</div>
                <div className="resource-content">
                  <h4>MIT OpenCourseWare</h4>
                  <p>Free lecture notes and problem sets</p>
                  <a href="#" className="resource-link">Explore →</a>
                </div>
              </div>
            </div>
          </div>

          {/* Tips & Strategies */}
          <div className="dashboard-card tips-card">
            <h3 className="card-title">Study Tips & Strategies 💡</h3>
            <div className="tips-grid">
              <div className="tip-item">
                <div className="tip-icon">🎯</div>
                <h4>Active Recall</h4>
                <p>Test yourself regularly instead of passive reading. Studies show 50% better retention.</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">🔄</div>
                <h4>Spaced Repetition</h4>
                <p>Review material at increasing intervals: 1 day, 3 days, 1 week, 2 weeks.</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">⏰</div>
                <h4>Pomodoro Technique</h4>
                <p>Study for 25 minutes, take 5 minute break. Maintains focus and prevents burnout.</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">🗺️</div>
                <h4>Mind Mapping</h4>
                <p>Visualize connections between concepts for better understanding and memory.</p>
              </div>
            </div>
          </div>

          {/* Goal Tracking */}
          <div className="dashboard-card">
            <h3 className="card-title">Target Achievement Plan 🎯</h3>
            <div className="goal-tracking">
              <div className="goal-item">
                <div className="goal-header">
                  <span className="goal-name">Mathematics Improvement</span>
                  <span className="goal-progress-value">65% → 80%</span>
                </div>
                <div className="goal-bar">
                  <div className="goal-fill" style={{ width: '75%' }}></div>
                </div>
                <div className="goal-timeline">Timeline: 4 weeks | On Track ✅</div>
              </div>
              <div className="goal-item">
                <div className="goal-header">
                  <span className="goal-name">Assignment Completion Rate</span>
                  <span className="goal-progress-value">78% → 95%</span>
                </div>
                <div className="goal-bar">
                  <div className="goal-fill warning" style={{ width: '60%' }}></div>
                </div>
                <div className="goal-timeline">Timeline: 2 weeks | Needs Attention ⚠️</div>
              </div>
              <div className="goal-item">
                <div className="goal-header">
                  <span className="goal-name">Overall GPA</span>
                  <span className="goal-progress-value">8.2 → 8.5</span>
                </div>
                <div className="goal-bar">
                  <div className="goal-fill success" style={{ width: '85%' }}></div>
                </div>
                <div className="goal-timeline">Timeline: 3 months | Excellent Progress 🎉</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
