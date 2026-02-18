import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginAsAdmin, setLoginAsAdmin] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(loginAsAdmin ? '/admin' : '/student');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role) => {
    setLoading(true);
    try {
      const demoEmail = role === 'admin' ? 'admin@exam.com' : 'student@exam.com';
      const demoPassword = 'password123';
      await login(demoEmail, demoPassword);
      navigate(role === 'admin' ? '/admin' : '/student');
    } catch (err) {
      setError('Demo login failed. Please use manual login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🔐 Login to ExamHub</h1>
          <p>Access your exam platform</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-divider">OR</div>

        <div className="demo-login">
          <p className="small-text">Try Demo Account</p>
          <div className="demo-buttons">
            <button
              onClick={() => handleDemoLogin('student')}
              className="btn-primary btn-small"
              disabled={loading}
              style={{ flex: 1 }}
            >
              Student Demo 👨‍🎓
            </button>
            <button
              onClick={() => handleDemoLogin('admin')}
              className="btn-secondary btn-small"
              disabled={loading}
              style={{ flex: 1 }}
            >
              Admin Demo 👨‍💼
            </button>
          </div>
        </div>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
