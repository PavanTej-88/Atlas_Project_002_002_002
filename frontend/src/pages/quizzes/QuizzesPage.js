import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Clock, Heart, AlertCircle, Activity } from 'lucide-react';

function QuizzesPage() {
  const navigate = useNavigate();
  
  const quizzes = [
    {
      id: 'phq9',
      title: 'PHQ-9 Depression Assessment',
      description: 'Patient Health Questionnaire - Assess depression symptoms over the past 2 weeks',
      questions: 9,
      duration: '5 min',
      category: 'Depression',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      id: 'gad7',
      title: 'GAD-7 Anxiety Assessment',
      description: 'Generalized Anxiety Disorder scale - Measure anxiety levels',
      questions: 7,
      duration: '3 min',
      category: 'Anxiety',
      color: 'from-purple-400 to-pink-500'
    },
    {
      id: 'pss10',
      title: 'Perceived Stress Scale (PSS-10)',
      description: 'Assess your stress levels over the past month',
      questions: 10,
      duration: '5 min',
      category: 'Stress',
      color: 'from-orange-400 to-red-500'
    },
    {
      id: 'wellness',
      title: 'Mental Wellness Check',
      description: 'General emotional wellbeing and life satisfaction assessment',
      questions: 12,
      duration: '7 min',
      category: 'Wellbeing',
      color: 'from-green-400 to-teal-500'
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Depression': return 'bg-blue-100 text-blue-700';
      case 'Anxiety': return 'bg-purple-100 text-purple-700';
      case 'Stress': return 'bg-orange-100 text-orange-700';
      case 'Wellbeing': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getIcon = (category) => {
    switch (category) {
      case 'Depression': return Heart;
      case 'Anxiety': return AlertCircle;
      case 'Stress': return Activity;
      case 'Wellbeing': return Brain;
      default: return Brain;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mb-4">
            <Heart size={48} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Mental Health Assessments</h1>
          <p className="text-gray-600 text-lg mb-4">Evidence-based screening tools to understand your mental wellness</p>
          
          <div className="max-w-3xl mx-auto bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-left">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-semibold text-yellow-800 mb-1">Medical Disclaimer</p>
                <p className="text-yellow-700">
                  These assessments are screening tools only and do not provide medical diagnoses. 
                  If you're experiencing mental health concerns, please consult a qualified healthcare professional. 
                  In case of emergency, call your local crisis hotline or emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <Heart className="mx-auto text-purple-600 mb-2" size={32} />
            <p className="text-2xl font-bold text-gray-800">4</p>
            <p className="text-gray-600 text-sm">Assessment Tools</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <Clock className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-2xl font-bold text-gray-800">3-7 min</p>
            <p className="text-gray-600 text-sm">Average Duration</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <Brain className="mx-auto text-green-600 mb-2" size={32} />
            <p className="text-2xl font-bold text-gray-800">Evidence-Based</p>
            <p className="text-gray-600 text-sm">Clinical Standards</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {quizzes.map((quiz) => {
            const IconComponent = getIcon(quiz.category);
            return (
              <div
                key={quiz.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className={`h-32 bg-gradient-to-r ${quiz.color} flex items-center justify-center`}>
                  <IconComponent size={64} className="text-white opacity-80" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800">{quiz.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(quiz.category)}`}>
                      {quiz.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{quiz.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Brain size={16} />
                      {quiz.questions} questions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {quiz.duration}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate(`/quiz/${quiz.id}`, { 
                      state: { 
                        quiz: {
                          id: quiz.id,
                          title: quiz.title,
                          description: quiz.description,
                          questions: quiz.questions,
                          duration: quiz.duration,
                          category: quiz.category,
                          color: quiz.color
                        }
                      } 
                    })}
                    className={`w-full bg-gradient-to-r ${quiz.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all`}
                  >
                    Start Assessment
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate('/quiz-history')}
            className="bg-white text-gray-700 px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            View Assessment History
          </button>
        </div>

        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="font-bold text-red-800 mb-2">Need Immediate Help?</h3>
          <p className="text-red-700 text-sm mb-3">
            If you're in crisis or thinking about self-harm:
          </p>
          <ul className="text-red-700 text-sm space-y-1">
            <li>• <strong>National Suicide Prevention Lifeline:</strong> 988 (US)</li>
            <li>• <strong>Crisis Text Line:</strong> Text HOME to 741741</li>
            <li>• <strong>International:</strong> Visit findahelpline.com</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default QuizzesPage;