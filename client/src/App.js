import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import './styles/global.css';

// Components
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ExamList from './pages/ExamList';
import ExamAttempt from './pages/ExamAttempt';
import Results from './pages/Results';
import AdminExams from './pages/AdminExams';
import CreateExam from './pages/CreateExam';
import EditExam from './pages/EditExam';
import Leaderboard from './pages/Leaderboard';

const ProtectedRoute = ({ component, requiredRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} />;
  }

  return component;
};

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <Router>
      <Navbar />
      <main className="container" style={{ minHeight: '100vh', paddingTop: '20px', paddingBottom: '20px' }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Student Routes */}
          <Route path="/student" element={<ProtectedRoute component={<StudentDashboard />} requiredRole="student" />} />
          <Route path="/exams" element={<ProtectedRoute component={<ExamList />} requiredRole="student" />} />
          <Route path="/exam/:id/attempt" element={<ProtectedRoute component={<ExamAttempt />} requiredRole="student" />} />
          <Route path="/my-results" element={<ProtectedRoute component={<Results />} requiredRole="student" />} />
          <Route path="/leaderboard" element={<ProtectedRoute component={<Leaderboard />} />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute component={<AdminDashboard />} requiredRole="admin" />} />
          <Route path="/admin/exams" element={<ProtectedRoute component={<AdminExams />} requiredRole="admin" />} />
          <Route path="/admin/create-exam" element={<ProtectedRoute component={<CreateExam />} requiredRole="admin" />} />
          <Route path="/admin/edit-exam/:id" element={<ProtectedRoute component={<EditExam />} requiredRole="admin" />} />

          {/* Default Route */}
          <Route path="/" element={user ? (user.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/student" />) : <Navigate to="/login" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default function AppWrapper() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
