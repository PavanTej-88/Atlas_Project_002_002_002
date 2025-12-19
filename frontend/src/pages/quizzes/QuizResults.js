import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Info, TrendingUp, Heart, Lightbulb, BookOpen, Download, Calendar, Share2, CheckCircle2, BarChart3 } from 'lucide-react';

function QuizResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const { quizTitle, quizId, score, totalQuestions, answers, timeTaken } = location.state || {};
  const [showActionPlan, setShowActionPlan] = useState(false);

  if (!location.state) {
    navigate('/quizzes');
    return null;
  }

  // Calculate category breakdown for visual chart
  const getCategoryBreakdown = () => {
    const noSymptoms = answers.filter(a => a === 0).length;
    const mild = answers.filter(a => a === 1).length;
    const moderate = answers.filter(a => a === 2).length;
    const severe = answers.filter(a => a >= 3).length;
    
    return [
      { label: 'Not at all', count: noSymptoms, color: 'bg-green-500', percentage: (noSymptoms / totalQuestions) * 100 },
      { label: 'Several days', count: mild, color: 'bg-blue-500', percentage: (mild / totalQuestions) * 100 },
      { label: 'More than half', count: moderate, color: 'bg-yellow-500', percentage: (moderate / totalQuestions) * 100 },
      { label: 'Nearly every day', count: severe, color: 'bg-red-500', percentage: (severe / totalQuestions) * 100 }
    ];
  };

  const categoryBreakdown = getCategoryBreakdown();

  const getDetailedAnalysis = () => {
    const highResponses = answers.filter(a => a >= 2).length;
    const lowResponses = answers.filter(a => a === 0).length;
    
    switch(quizId) {
      case 'phq9':
        return {
          severity: score <= 4 ? 'Minimal Depression' : 
                   score <= 9 ? 'Mild Depression' :
                   score <= 14 ? 'Moderate Depression' :
                   score <= 19 ? 'Moderately Severe Depression' : 'Severe Depression',
          color: score <= 4 ? 'text-green-600' : 
                score <= 9 ? 'text-blue-600' :
                score <= 14 ? 'text-yellow-600' :
                score <= 19 ? 'text-orange-600' : 'text-red-600',
          bgColor: score <= 4 ? 'bg-green-50' : 
                  score <= 9 ? 'bg-blue-50' :
                  score <= 14 ? 'bg-yellow-50' :
                  score <= 19 ? 'bg-orange-50' : 'bg-red-50',
          maxScore: 27,
          emoji: score <= 4 ? '😊' : score <= 9 ? '🙂' : score <= 14 ? '😐' : score <= 19 ? '😔' : '😢',
          insights: [
            {
              title: 'Response Pattern',
              content: `You reported experiencing symptoms with varying frequency. ${highResponses} questions indicated more frequent symptoms, while ${lowResponses} showed minimal impact.`
            },
            {
              title: 'Key Observations',
              content: score <= 9 
                ? 'Your responses suggest you may be experiencing some mood changes, which is common and can often be managed with self-care strategies.'
                : score <= 14
                ? 'Your responses indicate moderate symptoms that may be affecting your daily functioning. This is a good time to focus on mental health support.'
                : 'Your responses suggest significant symptoms that deserve attention and professional support.'
            }
          ],
          actionPlan: score <= 9 ? [
            { step: 1, action: 'Start a mood journal - track your feelings daily', timeframe: 'This week' },
            { step: 2, action: 'Establish a consistent sleep schedule (7-9 hours)', timeframe: 'Immediate' },
            { step: 3, action: 'Add 20 minutes of physical activity daily', timeframe: 'This week' },
            { step: 4, action: 'Schedule social time with friends/family', timeframe: 'This week' },
            { step: 5, action: 'Retake assessment in 2 weeks', timeframe: '2 weeks' }
          ] : score <= 14 ? [
            { step: 1, action: 'Research therapists in your area', timeframe: 'This week' },
            { step: 2, action: 'Schedule initial therapy consultation', timeframe: 'Within 2 weeks' },
            { step: 3, action: 'Implement daily self-care routine', timeframe: 'Immediate' },
            { step: 4, action: 'Join a support group (online or in-person)', timeframe: 'This month' },
            { step: 5, action: 'Follow up with assessment in 1 month', timeframe: '1 month' }
          ] : [
            { step: 1, action: 'Contact a mental health professional TODAY', timeframe: 'Today' },
            { step: 2, action: 'Reach out to a trusted friend or family member', timeframe: 'Today' },
            { step: 3, action: 'Call 988 if experiencing crisis', timeframe: 'If needed' },
            { step: 4, action: 'Schedule psychiatric evaluation', timeframe: 'This week' },
            { step: 5, action: 'Create a daily safety/wellness plan', timeframe: 'This week' }
          ],
          strategies: score <= 9 ? [
            'Maintain a regular sleep schedule (7-9 hours)',
            'Engage in physical activity for 30 minutes daily',
            'Practice mindfulness or meditation',
            'Stay connected with supportive friends and family',
            'Limit alcohol and maintain a healthy diet',
            'Set small, achievable daily goals'
          ] : score <= 14 ? [
            'Consider talking to a counselor or therapist',
            'Establish a daily routine with structure',
            'Practice self-compassion and positive self-talk',
            'Engage in activities you used to enjoy',
            'Join a support group',
            'Track your mood to identify patterns'
          ] : [
            'Reach out to a mental health professional soon',
            'Talk to someone you trust about how you\'re feeling',
            'Avoid isolation - maintain social connections',
            'Create a safety plan if needed',
            'Consider medication evaluation with a psychiatrist',
            'Practice immediate self-care: rest, nutrition, gentle movement'
          ],
          resources: [
            { name: 'Find a Therapist', desc: 'Psychology Today therapist finder', link: 'psychologytoday.com' },
            { name: 'BetterHelp', desc: 'Online therapy platform', link: 'betterhelp.com' },
            { name: 'Crisis Support', desc: '988 Suicide & Crisis Lifeline', link: '988' }
          ],
          education: {
            title: 'Understanding Depression',
            content: 'Depression is a common mental health condition affecting millions. It\'s characterized by persistent feelings of sadness, loss of interest, and can impact daily functioning. The good news: depression is highly treatable through therapy, lifestyle changes, and sometimes medication.'
          }
        };

      case 'gad7':
        return {
          severity: score <= 4 ? 'Minimal Anxiety' : 
                   score <= 9 ? 'Mild Anxiety' :
                   score <= 14 ? 'Moderate Anxiety' : 'Severe Anxiety',
          color: score <= 4 ? 'text-green-600' : 
                score <= 9 ? 'text-blue-600' :
                score <= 14 ? 'text-yellow-600' : 'text-red-600',
          bgColor: score <= 4 ? 'bg-green-50' : 
                  score <= 9 ? 'bg-blue-50' :
                  score <= 14 ? 'bg-yellow-50' : 'bg-red-50',
          maxScore: 21,
          emoji: score <= 4 ? '😌' : score <= 9 ? '😰' : score <= 14 ? '😟' : '😱',
          insights: [
            {
              title: 'Anxiety Profile',
              content: `Your responses show ${highResponses} areas where anxiety is more present in your daily life. ${lowResponses} areas showed minimal anxiety impact.`
            },
            {
              title: 'Impact Assessment',
              content: score <= 9
                ? 'Your anxiety levels are manageable and may respond well to self-help strategies and lifestyle adjustments.'
                : 'Your anxiety appears to be significantly affecting your daily life. Professional support could be very beneficial.'
            }
          ],
          actionPlan: score <= 9 ? [
            { step: 1, action: 'Learn deep breathing exercises (4-7-8 technique)', timeframe: 'This week' },
            { step: 2, action: 'Practice grounding techniques when anxious', timeframe: 'Daily' },
            { step: 3, action: 'Reduce caffeine intake', timeframe: 'Immediate' },
            { step: 4, action: 'Download a meditation app (Calm/Headspace)', timeframe: 'Today' },
            { step: 5, action: 'Track anxiety triggers in a journal', timeframe: 'This week' }
          ] : [
            { step: 1, action: 'Research CBT therapists specializing in anxiety', timeframe: 'This week' },
            { step: 2, action: 'Schedule therapy appointment', timeframe: 'Within 2 weeks' },
            { step: 3, action: 'Practice anxiety management techniques daily', timeframe: 'Daily' },
            { step: 4, action: 'Consider joining anxiety support group', timeframe: 'This month' },
            { step: 5, action: 'Discuss medication options with doctor if needed', timeframe: 'This month' }
          ],
          strategies: score <= 9 ? [
            'Practice deep breathing exercises (4-7-8 technique)',
            'Use the 5-4-3-2-1 grounding technique',
            'Limit caffeine and alcohol intake',
            'Establish a calming bedtime routine',
            'Try progressive muscle relaxation',
            'Journal to process worries'
          ] : [
            'Consider Cognitive Behavioral Therapy (CBT)',
            'Learn anxiety management techniques',
            'Challenge anxious thoughts',
            'Create a worry time - 15 min daily',
            'Exercise regularly',
            'Practice mindfulness-based stress reduction'
          ],
          resources: [
            { name: 'ADAA', desc: 'Anxiety & Depression Association', link: 'adaa.org' },
            { name: 'Calm App', desc: 'Meditation & anxiety relief', link: 'calm.com' },
            { name: 'CBT Workbook', desc: 'The Anxiety Workbook by Edmund Bourne', link: 'Amazon' }
          ],
          education: {
            title: 'Understanding Anxiety',
            content: 'Anxiety disorders are the most common mental health condition. While some anxiety is normal, excessive worry that interferes with daily life may indicate an anxiety disorder. Effective treatments include CBT, exposure therapy, medication, and lifestyle changes.'
          }
        };

      case 'pss10':
        return {
          severity: score <= 13 ? 'Low Stress' : 
                   score <= 26 ? 'Moderate Stress' : 'High Stress',
          color: score <= 13 ? 'text-green-600' : 
                score <= 26 ? 'text-yellow-600' : 'text-red-600',
          bgColor: score <= 13 ? 'bg-green-50' : 
                  score <= 26 ? 'bg-yellow-50' : 'bg-red-50',
          maxScore: 40,
          emoji: score <= 13 ? '😊' : score <= 26 ? '😓' : '🤯',
          insights: [
            {
              title: 'Stress Assessment',
              content: `Your stress levels over the past month show ${score <= 13 ? 'good resilience' : score <= 26 ? 'moderate pressure' : 'significant strain'} in managing life\'s demands.`
            },
            {
              title: 'Coping Capacity',
              content: score <= 13
                ? 'You appear to be managing stress effectively. Your current coping strategies are serving you well.'
                : score <= 26
                ? 'You\'re experiencing moderate stress that could benefit from enhanced coping strategies.'
                : 'Your stress levels are high and may be impacting your health significantly.'
            }
          ],
          actionPlan: score <= 26 ? [
            { step: 1, action: 'Identify top 3 stressors and create action plans', timeframe: 'This week' },
            { step: 2, action: 'Practice time management techniques', timeframe: 'Daily' },
            { step: 3, action: 'Schedule 30 minutes of "me time" daily', timeframe: 'Daily' },
            { step: 4, action: 'Learn to say no to non-essential commitments', timeframe: 'Ongoing' },
            { step: 5, action: 'Try yoga or meditation class', timeframe: 'This month' }
          ] : [
            { step: 1, action: 'Consult with a counselor about stress management', timeframe: 'This week' },
            { step: 2, action: 'Evaluate work-life balance and make changes', timeframe: 'This month' },
            { step: 3, action: 'Implement daily stress-reduction routine', timeframe: 'Immediate' },
            { step: 4, action: 'Consider lifestyle changes if needed', timeframe: 'This month' },
            { step: 5, action: 'Regular exercise routine (proven stress reliever)', timeframe: 'This week' }
          ],
          strategies: score <= 26 ? [
            'Practice time management and prioritization',
            'Set boundaries - learn to say no',
            'Take regular breaks throughout the day',
            'Engage in a hobby daily',
            'Connect with supportive friends/family',
            'Get adequate sleep (7-9 hours)'
          ] : [
            'Identify main stressors and create action plans',
            'Consider professional counseling',
            'Evaluate work-life balance',
            'Say no to non-essential commitments',
            'Schedule regular self-care time',
            'Learn stress-reduction techniques'
          ],
          resources: [
            { name: 'Stress Management', desc: 'Free courses on Coursera', link: 'coursera.org' },
            { name: 'Headspace', desc: 'Guided meditation app', link: 'headspace.com' },
            { name: 'Productivity Tools', desc: 'Notion or Todoist for organization', link: 'notion.so' }
          ],
          education: {
            title: 'Understanding Stress',
            content: 'Chronic stress can impact physical and mental health. Learning effective stress management is crucial for overall wellbeing. Techniques like mindfulness, exercise, time management, and professional support can significantly reduce stress levels.'
          }
        };

      case 'wellness':
        const percentage = Math.round((score / 48) * 100);
        return {
          severity: percentage >= 75 ? 'Excellent Wellbeing' :
                   percentage >= 50 ? 'Good Wellbeing' : 'Needs Attention',
          color: percentage >= 75 ? 'text-green-600' :
                percentage >= 50 ? 'text-blue-600' : 'text-orange-600',
          bgColor: percentage >= 75 ? 'bg-green-50' :
                  percentage >= 50 ? 'bg-blue-50' : 'bg-orange-50',
          maxScore: 48,
          emoji: percentage >= 75 ? '🌟' : percentage >= 50 ? '💪' : '🌱',
          insights: [
            {
              title: 'Overall Wellness',
              content: `Your overall mental wellness score is ${percentage}%, indicating ${percentage >= 75 ? 'strong' : percentage >= 50 ? 'moderate' : 'developing'} wellbeing.`
            },
            {
              title: 'Strengths',
              content: `${answers.filter(a => a >= 3).length} areas show strength, while ${answers.filter(a => a <= 1).length} areas need attention.`
            }
          ],
          actionPlan: [
            { step: 1, action: 'Set one personal wellness goal', timeframe: 'This week' },
            { step: 2, action: 'Practice daily gratitude (3 things)', timeframe: 'Daily' },
            { step: 3, action: 'Strengthen one key relationship', timeframe: 'This month' },
            { step: 4, action: 'Try a new activity that brings joy', timeframe: 'This month' },
            { step: 5, action: 'Reassess wellness in 1 month', timeframe: '1 month' }
          ],
          strategies: [
            'Cultivate meaningful relationships',
            'Engage in joyful activities',
            'Practice daily gratitude',
            'Set goals aligned with values',
            'Maintain physical health',
            'Develop consistent self-care routine'
          ],
          resources: [
            { name: 'Fabulous App', desc: 'Build healthy habits', link: 'thefabulous.co' },
            { name: 'Meetup', desc: 'Find community groups', link: 'meetup.com' },
            { name: 'Life Coaching', desc: 'Work with a wellness coach', link: 'Find local' }
          ],
          education: {
            title: 'Understanding Wellbeing',
            content: 'Mental wellness encompasses emotional, psychological, and social wellbeing. It affects how we think, feel, and act. Investing in your mental wellness through relationships, purpose, self-care, and growth leads to a more fulfilling life.'
          }
        };

      default:
        return null;
    }
  };

  const analysis = getDetailedAnalysis();

  const downloadReport = () => {
    const reportContent = `
Mental Health Assessment Report
================================
Assessment: ${quizTitle}
Date: ${new Date().toLocaleDateString()}
Time Taken: ${timeTaken}

SCORE
-----
${score} / ${analysis.maxScore}
Severity: ${analysis.severity}

INSIGHTS
--------
${analysis.insights.map(i => `${i.title}: ${i.content}`).join('\n\n')}

RECOMMENDATIONS
---------------
${analysis.strategies.join('\n')}

ACTION PLAN
-----------
${analysis.actionPlan.map(p => `Step ${p.step}: ${p.action} (${p.timeframe})`).join('\n')}

---
This is a screening tool, not a medical diagnosis.
Consult a qualified mental health professional for evaluation.
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quizTitle.replace(/\s+/g, '_')}_Results_${new Date().toLocaleDateString()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate('/quizzes')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Assessments</span>
        </button>

        {/* Celebration Badge */}
        <div className="text-center mb-6">
          <div className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full shadow-lg">
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 size={20} />
              Assessment Complete! Great job taking this step.
            </p>
          </div>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{quizTitle}</h1>
            <div className="text-6xl mb-4">{analysis.emoji}</div>
            <div className={`inline-block px-6 py-3 rounded-full ${analysis.bgColor} mb-4`}>
              <p className={`text-2xl font-bold ${analysis.color}`}>
                {analysis.severity}
              </p>
            </div>
            <p className="text-6xl font-bold text-gray-800 mb-2">
              {score} <span className="text-4xl text-gray-400">/ {analysis.maxScore}</span>
            </p>
            <div className="max-w-md mx-auto bg-gray-200 rounded-full h-4 mt-4">
              <div 
                className={`h-4 rounded-full ${analysis.color.replace('text-', 'bg-')} transition-all duration-1000`}
                style={{ width: `${(score / analysis.maxScore) * 100}%` }}
              />
            </div>
          </div>

          {/* Response Breakdown Chart */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="text-gray-700" size={28} />
              <h3 className="text-xl font-bold text-gray-800">Response Breakdown</h3>
            </div>
            <div className="space-y-3">
              {categoryBreakdown.map((cat, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 font-medium">{cat.label}</span>
                    <span className="text-gray-600">{cat.count} questions ({Math.round(cat.percentage)}%)</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-3 ${cat.color} transition-all duration-1000`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div className="space-y-4 mb-6">
            {analysis.insights.map((insight, index) => (
              <div key={index} className={`${analysis.bgColor} rounded-xl p-5`}>
                <div className="flex items-start gap-3">
                  <TrendingUp className={`${analysis.color} flex-shrink-0 mt-1`} size={24} />
                  <div>
                    <h3 className={`font-bold ${analysis.color} mb-2`}>{insight.title}</h3>
                    <p className="text-gray-700">{insight.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <Info className="text-indigo-600" size={28} />
              <h3 className="text-xl font-bold text-gray-800">{analysis.education.title}</h3>
            </div>
            <p className="text-gray-700">{analysis.education.content}</p>
          </div>

          {/* Action Plan */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Calendar className="text-green-600" size={28} />
                <h3 className="text-xl font-bold text-gray-800">Your Personal Action Plan</h3>
              </div>
              <button
                onClick={() => setShowActionPlan(!showActionPlan)}
                className="text-green-600 font-semibold hover:underline"
              >
                {showActionPlan ? 'Hide' : 'Show'} Steps
              </button>
            </div>
            {showActionPlan && (
              <div className="space-y-3">
                {analysis.actionPlan.map((step) => (
                  <div key={step.step} className="flex items-start gap-3 bg-white rounded-lg p-4">
                    <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{step.action}</p>
                      <p className="text-sm text-gray-600">Timeline: {step.timeframe}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Strategies */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="text-purple-600" size={28} />
              <h3 className="text-xl font-bold text-gray-800">Recommended Strategies</h3>
            </div>
            <ul className="grid md:grid-cols-2 gap-3">
              {analysis.strategies.map((strategy, index) => (
                <li key={index} className="flex items-start gap-3 bg-white rounded-lg p-3">
                  <Heart className="text-purple-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 text-sm">{strategy}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-blue-600" size={28} />
              <h3 className="text-xl font-bold text-gray-800">Helpful Resources</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {analysis.resources.map((resource, index) => (
                <div key={index} className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-800 mb-1">{resource.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{resource.desc}</p>
                  <p className="text-xs text-blue-600">{resource.link}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-gray-600 text-sm mb-1">Questions Completed</p>
              <p className="text-3xl font-bold text-gray-800">{totalQuestions}</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <p className="text-gray-600 text-sm mb-1">Time Taken</p>
              <p className="text-3xl font-bold text-gray-800">{timeTaken}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <button
              onClick={downloadReport}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <Download size={20} />
              Download Report
            </button>
            <button
              onClick={() => setShowActionPlan(true)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <Calendar size={20} />
              View Action Plan
            </button>
            <button
              onClick={() => alert('Share functionality - integrate with email/SMS')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <Share2 size={20} />
              Share with Provider
            </button>
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> This is a screening tool for self-awareness, not a medical diagnosis. 
                For professional evaluation and treatment, please consult a qualified mental health provider.
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/quizzes')}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Take Another Assessment
            </button>
            <button
              onClick={() => navigate('/quiz-history')}
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              View History
            </button>
          </div>
        </div>

        {/* Crisis Resources */}
        {score > 15 && quizId === 'phq9' && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 animate-pulse">
            <h3 className="font-bold text-red-800 mb-3 text-lg">🆘 Need Immediate Support?</h3>
            <p className="text-red-700 mb-4">
              If you're having thoughts of self-harm or suicide, please reach out for help right now:
            </p>
            <div className="space-y-2 text-red-700 font-semibold">
              <p>📞 988 Suicide & Crisis Lifeline: Call or text 988 (24/7)</p>
              <p>💬 Crisis Text Line: Text HOME to 741741</p>
              <p>🌍 International: Visit findahelpline.com</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizResults;