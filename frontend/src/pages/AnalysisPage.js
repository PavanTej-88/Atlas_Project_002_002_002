import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Brain, Send, History, ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import BrainVisualization from '../components/BrainVisualization';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AnalysisPage = ({ sessionId }) => {
  const navigate = useNavigate();
  const [thought, setThought] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!sessionId) {
      navigate('/');
    } else {
      loadHistory();
    }
  }, [sessionId, navigate]);

  const loadHistory = async () => {
    try {
      const response = await axios.get(`${API}/history/${sessionId}`);
      setHistory(response.data);
      if (response.data.length > 0) {
        setAnalysis(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const handleAnalyze = async () => {
    if (!thought.trim()) {
      toast.error('Please share your thoughts first');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await axios.post(`${API}/analyze`, {
        thought: thought,
        session_id: sessionId
      });

      setAnalysis(response.data);
      setThought('');
      toast.success('Analysis complete!');
      loadHistory();
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      anxiety: 'text-orange-400',
      depression: 'text-violet-400',
      stress: 'text-red-400',
      positive: 'text-green-400',
      general: 'text-cyan-400'
    };
    return colors[category.toLowerCase()] || 'text-gray-400';
  };

  const getLevelColor = (level) => {
    const colors = {
      low: 'bg-green-500/20 text-green-400 border-green-500/30',
      medium: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      moderate: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      high: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[level.toLowerCase()] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-20"></div>

      {/* Header */}
      <header className="relative z-10 pt-6 px-6 border-b border-white/10" data-testid="analysis-header">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="hover:bg-white/10"
              data-testid="back-home-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Brain className="w-7 h-7 text-cyan-400" />
              <span className="text-xl font-bold">MindMap</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            onClick={() => navigate('/history')}
            data-testid="view-history-btn"
          >
            <History className="mr-2 w-4 h-4" />
            History
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-150px)]">
          {/* Left Panel - Input & Analysis */}
          <div className="flex flex-col gap-6 overflow-y-auto" data-testid="input-panel">
            {/* Input Section */}
            <div className="glass-panel p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Share Your Thoughts</h2>
              <Textarea
                value={thought}
                onChange={(e) => setThought(e.target.value)}
                placeholder="How are you feeling today? Share your thoughts, mood, or anything on your mind..."
                className="min-h-[150px] bg-black/50 border-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-md text-lg resize-none"
                data-testid="thought-input"
              />
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !thought.trim()}
                className="w-full mt-4 bg-white text-black hover:bg-cyan-400 hover:text-black font-bold uppercase tracking-wider py-6 rounded-none transition-all duration-300"
                data-testid="analyze-btn"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 w-5 h-5" />
                    Analyze
                  </>
                )}
              </Button>
            </div>

            {/* Analysis Results */}
            {analysis && (
              <div className="space-y-6" data-testid="analysis-results">
                {/* Analysis Summary */}
                <div className="glass-panel p-6 rounded-lg neon-border">
                  <h3 className="text-xl font-bold mb-3 text-cyan-400">Analysis</h3>
                  <p className="text-gray-300 leading-relaxed">{analysis.analysis}</p>
                </div>

                {/* Thought Patterns */}
                <div className="glass-panel p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Thought Patterns</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.thought_patterns.map((pattern, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-full text-sm text-violet-300"
                        data-testid={`thought-pattern-${idx}`}
                      >
                        {pattern}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mental Health Indicators - FIXED */}
                <div className="glass-panel p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Mental Health Indicators</h3>
                  <div className="space-y-3">
                    {Object.entries(analysis.mental_health_indicators).map(([name, level], idx) => (
                      <div
                        key={idx}
                        className="glass-panel p-4 rounded-lg"
                        data-testid={`indicator-${idx}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`font-bold capitalize ${getCategoryColor(name)}`}>
                            {name}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(level)}`}>
                            {level}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guidance */}
                <div className="glass-panel p-6 rounded-lg border-green-500/30">
                  <h3 className="text-xl font-bold mb-3 text-green-400">Guidance</h3>
                  <p className="text-gray-300 leading-relaxed">{analysis.guidance}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - 3D Visualization */}
          <div className="glass-panel rounded-lg overflow-hidden" data-testid="visualization-panel">
            <BrainVisualization analysis={analysis} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalysisPage;