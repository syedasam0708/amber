import React, { useState } from 'react';
import { Sparkles, Loader2, PaintRoller, PenTool } from 'lucide-react';
import { getAIColorRecommendation } from '../services/geminiService';
import { AIRecommendation } from '../types';

const AIColorConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendation | null>(null);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResult(null);
    const data = await getAIColorRecommendation(prompt);
    setResult(data);
    setLoading(false);
  };

  return (
    <section id="ai-consultant" className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-600/10 skew-x-12 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-amber-900/10 -skew-x-12 blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-1 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Powered by Gemini AI</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Amber AI Color Match</h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">
            Describe your room, mood, or lighting, and let our AI suggest the perfect trendy palette and the right tool for the job.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-white/10 shadow-2xl">
          <form onSubmit={handleConsult} className="relative mb-8">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A cozy reading nook with low natural light..."
              className="w-full bg-stone-800/50 border border-stone-700 text-white rounded-xl py-4 pl-6 pr-32 focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-stone-500 transition-all"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="absolute right-2 top-2 bottom-2 bg-amber-600 hover:bg-amber-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[100px]"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate'}
            </button>
          </form>

          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-serif text-amber-400 mb-6 text-center">"{result.mood}"</h3>
              
              {/* Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {result.suggestedColors.map((color, idx) => (
                  <div key={idx} className="bg-stone-800 rounded-xl overflow-hidden border border-white/5">
                    <div 
                      className="h-24 w-full"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white">{color.name}</span>
                        <span className="text-xs font-mono text-stone-400">{color.hex}</span>
                      </div>
                      <p className="text-xs text-stone-400">{color.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommended Tool */}
              <div className="bg-amber-950/30 border border-amber-500/20 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="p-4 bg-amber-600/20 rounded-full text-amber-500">
                  {result.recommendedTool.type.toLowerCase().includes('roller') ? (
                    <PaintRoller className="w-8 h-8" />
                  ) : (
                    <PenTool className="w-8 h-8" />
                  )}
                </div>
                <div className="text-center md:text-left flex-1">
                  <div className="text-xs text-amber-400 uppercase tracking-wider mb-1">Recommended Tool</div>
                  <h4 className="text-xl font-bold text-white mb-2">{result.recommendedTool.name}</h4>
                  <p className="text-stone-300 text-sm">{result.recommendedTool.reason}</p>
                </div>
                <button className="bg-white text-stone-900 px-6 py-2 rounded-lg text-sm font-medium hover:bg-stone-200 transition">
                  View Tool
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIColorConsultant;
