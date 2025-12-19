import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

function QuizTaker({ sessionId }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { quizId } = useParams();
  const quiz = location.state?.quiz;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(600);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // Mental health assessment questions based on quiz type
  const getQuestions = () => {
    switch(quizId) {
      case 'phq9':
        return {
          questions: [
            "Little interest or pleasure in doing things",
            "Feeling down, depressed, or hopeless",
            "Trouble falling or staying asleep, or sleeping too much",
            "Feeling tired or having little energy",
            "Poor appetite or overeating",
            "Feeling bad about yourself or that you are a failure",
            "Trouble concentrating on things",
            "Moving or speaking slowly, or being fidgety or restless",
            "Thoughts that you would be better off dead or hurting yourself"
          ],
          options: [
            { label: "Not at all", value: 0 },
            { label: "Several days", value: 1 },
            { label: "More than half the days", value: 2 },
            { label: "Nearly every day", value: 3 }
          ]
        };
      
      case 'gad7':
        return {
          questions: [
            "Feeling nervous, anxious, or on edge",
            "Not being able to stop or control worrying",
            "Worrying too much about different things",
            "Trouble relaxing",
            "Being so restless that it's hard to sit still",
            "Becoming easily annoyed or irritable",
            "Feeling afraid as if something awful might happen"
          ],
          options: [
            { label: "Not at all", value: 0 },
            { label: "Several days", value: 1 },
            { label: "More than half the days", value: 2 },
            { label: "Nearly every day", value: 3 }
          ]
        };
      
      case 'pss10':
        return {
          questions: [
            "Been upset because of something that happened unexpectedly",
            "Felt unable to control important things in your life",
            "Felt nervous and stressed",
            "Felt confident about your ability to handle personal problems",
            "Felt that things were going your way",
            "Found that you could not cope with all the things you had to do",
            "Been able to control irritations in your life",
            "Felt that you were on top of things",
            "Been angered because of things outside of your control",
            "Felt difficulties were piling up so high you could not overcome them"
          ],
          options: [
            { label: "Never", value: 0 },
            { label: "Almost never", value: 1 },
            { label: "Sometimes", value: 2 },
            { label: "Fairly often", value: 3 },
            { label: "Very often", value: 4 }
          ]
        };
      
      case 'wellness':
        return {
          questions: [
            "I feel satisfied with my life",
            "I have meaningful relationships",
            "I feel energized and motivated most days",
            "I am able to manage my emotions effectively",
            "I feel hopeful about the future",
            "I get enough restful sleep",
            "I engage in activities I enjoy",
            "I feel connected to others",
            "I am able to cope with stress",
            "I take care of my physical health",
            "I feel a sense of purpose",
            "I am comfortable asking for help when needed"
          ],
          options: [
            { label: "Strongly disagree", value: 0 },
            { label: "Disagree", value: 1 },
            { label: "Neutral", value: 2 },
            { label: "Agree", value: 3 },
            { label: "Strongly agree", value: 4 }
          ]
        };
      
      default:
        return { questions: [], options: [] };
    }
  };

  const questionData = getQuestions();

  useEffect(() => {
    if (!quiz) {
      navigate('/quizzes');
      return;
    }
    setQuizStarted(true);
  }, [quiz, navigate]);

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      handleSubmitQuiz();
    }
  }, [quizStarted, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerValue) => {
    setSelectedAnswer(answerValue);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < questionData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      handleSubmitQuiz(newAnswers);
    }
  };

  const handleSubmitQuiz = (finalAnswers = answers) => {
    const score = finalAnswers.reduce((sum, val) => sum + val, 0);
    const totalTime = 600 - timeLeft;
    const timeTaken = formatTime(totalTime);

    navigate('/quiz-results', {
      state: {
        quizTitle: quiz.title,
        quizId: quizId,
        score,
        totalQuestions: questionData.questions.length,
        answers: finalAnswers,
        timeTaken
      }
    });
  };

  if (!quiz) return null;

  const progress = ((currentQuestion + 1) / questionData.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to exit? Your progress will be lost.')) {
              navigate('/quizzes');
            }
          }}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Exit Assessment</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800">{quiz.title}</h1>
            <div className="flex items-center gap-2 text-orange-600 font-semibold">
              <Clock size={20} />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>
          
          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Question {currentQuestion + 1} of {questionData.questions.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
              Question {currentQuestion + 1}
            </span>
            <h2 className="text-2xl font-bold text-gray-800">
              Over the last 2 weeks, how often have you been bothered by:
            </h2>
            <p className="text-xl text-gray-700 mt-4">{questionData.questions[currentQuestion]}</p>
          </div>

          <div className="space-y-3">
            {questionData.options.map((option, index) => {
              const isSelected = selectedAnswer === option.value;
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option.value)}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">{option.label}</span>
                    {isSelected && (
                      <CheckCircle className="text-purple-600" size={24} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleNextQuestion}
          disabled={selectedAnswer === null}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
            selectedAnswer === null
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
          }`}
        >
          {currentQuestion === questionData.questions.length - 1 ? 'Submit Assessment' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}

export default QuizTaker;