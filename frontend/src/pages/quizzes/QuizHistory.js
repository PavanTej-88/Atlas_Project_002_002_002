import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Trophy, TrendingUp, Clock, Award } from 'lucide-react';

function QuizHistory({ sessionId }) {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    averageScore: 0,
    bestScore: 0,
    totalTime: 0
  });

  useEffect(() => {
    loadHistory();
  }, [sessionId]);

  const loadHistory = () => {
    try {
      const savedHistory = localStorage.getItem(`quiz-history-${sessionId}`);
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory);
        setHistory(parsedHistory);
        calculateStats(parsedHistory);
      }
    } catch (error) {
      console.error('Error loading quiz history:', error);
    }
  };

  const calculateStats = (historyData) => {
    if (historyData.length === 0) return;

    const totalQuizzes = historyData.length;
    const totalScore = historyData.reduce((sum, quiz) => sum + quiz.percentage, 0);
    const averageScore = Math.round(totalScore / totalQuizzes);
    const bestScore = Math.max(...historyData.map(quiz => quiz.percentage));
    
    setStats({
      totalQuizzes,
      averageScore,
      bestScore,
      totalTime: historyData.length * 5
    });
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600 bg-green-50';
    if (percentage >= 75) return 'text-blue-600 bg-blue-50';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-orange-600 bg-orange-50';
  };

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear your quiz history?')) {
      localStorage.removeItem(`quiz-history-${sessionId}`);
      setHistory([]);
      setStats({ totalQuizzes: 0, averageScore: 0, bestScore: 0, totalTime: 0 });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/quizzes')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Quizzes</span>
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-8">Quiz History</h1>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Trophy className="text-yellow-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Total Quizzes</p>
            <p className="text-3xl font-bold text-gray-800">{stats.totalQuizzes}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <TrendingUp className="text-blue-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Average Score</p>
            <p className="text-3xl font-bold text-gray-800">{stats.averageScore}%</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Award className="text-green-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Best Score</p>
            <p className="text-3xl font-bold text-gray-800">{stats.bestScore}%</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Clock className="text-purple-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">Quizzes Taken</p>
            <p className="text-3xl font-bold text-gray-800">{stats.totalQuizzes}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Attempts</h2>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Clear History
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="text-center py-12">
              <Trophy className="mx-auto text-gray-300 mb-4" size={64} />
              <p className="text-gray-500 text-lg">No quiz history yet</p>
              <p className="text-gray-400 text-sm mt-2">Take your first quiz to see your progress!</p>
              <button
                onClick={() => navigate('/quizzes')}
                className="mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Start a Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((quiz, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${getScoreColor(quiz.percentage)}`}>
                      <span className="text-2xl font-bold">{quiz.percentage}%</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{quiz.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {quiz.date}
                        </span>
                        <span>
                          Score: {quiz.score}/{quiz.total}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-medium ${getScoreColor(quiz.percentage)}`}>
                    {quiz.percentage >= 90 ? 'Excellent' : 
                     quiz.percentage >= 75 ? 'Great' :
                     quiz.percentage >= 60 ? 'Good' : 'Keep Trying'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizHistory;