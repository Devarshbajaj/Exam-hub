import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CreateExam.css';

function EditExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [examData, setExamData] = useState({
    title: '',
    description: '',
    subject: '',
    duration: 60,
    totalMarks: 100,
    passingMarks: 40,
    instructions: ''
  });

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    marks: 1,
    explanation: ''
  });

  useEffect(() => {
    fetchExamData();
  }, [id]);

  const fetchExamData = async () => {
    try {
      setLoading(true);
      const examRes = await axios.get(`/api/exams/${id}`);
      const questionsRes = await axios.get(`/api/questions/exam/${id}?includeAnswers=true`);

      setExamData(examRes.data.exam);
      setQuestions(questionsRes.data.questions);
    } catch (err) {
      setError('Failed to load exam data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExamChange = (field, value) => {
    setExamData({ ...examData, [field]: value });
  };

  const handleQuestionChange = (field, value) => {
    setCurrentQuestion({ ...currentQuestion, [field]: value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentQuestion.options];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const addQuestion = async () => {
    if (!currentQuestion.questionText || currentQuestion.options.some(opt => !opt)) {
      setError('Please fill all fields in the question');
      return;
    }

    try {
      await axios.post('/api/questions', {
        examId: id,
        questionText: currentQuestion.questionText,
        options: currentQuestion.options,
        correctAnswer: currentQuestion.correctAnswer,
        marks: currentQuestion.marks,
        explanation: currentQuestion.explanation
      });

      setQuestions([...questions, currentQuestion]);
      setCurrentQuestion({
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        marks: 1,
        explanation: ''
      });
      setSuccess('Question added successfully');
      setTimeout(() => setSuccess(''), 2000);
    } catch (err) {
      setError('Failed to add question');
    }
  };

  const removeQuestion = async (questionId) => {
    if (!window.confirm('Delete this question?')) return;

    try {
      await axios.delete(`/api/questions/${questionId}`);
      setQuestions(questions.filter(q => q._id !== questionId));
      setSuccess('Question deleted');
      setTimeout(() => setSuccess(''), 2000);
    } catch (err) {
      setError('Failed to delete question');
    }
  };

  const updateExam = async () => {
    try {
      await axios.put(`/api/exams/${id}`, examData);
      setSuccess('Exam updated successfully');
      setTimeout(() => navigate('/admin/exams'), 2000);
    } catch (err) {
      setError('Failed to update exam');
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div> Loading exam...</div>;
  }

  return (
    <div className="create-exam-container">
      <div className="exam-header">
        <h1>✏️ Edit Exam</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="form-card">
        <h2>📋 Exam Details</h2>

        <div className="form-group">
          <label>Exam Title</label>
          <input
            type="text"
            value={examData.title}
            onChange={(e) => handleExamChange('title', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={examData.description}
            onChange={(e) => handleExamChange('description', e.target.value)}
            rows="3"
          ></textarea>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Subject</label>
            <select
              value={examData.subject}
              onChange={(e) => handleExamChange('subject', e.target.value)}
            >
              <option value="Math">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="English">English</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>
            <input
              type="number"
              value={examData.duration}
              onChange={(e) => handleExamChange('duration', e.target.value)}
              min="5"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Total Marks</label>
            <input
              type="number"
              value={examData.totalMarks}
              onChange={(e) => handleExamChange('totalMarks', e.target.value)}
              min="1"
            />
          </div>

          <div className="form-group">
            <label>Passing Marks</label>
            <input
              type="number"
              value={examData.passingMarks}
              onChange={(e) => handleExamChange('passingMarks', e.target.value)}
              min="1"
            />
          </div>
        </div>

        <button onClick={updateExam} className="btn-primary" style={{ width: '100%', marginTop: '20px' }}>
          💾 Save Changes
        </button>
      </div>

      <div className="form-card">
        <h2>❓ Manage Questions</h2>

        <div className="question-form">
          <div className="form-group">
            <label>New Question Text</label>
            <textarea
              value={currentQuestion.questionText}
              onChange={(e) => handleQuestionChange('questionText', e.target.value)}
              placeholder="Enter your question..."
              rows="2"
            ></textarea>
          </div>

          <label>Options</label>
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="option-input-group">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
              />
              <label className="correct-answer-label">
                <input
                  type="radio"
                  name="correctAnswer"
                  value={index}
                  checked={currentQuestion.correctAnswer === index}
                  onChange={() => handleQuestionChange('correctAnswer', index)}
                />
                Correct
              </label>
            </div>
          ))}

          <div className="form-group">
            <label>Marks</label>
            <input
              type="number"
              value={currentQuestion.marks}
              onChange={(e) => handleQuestionChange('marks', e.target.value)}
              min="1"
            />
          </div>

          <button onClick={addQuestion} className="btn-success" style={{ width: '100%' }}>
            ➕ Add New Question
          </button>
        </div>

        <div className="questions-list">
          <h3>Questions ({questions.length})</h3>
          {questions.map((q, index) => (
            <div key={q._id} className="question-item">
              <div className="question-info">
                <strong>Q{index + 1}: {q.questionText.substring(0, 60)}...</strong>
                <small>Marks: {q.marks}</small>
              </div>
              <button
                onClick={() => removeQuestion(q._id)}
                className="btn-danger btn-small"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
        <button onClick={() => navigate('/admin/exams')} className="btn-primary btn-small" style={{ flex: 1 }}>
          ← Back to Exams
        </button>
      </div>
    </div>
  );
}

export default EditExam;
