import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Leaderboard.css';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetchExams();
  }, []);

  useEffect(() => {
    fetchLeaderboard();
  }, [selectedExam]);

  const fetchExams = async () => {
    try {
      const response = await axios.get('/api/exams?limit=100');
      setExams(response.data.exams);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const params = { limit: 20 };
      if (selectedExam) {
        params.examId = selectedExam;
      }

      const response = await axios.get('/api/results/leaderboard', { params });
      setLeaderboard(response.data.leaderboard);
      setError('');
    } catch (err) {
      setError('Failed to fetch leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div> Loading leaderboard...</div>;
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1>🏆 Leaderboard</h1>
        <p>Top performers</p>
      </div>

      <div className="leaderboard-filters">
        <select
          value={selectedExam}
          onChange={(e) => setSelectedExam(e.target.value)}
          className="filter-select"
        >
          <option value="">All Exams</option>
          {exams.map(exam => (
            <option key={exam._id} value={exam._id}>
              {exam.title}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {leaderboard.length === 0 ? (
        <div className="no-results">
          <p>📭 No results available for selected filter</p>
        </div>
      ) : (
        <div className="leaderboard-table-container">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student Name</th>
                <th>Exam</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, index) => (
                <tr key={index} className={`rank-${Math.min(entry.rank, 3)}`}>
                  <td>
                    <div className="rank-badge">
                      {entry.rank === 1 && '🥇'}
                      {entry.rank === 2 && '🥈'}
                      {entry.rank === 3 && '🥉'}
                      {entry.rank > 3 && entry.rank}
                    </div>
                  </td>
                  <td className="student-name">
                    <strong>{entry.name}</strong>
                  </td>
                  <td>{entry.exam}</td>
                  <td className="score">{entry.score}</td>
                  <td>
                    <span className={`percentage-badge ${entry.percentage >= 80 ? 'excellent' : entry.percentage >= 60 ? 'good' : 'average'}`}>
                      {entry.percentage}%
                    </span>
                  </td>
                  <td className="date">
                    {new Date(entry.submittedAt).toLocaleDateString('en-IN', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
