import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Results.css';

function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchResults();
  }, [page]);

  // Auto refresh every 30 seconds to check if results are available
  useEffect(() => {
    const interval = setInterval(() => {
      fetchResults();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [page]);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/results/my-results', {
        params: { page, limit: 10 }
      });

      setResults(response.data.results);
      setPagination(response.data.pagination);
      setError('');
    } catch (err) {
      setError('Failed to fetch results');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div> Loading results...</div>;
  }

  const availableResults = results.filter(r => r.isResultAvailable);
  const stats = availableResults.length > 0 ? {
    totalAttempts: pagination.total,
    passed: availableResults.filter(r => r.status === 'pass').length,
    avgScore: availableResults.reduce((sum, r) => sum + r.score, 0) / (availableResults.length || 1),
    avgPercentage: availableResults.reduce((sum, r) => sum + r.percentage, 0) / (availableResults.length || 1)
  } : null;

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>📊 My Results</h1>
        <p>View your exam performance</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {results.length > 0 && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalAttempts}</h3>
            <p>Total Attempts</p>
          </div>
          <div className="stat-card">
            <h3>{Math.round(stats.avgScore)}</h3>
            <p>Average Score</p>
          </div>
          <div className="stat-card">
            <h3>{Math.round(stats.avgPercentage)}%</h3>
            <p>Average Percentage</p>
          </div>
          <div className="stat-card">
            <h3>{Math.round(stats.passed)}</h3>
            <p>Passed Exams</p>
          </div>
        </div>
      )}

      {results.length === 0 ? (
        <div className="no-results">
          <p>📭 No exam results yet</p>
          <Link to="/exams" className="btn-primary">Start an Exam →</Link>
        </div>
      ) : (
        <>
          <div className="results-list">
            {results.map((result) => (
              <div key={result._id} className={`result-card ${result.status || 'pending'}`}>
                <div className="result-card-header">
                  <div className="result-exam-info">
                    <h3>{result.examId?.title || 'Exam'}</h3>
                    <p className="result-date">
                      {new Date(result.submittedAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  <div className={`result-status ${result.status || 'pending'}`}>
                    {result.isResultAvailable ? (
                      result.status === 'pass' ? '✓ PASS' : '✗ FAIL'
                    ) : (
                      '⏳ PENDING'
                    )}
                  </div>
                </div>

                {result.isResultAvailable ? (
                  <>
                    <div className="result-details">
                      <div className="detail-item">
                        <span className="detail-label">Score</span>
                        <span className="detail-value">{result.score}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Percentage</span>
                        <span className="detail-value">{result.percentage}%</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Time Spent</span>
                        <span className="detail-value">
                          {Math.floor(result.timeSpent / 60)} mins
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Correct Answers</span>
                        <span className="detail-value">
                          {result.answers.filter(a => a.isCorrect).length}/{result.answers.length}
                        </span>
                      </div>
                    </div>

                    <div className="result-progress">
                      <div className="progress-bar">
                        <div
                          className={`progress-fill ${result.status}`}
                          style={{ width: `${result.percentage}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{result.percentage}% Score</span>
                    </div>

                    <Link
                      to={`/exam/${result.examId?._id || result.examId}/attempt`}
                      className={`btn-small ${result.status === 'pass' ? 'btn-primary' : 'btn-danger'}`}
                      style={{ display: 'inline-block' }}
                    >
                      {result.status === 'pass' ? 'Retake Exam' : 'Try Again'}
                    </Link>
                  </>
                ) : (
                  <div className="result-pending">
                    <div className="pending-icon">⏳</div>
                    <h4>Results Coming Soon!</h4>
                    <p>Your results will be available in approximately <strong>{result.hoursRemaining || 24} hour(s)</strong></p>
                    <p className="pending-message">
                      📧 A confirmation email has been sent to you.<br/>
                      📊 Your detailed results will be available after evaluation.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {pagination && pagination.pages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="btn-primary btn-small"
              >
                ← Previous
              </button>
              <span className="page-info">Page {page} of {pagination.pages}</span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === pagination.pages}
                className="btn-primary btn-small"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Results;
