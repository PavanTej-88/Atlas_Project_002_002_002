import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Brain, ArrowLeft, Calendar, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HistoryPage = ({ sessionId }) => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      toast.error('No active session found');
      navigate('/');
    } else {
      loadHistory();
    }
  }, [sessionId, navigate]);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API}/history/${sessionId}`);
      setHistory(response.data);
      if (response.data.length > 0) {
        setSelectedAnalysis(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
      toast.error('Failed to load history');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      anxiety: 'text-orange-400',
      depression: 'text-violet-400',
      stress: 'text-red-400',
      positive: 'text-green-400',
      general: 'text-cyan-400'
    };
    return colors[category] || 'text-gray-400';
  };

  const getLevelColor = (level) => {
    const colors = {
      low: 'bg-green-500/20 text-green-400 border-green-500/30',
      moderate: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      high: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[level] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-20"></div>
      
      {/* Header */}
      <header className="relative z-10 pt-6 px-6 border-b border-white/10" data-testid="history-header">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/analyze')}
              className="hover:bg-white/10"
              data-testid="back-analysis-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Brain className="w-7 h-7 text-cyan-400" />
              <span className="text-xl font-bold">Your History</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            onClick={() => navigate('/')}
            data-testid="home-btn"
          >
            Home
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <Brain className="w-16 h-16 text-cyan-400 animate-pulse mx-auto mb-4" />
              <p className="text-gray-400">Loading your history...</p>
            </div>
          </div>
        ) : history.length === 0 ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-4">No analysis history yet</p>
              <Button
                onClick={() => navigate('/analyze')}
                className="bg-white text-black hover:bg-cyan-400 hover:text-black"
                data-testid="start-first-analysis-btn"
              >
                Start Your First Analysis
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Timeline */}
            <div className="md:col-span-1 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto" data-testid="history-timeline">
              <h2 className="text-xl font-bold mb-4 sticky top-0 bg-[#050505] py-2 z-10">Timeline</h2>
              {history.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedAnalysis(item)}
                  className={`glass-panel p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedAnalysis?.id === item.id ? 'neon-border' : 'hover:border-white/20'
                  }`}
                  data-testid={`history-item-${idx}`}
                >
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-400 mb-2">{formatDate(item.timestamp)}</p>
                      <p className="text-sm text-gray-300 line-clamp-2">{item.user_input}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Analysis Detail */}
            <div className="md:col-span-2 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto" data-testid="analysis-detail">
              {selectedAnalysis && (
                <>
                  {/* User Input */}
                  <div className="glass-panel p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-3">Your Thoughts</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedAnalysis.user_input}</p>
                    <p className="text-sm text-gray-500 mt-3">{formatDate(selectedAnalysis.timestamp)}</p>
                  </div>

                  {/* Analysis */}
                  <div className="glass-panel p-6 rounded-lg neon-border">
                    <h3 className="text-xl font-bold mb-3 text-cyan-400">Analysis</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedAnalysis.analysis}</p>
                  </div>

                  {/* Thought Patterns */}
                  <div className="glass-panel p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-3">Thought Patterns</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedAnalysis.thought_patterns.map((pattern, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-full text-sm text-violet-300"
                        >
                          {pattern}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mental Health Indicators */}
                  <div className="glass-panel p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-3">Mental Health Indicators</h3>
                    <div className="space-y-3">
                      {selectedAnalysis.mental_health_indicators.map((indicator, idx) => (
                        <div key={idx} className="glass-panel p-4 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className={`font-bold capitalize ${getCategoryColor(indicator.category)}`}>
                              {indicator.category}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(indicator.level)}`}>
                              {indicator.level}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400">{indicator.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Guidance */}
                  <div className="glass-panel p-6 rounded-lg border-green-500/30">
                    <h3 className="text-xl font-bold mb-3 text-green-400">Guidance</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedAnalysis.guidance}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HistoryPage;