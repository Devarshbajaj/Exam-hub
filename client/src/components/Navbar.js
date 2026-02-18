import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📝</span> ExamHub
        </Link>

        <div className="navbar-menu">
          {!user ? (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link btn-primary">Register</Link>
            </>
          ) : (
            <>
              <div className="nav-user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role === 'admin' ? '👨‍💼 Admin' : '👨‍🎓 Student'}</span>
              </div>

              {user.role === 'student' && (
                <>
                  <Link to="/exams" className="nav-link">Exams</Link>
                  <Link to="/my-results" className="nav-link">Results</Link>
                  <Link to="/leaderboard" className="nav-link">Leaderboard</Link>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Link to="/admin/exams" className="nav-link">Manage Exams</Link>
                  <Link to="/admin/create-exam" className="nav-link">Create Exam</Link>
                </>
              )}

              <button onClick={handleLogout} className="btn-danger btn-small">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
