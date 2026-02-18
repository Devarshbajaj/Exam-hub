import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AdminExams.css';

function AdminExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchExams();
  }, [page, search]);

  const fetchExams = async () => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (search) params.search = search;

      const response = await axios.get('/api/exams', { params });
      setExams(response.data.exams);
      setPagination(response.data.pagination);
    } catch (err) {
      setError('Failed to fetch exams');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (examId) => {
    if (!window.confirm('Are you sure you want to delete this exam?')) return;

    try {
      await axios.delete(`/api/exams/${examId}`);
      setSuccess('Exam deleted successfully');
      setExams(exams.filter(e => e._id !== examId));
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete exam');
    }
  };

  if (loading && exams.length === 0) {
    return <div className="loading"><div className="spinner"></div> Loading exams...</div>;
  }

  return (
    <div className="admin-exams-container">
      <div className="admin-header">
        <div>
          <h1>📋 Manage Exams</h1>
          <p>Create, edit, and manage all exams</p>
        </div>
        <Link to="/admin/create-exam" className="btn-primary">
          ➕ Create New Exam
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search exams..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="search-input"
        />
      </div>

      {exams.length === 0 ? (
        <div className="no-exams">
          <p>📭 No exams found</p>
          <Link to="/admin/create-exam" className="btn-primary">Create Your First Exam</Link>
        </div>
      ) : (
        <>
          <div className="exams-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Subject</th>
                  <th>Duration</th>
                  <th>Total Marks</th>
                  <th>Questions</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam._id}>
                    <td className="exam-title">
                      <strong>{exam.title}</strong>
                      <br />
                      <small>{exam.description.substring(0, 40)}...</small>
                    </td>
                    <td>{exam.subject}</td>
                    <td>{exam.duration} mins</td>
                    <td>{exam.totalMarks}</td>
                    <td>{exam.questionCount || 0}</td>
                    <td>
                      <span className={`status-badge ${exam.isActive ? 'active' : 'inactive'}`}>
                        {exam.isActive ? '✓ Active' : '✗ Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/admin/edit-exam/${exam._id}`}
                          className="btn-small btn-primary"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(exam._id)}
                          className="btn-small btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default AdminExams;
