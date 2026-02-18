import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalExams: 0,
    totalStudents: 0,
    totalAttempts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const examsRes = await axios.get('/api/exams');
      setStats(prev => ({
        ...prev,
        totalExams: examsRes.data.pagination.total
      }));
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>👨‍💼 Admin Dashboard</h1>
        <p>Welcome, {user?.name}! Manage your examination system</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <h3>{stats.totalExams || 0}</h3>
          <p>Total Exams</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <h3>Manage</h3>
          <p>Student Exams</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <h3>View</h3>
          <p>Analytics</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">➕</div>
          <h3>Create</h3>
          <p>New Exams</p>
        </div>
      </div>

      <div className="action-buttons">
        <Link to="/admin/create-exam" className="btn-primary btn-small">
          ➕ Create New Exam
        </Link>
        <Link to="/admin/exams" className="btn-secondary btn-small">
          📋 Manage Exams
        </Link>
      </div>

      <div className="tips-section">
        <h2>📋 Quick Stats</h2>
        <div className="info-cards">
          <div className="info-card">
            <h4>📈 Active Exams</h4>
            <p>Monitor all active exams and student attempts</p>
          </div>
          <div className="info-card">
            <h4>🎯 Performance Analytics</h4>
            <p>View detailed exam performance and analytics</p>
          </div>
          <div className="info-card">
            <h4>⚙️ Exam Configuration</h4>
            <p>Create, update, and manage exam questions</p>
          </div>
          <div className="info-card">
            <h4>📊 Results Management</h4>
            <p>Track student results and performance data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
