'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../dashboard/dashboard.css';
import './admin.css';

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    setUser(parsedUser);
  }, [router]);

  const students = [
    { id: 1, name: 'Arun Sharma', regNo: 'CS2021001', dept: 'Computer Science', year: 3, score: 92, risk: 'Low', attendance: 95 },
    { id: 2, name: 'Priya Kumari', regNo: 'CS2021002', dept: 'Computer Science', year: 3, score: 88, risk: 'Low', attendance: 92 },
    { id: 3, name: 'Rajesh Kumar', regNo: 'IT2021015', dept: 'IT', year: 3, score: 75, risk: 'Medium', attendance: 78 },
    { id: 4, name: 'Sneha Patel', regNo: 'EC2021008', dept: 'Electronics', year: 2, score: 85, risk: 'Low', attendance: 88 },
    { id: 5, name: 'Vikram Singh', regNo: 'ME2021022', dept: 'Mechanical', year: 4, score: 58, risk: 'High', attendance: 65 },
    { id: 6, name: 'Anita Desai', regNo: 'CS2021045', dept: 'Computer Science', year: 2, score: 95, risk: 'Low', attendance: 98 },
    { id: 7, name: 'Karthik Reddy', regNo: 'IT2021033', dept: 'IT', year: 4, score: 68, risk: 'Medium', attendance: 72 },
    { id: 8, name: 'Meera Nair', regNo: 'EC2021019', dept: 'Electronics', year: 3, score: 82, risk: 'Low', attendance: 85 },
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
          <Link href="/admin" className="nav-item active">
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">Admin Panel</span>
          </Link>
          <Link href="/dashboard" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button onClick={() => {
            localStorage.clear();
            router.push('/login');
          }} className="logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Logout</span>
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1 className="page-title">Admin Dashboard ⚙️</h1>
            <p className="page-subtitle">Manage students and view analytics</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card info">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-label">Total Students</div>
              <div className="stat-value">1,245</div>
              <div className="stat-change positive">+12% this month</div>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-label">Top Performers</div>
              <div className="stat-value">342</div>
              <div className="stat-change positive">27.5% of total</div>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <div className="stat-label">At Risk</div>
              <div className="stat-value">87</div>
              <div className="stat-change negative">Needs attention</div>
            </div>
          </div>

          <div className="stat-card primary">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-label">Avg. Performance</div>
              <div className="stat-value">82.3%</div>
              <div className="stat-change positive">+3.2% improvement</div>
            </div>
          </div>
        </div>

        {/* Student Table */}
        <div className="dashboard-card table-card">
          <div className="card-header">
            <h3 className="card-title">Student Management</h3>
            <div className="table-actions">
              <input type="search" placeholder="Search students..." className="search-input" />
              <select className="filter-select">
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>IT</option>
                <option>Electronics</option>
                <option>Mechanical</option>
              </select>
              <button className="btn-export">📥 Export CSV</button>
            </div>
          </div>
          <div className="card-content">
            <div className="table-wrapper">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Reg. No</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Predicted Score</th>
                    <th>Attendance</th>
                    <th>Risk Level</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id}>
                      <td>{student.regNo}</td>
                      <td>
                        <div className="student-name">
                          <div className="student-avatar">{student.name.charAt(0)}</div>
                          <span>{student.name}</span>
                        </div>
                      </td>
                      <td>{student.dept}</td>
                      <td>Year {student.year}</td>
                      <td>
                        <div className="score-badge">{student.score}%</div>
                      </td>
                      <td>
                        <div className="attendance-badge">{student.attendance}%</div>
                      </td>
                      <td>
                        <span className={`risk-badge ${student.risk.toLowerCase()}`}>
                          {student.risk}
                        </span>
                      </td>
                      <td>
                        <button className="btn-action">View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Department Analytics */}
        <div className="admin-grid">
          <div className="dashboard-card">
            <h3 className="card-title">Department-wise Performance</h3>
            <div className="dept-stats">
              {[
                { dept: 'Computer Science', avg: 85, students: 450, color: '#6366F1' },
                { dept: 'Information Technology', avg: 82, students: 380, color: '#8B5CF6' },
                { dept: 'Electronics', avg: 79, students: 290, color: '#3B82F6' },
                { dept: 'Mechanical', avg: 76, students: 125, color: '#F59E0B' },
              ].map((dept, index) => (
                <div key={index} className="dept-item">
                  <div className="dept-header">
                    <span className="dept-name">{dept.dept}</span>
                    <span className="dept-avg" style={{ color: dept.color }}>{dept.avg}%</span>
                  </div>
                  <div className="dept-bar">
                    <div
                      className="dept-fill"
                      style={{ width: `${dept.avg}%`, background: dept.color }}
                    ></div>
                  </div>
                  <div className="dept-count">{dept.students} students</div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Monthly Reports</h3>
            <div className="reports-list">
              <div className="report-item">
                <div className="report-icon">📄</div>
                <div className="report-info">
                  <div className="report-name">December 2024 Report</div>
                  <div className="report-date">Generated on Dec 20, 2024</div>
                </div>
                <button className="btn-download">Download</button>
              </div>
              <div className="report-item">
                <div className="report-icon">📄</div>
                <div className="report-info">
                  <div className="report-name">November 2024 Report</div>
                  <div className="report-date">Generated on Nov 30, 2024</div>
                </div>
                <button className="btn-download">Download</button>
              </div>
              <div className="report-item">
                <div className="report-icon">📄</div>
                <div className="report-info">
                  <div className="report-name">October 2024 Report</div>
                  <div className="report-date">Generated on Oct 31, 2024</div>
                </div>
                <button className="btn-download">Download</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
