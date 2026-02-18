import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './ExamList.css';

function ExamList() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchExams();
  }, [page, search, subject]);

  const fetchExams = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 10,
        ...(search && { search }),
        ...(subject && { subject })
      };

      const response = await axios.get('/api/exams', { params });
      setExams(response.data.exams);
      setPagination(response.data.pagination);
      setError('');
    } catch (err) {
      setError('Failed to fetch exams');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setPage(1);
  };

  const handleSubjectFilter = (e) => {
    const value = e.target.value;
    setSubject(value);
    setPage(1);
  };

  if (loading && exams.length === 0) {
    return <div className="loading"><div className="spinner"></div> Loading exams...</div>;
  }

  return (
    <div className="exam-list-container">
      <div className="exam-list-header">
        <h1>📚 Available Exams</h1>
        <p>Select an exam to begin</p>
      </div>

      <div className="exam-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search exam..."
            value={search}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        <select value={subject} onChange={handleSubjectFilter} className="filter-select">
          <option value="">All Subjects</option>
          <option value="Math">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
          <option value="English">English</option>
          <option value="History">History</option>
          <option value="Geography">Geography</option>
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {exams.length === 0 ? (
        <div className="no-exams">
          <p>📭 No exams available matching your criteria</p>
        </div>
      ) : (
        <>
          <div className="exams-grid">
            {exams.map((exam) => (
              <div key={exam._id} className="exam-card">
                <div className="exam-card-header">
                  <h3>{exam.title}</h3>
                  <span className="subject-badge">{exam.subject}</span>
                </div>

                <p className="exam-description">{exam.description}</p>

                <div className="exam-info">
                  <div className="info-item">
                    <span className="label">⏱️ Duration</span>
                    <span className="value">{exam.duration} mins</span>
                  </div>
                  <div className="info-item">
                    <span className="label">⭐ Total Marks</span>
                    <span className="value">{exam.totalMarks}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">✅ Passing Marks</span>
                    <span className="value">{exam.passingMarks}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">❓ Questions</span>
                    <span className="value">{exam.questionCount || 0}</span>
                  </div>
                </div>

                {exam.instructions && (
                  <div className="exam-instructions">
                    <strong>📋 Instructions:</strong> {exam.instructions}
                  </div>
                )}

                <Link to={`/exam/${exam._id}/attempt`} className="btn-primary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                  Start Exam →
                </Link>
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

export default ExamList;
