import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Brain, Sparkles, TrendingUp, Shield } from 'lucide-react';

const LandingPage = ({ onStartSession }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleStart = () => {
    const newSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    onStartSession(newSessionId);
    navigate('/analyze');
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      
      {/* Void Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] void-glow"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 px-8" data-testid="landing-header">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <Brain className="w-8 h-8 text-cyan-400" />
              <span className="text-2xl font-bold tracking-tight">MindMap</span>
            </div>
            <Button 
              variant="outline" 
              className="border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              onClick={() => navigate('/history')}
              data-testid="view-history-btn"
            >
              View History
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="md:col-span-7 space-y-8">
              <div className="space-y-4">
                <h1 
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
                  data-testid="hero-title"
                >
                  Map Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
                    Inner World
                  </span>
                </h1>
                <p className="text-lg text-gray-400 max-w-2xl" data-testid="hero-description">
                  AI-powered mental health analysis that transforms your thoughts into visual insights. 
                  Understand your patterns, track your progress, and nurture your mental wellness.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  className="bg-white text-black hover:bg-cyan-400 hover:text-black font-bold uppercase tracking-wider px-8 py-6 text-lg rounded-none transition-all duration-300 transform hover:scale-105"
                  onClick={handleStart}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  data-testid="start-analysis-btn"
                >
                  <Sparkles className={`mr-2 transition-transform duration-300 ${isHovered ? 'rotate-12' : ''}`} />
                  Start Analysis
                </Button>
                <Button 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold uppercase tracking-wider px-8 py-6 text-lg rounded-none transition-all duration-300 transform hover:scale-105"
                  onClick={() => navigate('/quizzes')}
                  data-testid="take-quiz-btn"
                >
                  <Brain className="mr-2" />
                  Take Quiz
                </Button>
                <Button 
                  variant="outline"
                  className="border-white/20 hover:border-cyan-400 hover:text-cyan-400 px-8 py-6 text-lg rounded-none transition-all duration-300"
                  onClick={() => {
                    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
                  }}
                  data-testid="learn-more-btn"
                >
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-cyan-400">AI-Powered</div>
                  <div className="text-sm text-gray-500">Advanced Analysis</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-violet-500">Real-Time</div>
                  <div className="text-sm text-gray-500">Instant Insights</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400">Private</div>
                  <div className="text-sm text-gray-500">Your Data Only</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="md:col-span-5">
              <div className="glass-panel p-8 rounded-lg relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 rounded-lg"></div>
                <img 
                  src="https://images.unsplash.com/photo-1764336312138-14a5368a6cd3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYWJzdHJhY3QlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMHB1cnBsZXxlbnwwfHx8fDE3NjUyOTc3NzJ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Neural Network Visualization"
                  className="relative z-10 rounded-lg shadow-2xl"
                  data-testid="hero-image"
                />
              </div>
            </div>
          </div>
        </main>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-8 py-20" data-testid="features-section">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-lg hover:border-cyan-500/50 transition-all duration-300" data-testid="feature-card-1">
              <div className="w-14 h-14 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Share Your Thoughts</h3>
              <p className="text-gray-400">
                Express your feelings, moods, or any thoughts. Our AI listens without judgment.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-lg hover:border-violet-500/50 transition-all duration-300" data-testid="feature-card-2">
              <div className="w-14 h-14 bg-violet-500/20 rounded-lg flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-violet-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Analysis</h3>
              <p className="text-gray-400">
                Advanced algorithms analyze your thought patterns and mental health indicators.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-lg hover:border-green-500/50 transition-all duration-300" data-testid="feature-card-3">
              <div className="w-14 h-14 bg-green-500/20 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Get Insights</h3>
              <p className="text-gray-400">
                Receive personalized guidance and visualize your mental health journey.
              </p>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="max-w-7xl mx-auto px-8 py-20" data-testid="trust-section">
          <div className="glass-panel p-12 rounded-lg text-center">
            <Shield className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Your Privacy Matters</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              All your data is encrypted and stored securely. We never share your personal information. 
              This is a supportive tool, not a replacement for professional mental health care.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 mt-20 py-8 px-8">
          <div className="max-w-7xl mx-auto text-center text-gray-500">
            <p>MindMap - Your Mental Wellness Companion</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;