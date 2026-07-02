'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './dashboard.css';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  studentId?: number;
  registerNumber?: string;
  department?: string;
  year?: number;
}

interface DashboardStats {
  predictedScore: number;
  attendance: number;
  riskLevel: string;
  studyHours: number;
  targetScore: number;
  recentPredictions: any[];
  achievements: any[];
  alerts: any[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardStats = async (token: string, studentId: number) => {
    try {
      const response = await fetch(`/api/dashboard?studentId=${studentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard stats');
      }

      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchDashboardStats(token, parsedUser.studentId);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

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
          <Link href="/dashboard" className="nav-item active">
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
          <Link href="/study-tracker" className="nav-item">
            <span className="nav-icon">📚</span>
            <span className="nav-text">Study Tracker</span>
          </Link>
          <Link href="/chatbot" className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-text">AI Chatbot</span>
          </Link>
          {user?.role === 'admin' && (
            <Link href="/admin" className="nav-item">
              <span className="nav-icon">⚙️</span>
              <span className="nav-text">Admin Panel</span>
            </Link>
          )}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome back, {user?.name}! 👋</h1>
            <p className="dashboard-subtitle">{user?.department} - Year {user?.year}</p>
          </div>
          <div className="header-actions">
            <button className="icon-btn">🔔</button>
            <div className="user-avatar">{user?.name?.charAt(0)}</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card success">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-label">Predicted Score</div>
              <div className="stat-value">{stats?.predictedScore || 0}%</div>
              <div className="stat-change positive">+5.2% from last month</div>
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <div className="stat-label">Attendance</div>
              <div className="stat-value">{stats?.attendance || 0}%</div>
              <div className="stat-change positive">+2.1% from last month</div>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <div className="stat-label">Risk Level</div>
              <div className="stat-value">{stats?.riskLevel || 'Low'}</div>
              <div className="stat-change neutral">Stable</div>
            </div>
          </div>

          <div className="stat-card primary">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <div className="stat-label">Study Hours</div>
              <div className="stat-value">{stats?.studyHours || 0}h</div>
              <div className="stat-change positive">+3.5h this week</div>
            </div>
          </div>
        </div>

        {/* Charts and Content */}
        <div className="dashboard-grid">
          {/* Performance Chart */}
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <h3 className="card-title">Performance Trend</h3>
              <select className="chart-filter">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            <div className="card-content">
              <div className="chart-placeholder">
                <div className="chart-bars">
                  <div className="chart-bar" style={{height: '60%'}}></div>
                  <div className="chart-bar" style={{height: '75%'}}></div>
                  <div className="chart-bar" style={{height: '70%'}}></div>
                  <div className="chart-bar" style={{height: '85%'}}></div>
                  <div className="chart-bar" style={{height: '80%'}}></div>
                  <div className="chart-bar" style={{height: '90%'}}></div>
                  <div className="chart-bar" style={{height: '88%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Target Progress */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Target Achievement</h3>
            </div>
            <div className="card-content">
              <div className="progress-item">
                <div className="progress-header">
                  <span>Overall Score</span>
                  <span className="progress-value">85%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '85%'}}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span>Attendance</span>
                  <span className="progress-value">92%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill info" style={{width: '92%'}}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span>Assignments</span>
                  <span className="progress-value">78%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill warning" style={{width: '78%'}}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-header">
                  <span>Study Hours</span>
                  <span className="progress-value">65%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill danger" style={{width: '65%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Recent Achievements 🏆</h3>
            </div>
            <div className="card-content">
              <div className="achievement-item">
                <div className="achievement-icon">🎯</div>
                <div className="achievement-content">
                  <div className="achievement-title">Perfect Attendance</div>
                  <div className="achievement-desc">100% attendance for 2 weeks</div>
                </div>
                <div className="achievement-points">+50 pts</div>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">📚</div>
                <div className="achievement-content">
                  <div className="achievement-title">Study Streak</div>
                  <div className="achievement-desc">7 days in a row</div>
                </div>
                <div className="achievement-points">+30 pts</div>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">⭐</div>
                <div className="achievement-content">
                  <div className="achievement-title">Top Performer</div>
                  <div className="achievement-desc">Scored above 90%</div>
                </div>
                <div className="achievement-points">+100 pts</div>
              </div>
            </div>
          </div>

          {/* Smart Alerts */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Smart Alerts 🔔</h3>
            </div>
            <div className="card-content">
              <div className="alert-item success">
                <div className="alert-icon">✅</div>
                <div className="alert-content">
                  <div className="alert-title">Great Progress!</div>
                  <div className="alert-desc">You're on track to achieve your target score</div>
                </div>
              </div>
              <div className="alert-item warning">
                <div className="alert-icon">⚠️</div>
                <div className="alert-content">
                  <div className="alert-title">Increase Study Hours</div>
                  <div className="alert-desc">You need 2 more hours daily to reach your goal</div>
                </div>
              </div>
              <div className="alert-item info">
                <div className="alert-icon">💡</div>
                <div className="alert-content">
                  <div className="alert-title">New Recommendation</div>
                  <div className="alert-desc">Check out personalized study plan for Mathematics</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Quick Actions</h3>
            </div>
            <div className="card-content">
              <div className="quick-actions">
                <Link href="/prediction" className="action-btn primary">
                  <span className="action-icon">🎯</span>
                  <span className="action-text">New Prediction</span>
                </Link>
                <Link href="/study-tracker" className="action-btn success">
                  <span className="action-icon">📚</span>
                  <span className="action-text">Log Study Hours</span>
                </Link>
                <Link href="/chatbot" className="action-btn info">
                  <span className="action-icon">🤖</span>
                  <span className="action-text">Ask AI</span>
                </Link>
                <Link href="/analytics" className="action-btn warning">
                  <span className="action-icon">📊</span>
                  <span className="action-text">View Analytics</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
