import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

function StudentDashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>👨‍🎓 Welcome, {user?.name}!</h1>
        <p>Your exam platform is ready</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <h3>Browse Exams</h3>
          <p>View and attempt available exams</p>
          <Link to="/exams" className="btn-primary btn-small">Go to Exams</Link>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <h3>My Results</h3>
          <p>Check your exam results and scores</p>
          <Link to="/my-results" className="btn-primary btn-small">View Results</Link>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <h3>Leaderboard</h3>
          <p>See how you rank among other students</p>
          <Link to="/leaderboard" className="btn-primary btn-small">View Ranking</Link>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <h3>Tips & Tricks</h3>
          <p>Tips for better exam performance</p>
          <Link to="/exams" className="btn-primary btn-small">Learn More</Link>
        </div>
      </div>

      <div className="tips-section">
        <h2>💡 Exam Tips</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <h4>Read Carefully</h4>
            <p>Take time to read each question carefully before answering.</p>
          </div>
          <div className="tip-card">
            <h4>Manage Time</h4>
            <p>Keep track of time and don't spend too much on one question.</p>
          </div>
          <div className="tip-card">
            <h4>Review Answers</h4>
            <p>If possible, review your answers before submitting.</p>
          </div>
          <div className="tip-card">
            <h4>Stay Calm</h4>
            <p>Stay focused and calm throughout the exam.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
