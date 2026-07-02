'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../dashboard/dashboard.css';
import './study-tracker.css';

export default function StudyTrackerPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    hours: '2',
    notes: '',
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save study log
    alert('Study log saved successfully!');
    setShowAddModal(false);
    setFormData({ subject: '', hours: '2', notes: '' });
  };

  const subjects = [
    'Data Structures',
    'Machine Learning',
    'Database Systems',
    'Web Development',
    'Mathematics',
  ];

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
          <Link href="/recommendation" className="nav-item">
            <span className="nav-icon">💡</span>
            <span className="nav-text">Recommendations</span>
          </Link>
          <Link href="/study-tracker" className="nav-item active">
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
            <h1 className="page-title">Study Tracker 📚</h1>
            <p className="page-subtitle">Track your daily study hours and progress</p>
          </div>
          <button onClick={() => setShowAddModal(true)} className="btn-add">
            + Log Study Hours
          </button>
        </div>

        <div className="tracker-grid">
          {/* Today's Summary */}
          <div className="dashboard-card">
            <h3 className="card-title">Today's Summary</h3>
            <div className="today-stats">
              <div className="today-stat">
                <div className="stat-icon-large">⏰</div>
                <div>
                  <div className="stat-value-large">6.5h</div>
                  <div className="stat-label-large">Study Hours</div>
                </div>
              </div>
              <div className="today-stat">
                <div className="stat-icon-large">📚</div>
                <div>
                  <div className="stat-value-large">4</div>
                  <div className="stat-label-large">Subjects</div>
                </div>
              </div>
              <div className="today-stat">
                <div className="stat-icon-large">🔥</div>
                <div>
                  <div className="stat-value-large">7</div>
                  <div className="stat-label-large">Day Streak</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Goal */}
          <div className="dashboard-card">
            <h3 className="card-title">Weekly Goal</h3>
            <div className="goal-progress">
              <div className="goal-circle">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#E2E8F0" strokeWidth="12"/>
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="url(#goalGradient)"
                    strokeWidth="12"
                    strokeDasharray="314"
                    strokeDashoffset="94"
                    transform="rotate(-90 60 60)"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="goalGradient">
                      <stop offset="0%" stopColor="#6366F1"/>
                      <stop offset="100%" stopColor="#8B5CF6"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="goal-text">
                  <div className="goal-value">70%</div>
                  <div className="goal-label">Complete</div>
                </div>
              </div>
              <div className="goal-info">
                <div className="goal-stat">
                  <span>Target:</span>
                  <strong>40 hours</strong>
                </div>
                <div className="goal-stat">
                  <span>Achieved:</span>
                  <strong>28 hours</strong>
                </div>
                <div className="goal-stat">
                  <span>Remaining:</span>
                  <strong>12 hours</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Study Logs */}
          <div className="dashboard-card study-logs-card">
            <h3 className="card-title">Recent Study Logs</h3>
            <div className="study-logs">
              <div className="log-item">
                <div className="log-subject">
                  <span className="subject-badge ml">Machine Learning</span>
                  <span className="log-date">Today, 9:00 AM</span>
                </div>
                <div className="log-details">
                  <div className="log-hours">2.5 hours</div>
                  <div className="log-notes">Studied neural networks and backpropagation</div>
                </div>
              </div>
              <div className="log-item">
                <div className="log-subject">
                  <span className="subject-badge ds">Data Structures</span>
                  <span className="log-date">Today, 2:00 PM</span>
                </div>
                <div className="log-details">
                  <div className="log-hours">2 hours</div>
                  <div className="log-notes">Practiced tree algorithms and graph traversal</div>
                </div>
              </div>
              <div className="log-item">
                <div className="log-subject">
                  <span className="subject-badge math">Mathematics</span>
                  <span className="log-date">Yesterday, 7:00 PM</span>
                </div>
                <div className="log-details">
                  <div className="log-hours">1.5 hours</div>
                  <div className="log-notes">Solved calculus problems</div>
                </div>
              </div>
              <div className="log-item">
                <div className="log-subject">
                  <span className="subject-badge web">Web Development</span>
                  <span className="log-date">Yesterday, 10:00 AM</span>
                </div>
                <div className="log-details">
                  <div className="log-hours">3 hours</div>
                  <div className="log-notes">Built React components and API integration</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject-wise Breakdown */}
          <div className="dashboard-card">
            <h3 className="card-title">Subject-wise Breakdown (This Week)</h3>
            <div className="subject-breakdown">
              {[
                { name: 'Machine Learning', hours: 8, color: '#6366F1' },
                { name: 'Data Structures', hours: 7, color: '#8B5CF6' },
                { name: 'Mathematics', hours: 6, color: '#F59E0B' },
                { name: 'Web Development', hours: 5, color: '#22C55E' },
                { name: 'Database Systems', hours: 4, color: '#3B82F6' },
              ].map((subject, index) => (
                <div key={index} className="breakdown-item">
                  <div className="breakdown-header">
                    <span className="breakdown-name">{subject.name}</span>
                    <span className="breakdown-hours">{subject.hours}h</span>
                  </div>
                  <div className="breakdown-bar">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${(subject.hours / 10) * 100}%`,
                        background: subject.color,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Calendar */}
          <div className="dashboard-card calendar-card">
            <h3 className="card-title">Study Calendar</h3>
            <div className="study-calendar">
              <div className="calendar-header">
                <button className="calendar-nav">←</button>
                <div className="calendar-month">December 2024</div>
                <button className="calendar-nav">→</button>
              </div>
              <div className="calendar-grid">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="calendar-day-label">{day}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => (
                  <div
                    key={i}
                    className={`calendar-day ${i < 20 ? 'has-study' : ''} ${i === 19 ? 'today' : ''}`}
                  >
                    <div className="day-number">{i + 1}</div>
                    {i < 20 && <div className="day-indicator"></div>}
                  </div>
                ))}
              </div>
              <div className="calendar-legend">
                <div className="legend-item">
                  <div className="legend-dot active"></div>
                  <span>Study Day</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot"></div>
                  <span>No Study</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Study Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3 className="modal-title">Log Study Hours</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    className="auth-select"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  >
                    <option value="">Select Subject</option>
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Study Hours: {formData.hours}h</label>
                  <input
                    type="range"
                    min="0.5"
                    max="12"
                    step="0.5"
                    value={formData.hours}
                    onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                    className="slider"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Notes (Optional)</label>
                  <textarea
                    className="form-textarea"
                    placeholder="What did you study?"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn-cancel">
                    Cancel
                  </button>
                  <button type="submit" className="btn-submit">
                    Save Log
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
