import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AnalysisPage from './pages/AnalysisPage';
import HistoryPage from './pages/HistoryPage';
import QuizzesPage from './pages/quizzes/QuizzesPage';
import QuizTaker from './pages/quizzes/QuizTaker';
import QuizResults from './pages/quizzes/QuizResults';
import QuizHistory from './pages/quizzes/QuizHistory';
import { Toaster } from './components/ui/sonner';
import './App.css';

function App() {
  const [sessionId, setSessionId] = useState(localStorage.getItem('sessionId') || null);

  const handleStartSession = (newSessionId) => {
    setSessionId(newSessionId);
    localStorage.setItem('sessionId', newSessionId);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage onStartSession={handleStartSession} />} />
          <Route path="/analyze" element={<AnalysisPage sessionId={sessionId} />} />
          <Route path="/history" element={<HistoryPage sessionId={sessionId} />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/quiz/:quizId" element={<QuizTaker sessionId={sessionId} />} />
          <Route path="/quiz-results" element={<QuizResults />} />
          <Route path="/quiz-history" element={<QuizHistory sessionId={sessionId} />} />
        </Routes>
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;