import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CreateExam.css';

function CreateExam() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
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

  const addQuestion = () => {
    if (!currentQuestion.questionText || currentQuestion.options.some(opt => !opt)) {
      setError('Please fill all fields in the question');
      return;
    }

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
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleCreateExam = async () => {
    if (!examData.title || !examData.description || !examData.subject) {
      setError('Please fill all required fields');
      return;
    }

    if (questions.length === 0) {
      setError('Please add at least one question');
      return;
    }

    setLoading(true);
    try {
      // Create exam
      const examRes = await axios.post('/api/exams', examData);
      const examId = examRes.data.exam._id;

      // Add questions
      for (let q of questions) {
        await axios.post('/api/questions', {
          examId,
          questionText: q.questionText,
          options: q.options,
          correctAnswer: q.correctAnswer,
          marks: q.marks,
          explanation: q.explanation
        });
      }

      navigate('/admin/exams');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create exam');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-exam-container">
      <div className="exam-header">
        <h1>📝 Create New Exam</h1>
        <div className="steps-indicator">
          <div className={`step ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`}>
            <span>1</span>
            <p>Exam Details</p>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`}>
            <span>2</span>
            <p>Add Questions</p>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step === 3 ? 'active' : step > 3 ? 'completed' : ''}`}>
            <span>3</span>
            <p>Review & Create</p>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {step === 1 && (
        <div className="form-card">
          <h2>📋 Exam Details</h2>
          
          <div className="form-group">
            <label>Exam Title *</label>
            <input
              type="text"
              value={examData.title}
              onChange={(e) => handleExamChange('title', e.target.value)}
              placeholder="e.g., Mathematics Final Exam"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              value={examData.description}
              onChange={(e) => handleExamChange('description', e.target.value)}
              placeholder="Describe the exam..."
              rows="3"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Subject *</label>
              <select
                value={examData.subject}
                onChange={(e) => handleExamChange('subject', e.target.value)}
              >
                <option value="">Select Subject</option>
                <option value="Math">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (minutes) *</label>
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
              <label>Total Marks *</label>
              <input
                type="number"
                value={examData.totalMarks}
                onChange={(e) => handleExamChange('totalMarks', e.target.value)}
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Passing Marks *</label>
              <input
                type="number"
                value={examData.passingMarks}
                onChange={(e) => handleExamChange('passingMarks', e.target.value)}
                min="1"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Instructions</label>
            <textarea
              value={examData.instructions}
              onChange={(e) => handleExamChange('instructions', e.target.value)}
              placeholder="Special instructions for students..."
              rows="3"
            ></textarea>
          </div>

          <button onClick={() => setStep(2)} className="btn-primary" style={{ width: '100%' }}>
            Next: Add Questions →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="form-card">
          <h2>❓ Add Questions</h2>

          <div className="question-form">
            <div className="form-group">
              <label>Question Text *</label>
              <textarea
                value={currentQuestion.questionText}
                onChange={(e) => handleQuestionChange('questionText', e.target.value)}
                placeholder="Enter your question..."
                rows="2"
              ></textarea>
            </div>

            <label>Options *</label>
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

            <div className="form-row">
              <div className="form-group">
                <label>Marks for this Question *</label>
                <input
                  type="number"
                  value={currentQuestion.marks}
                  onChange={(e) => handleQuestionChange('marks', e.target.value)}
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Explanation</label>
              <textarea
                value={currentQuestion.explanation}
                onChange={(e) => handleQuestionChange('explanation', e.target.value)}
                placeholder="Explain the correct answer..."
                rows="2"
              ></textarea>
            </div>

            <button onClick={addQuestion} className="btn-success" style={{ width: '100%' }}>
              ➕ Add Question
            </button>
          </div>

          <div className="questions-list">
            <h3>Added Questions ({questions.length})</h3>
            {questions.map((q, index) => (
              <div key={index} className="question-item">
                <div className="question-info">
                  <strong>Q{index + 1}: {q.questionText.substring(0, 50)}...</strong>
                  <small>Marks: {q.marks}</small>
                </div>
                <button
                  onClick={() => removeQuestion(index)}
                  className="btn-danger btn-small"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          <div className="navigation-buttons">
            <button onClick={() => setStep(1)} className="btn-primary btn-small">
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={questions.length === 0}
              className="btn-primary btn-small"
            >
              Next: Review →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="form-card">
          <h2>✓ Review & Create</h2>

          <div className="review-section">
            <h3>Exam Configuration</h3>
            <div className="review-grid">
              <div className="review-item">
                <label>Title:</label>
                <p>{examData.title}</p>
              </div>
              <div className="review-item">
                <label>Subject:</label>
                <p>{examData.subject}</p>
              </div>
              <div className="review-item">
                <label>Duration:</label>
                <p>{examData.duration} minutes</p>
              </div>
              <div className="review-item">
                <label>Total Marks:</label>
                <p>{examData.totalMarks}</p>
              </div>
              <div className="review-item">
                <label>Passing Marks:</label>
                <p>{examData.passingMarks}</p>
              </div>
              <div className="review-item">
                <label>Number of Questions:</label>
                <p>{questions.length}</p>
              </div>
            </div>
          </div>

          <div className="review-section">
            <h3>Questions Summary</h3>
            <ol className="questions-summary">
              {questions.map((q, index) => (
                <li key={index}>
                  <strong>{q.questionText}</strong>
                  <p>Marks: {q.marks}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="navigation-buttons">
            <button onClick={() => setStep(2)} className="btn-primary btn-small">
              ← Back
            </button>
            <button
              onClick={handleCreateExam}
              disabled={loading}
              className="btn-success"
              style={{ flex: 1, padding: '12px' }}
            >
              {loading ? 'Creating Exam...' : '🎉 Create Exam'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateExam;
