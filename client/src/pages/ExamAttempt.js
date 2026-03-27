import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ExamAttempt.css';

function ExamAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    fetchExamData();
  }, [id]);

  useEffect(() => {
    if (timeRemaining === null || submitted) return;

    if (timeRemaining === 0) {
      handleSubmit();
      return;
    }

    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeRemaining, submitted]);

  const fetchExamData = async () => {
    try {
      setLoading(true);
      const examRes = await axios.get(`/api/exams/${id}`);
      const questionsRes = await axios.get(`/api/questions/exam/${id}?includeAnswers=false`);

      setExam(examRes.data.exam);
      setQuestions(questionsRes.data.questions);
      setTimeRemaining(examRes.data.exam.duration * 60);

      // Initialize answers object
      const initialAnswers = {};
      questionsRes.data.questions.forEach(q => {
        initialAnswers[q._id] = -1;
      });
      setAnswers(initialAnswers);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to load exam';
      setError(`Error: ${errorMsg}`);
      console.error('Exam fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (index) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion]._id]: index
    });
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (submitted) return;

    try {
      setSubmitted(true);
      const timeSpent = (exam.duration * 60) - timeRemaining;

      const formattedAnswers = questions.map(q => ({
        questionId: q._id,
        selectedOption: answers[q._id] !== undefined ? answers[q._id] : -1
      }));

      const response = await axios.post('/api/results/submit', {
        examId: id,
        answers: formattedAnswers,
        timeSpent
      });

      // Show success modal
      setSuccessMessage(response.data.details.message);
      setShowSuccessModal(true);

      // Auto-navigate after 4 seconds
      setTimeout(() => {
        navigate(`/my-results`);
      }, 4000);
    } catch (err) {
      setError('Failed to submit exam. Please try again.');
      setSubmitted(false);
      console.error(err);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div> Loading exam...</div>;
  }

  if (error) {
    return <div className="error-container"><div className="alert alert-danger">{error}</div></div>;
  }

  if (!exam || questions.length === 0) {
    return <div className="error-container"><div className="alert alert-danger">Exam data not available</div></div>;
  }

  const question = questions[currentQuestion];

  return (
    <div className="exam-attempt-container">
      <div className="exam-header">
        <div className="exam-title">
          <h1>{exam.title}</h1>
          <p>{exam.subject}</p>
        </div>

        <div className={`timer ${timeRemaining < 300 ? 'warning' : ''}`}>
          <div className="timer-label">⏱️ Time Remaining</div>
          <div className="timer-display">{formatTime(timeRemaining)}</div>
        </div>

        <div className="question-counter">
          Question {currentQuestion + 1}/{questions.length}
        </div>
      </div>

      <div className="exam-content">
        <div className="question-section">
          <div className="question-text">
            <h2>{question.questionText}</h2>
          </div>

          <div className="options">
            {question.options.map((option, index) => (
              <label key={index} className="option-label">
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={answers[question._id] === index}
                  onChange={() => handleAnswerChange(index)}
                  className="option-input"
                />
                <span className="option-text">{option.text}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="sidebar">
          <div className="question-navigator">
            <h3>📋 Questions</h3>
            <div className="questions-grid">
              {questions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`question-btn ${currentQuestion === index ? 'active' : ''} ${answers[q._id] !== -1 ? 'answered' : ''}`}
                  title={answers[q._id] !== -1 ? 'Answered' : 'Not answered'}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="legend">
            <div className="legend-item">
              <div className="legend-color active"></div>
              <span>Current</span>
            </div>
            <div className="legend-item">
              <div className="legend-color answered"></div>
              <span>Answered</span>
            </div>
          </div>
        </div>
      </div>

      <div className="exam-navigation">
        <button
          onClick={() => setCurrentQuestion(currentQuestion - 1)}
          disabled={currentQuestion === 0}
          className="btn-primary btn-small"
        >
          ← Previous
        </button>

        {questions.length > 1 && (
          <span className="question-info">
            {currentQuestion + 1} of {questions.length}
          </span>
        )}

        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitted}
            className="btn-success btn-small"
          >
            {submitted ? 'Submitting...' : '✓ Submit Exam'}
          </button>
        ) : (
          <button
            onClick={() => setCurrentQuestion(currentQuestion + 1)}
            disabled={currentQuestion === questions.length - 1}
            className="btn-primary btn-small"
          >
            Next →
          </button>
        )}
      </div>

      {showSuccessModal && (
        <div className="success-modal-overlay">
          <div className="success-modal">
            <div className="success-icon">✓</div>
            <h2>Test Submitted Successfully!</h2>
            <p className="success-message">{successMessage}</p>
            <div className="success-details">
              <p>📧 A confirmation email has been sent to you.</p>
              <p>📊 You will be able to view your detailed results soon.</p>
            </div>
            <button 
              onClick={() => navigate('/my-results')}
              className="btn-success"
            >
              View My Results
            </button>
            <p className="auto-redirect">Redirecting in a moment...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExamAttempt;
