import React, { useState } from 'react';
import { Search, Plus, Trash2, ArrowRight, ShieldCheck, Sparkles, Globe, Layers } from 'lucide-react';

interface AnalyzeFormProps {
  onStartAnalysis: (url: string, competitorUrls: string[], searchQuery?: string) => void;
  isLoading: boolean;
}

export const AnalyzeForm: React.FC<AnalyzeFormProps> = ({ onStartAnalysis, isLoading }) => {
  const [url, setUrl] = useState('');
  const [competitors, setCompetitors] = useState<string[]>(['']);
  const [showCompetitors, setShowCompetitors] = useState(false);

  const handleAddCompetitor = () => {
    if (competitors.length < 3) {
      setCompetitors([...competitors, '']);
    }
  };

  const handleCompetitorChange = (index: number, value: string) => {
    const updated = [...competitors];
    updated[index] = value;
    setCompetitors(updated);
  };

  const handleRemoveCompetitor = (index: number) => {
    const updated = competitors.filter((_, i) => i !== index);
    setCompetitors(updated.length ? updated : ['']);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    const cleanCompetitors = competitors.map((c) => c.trim()).filter((c) => c.length > 0);
    onStartAnalysis(url.trim(), cleanCompetitors);
  };

  const handleQuickBenchmark = (quickUrl: string, quickComps: string[]) => {
    setUrl(quickUrl);
    setCompetitors(quickComps);
    setShowCompetitors(true);
    onStartAnalysis(quickUrl, quickComps);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-900/5 border border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-all">
      
      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        
        {/* Main URL Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
              <Globe className="w-3.5 h-3.5 text-sky-500" />
              <span>Target Website Domain</span>
            </label>
            <span className="text-[11px] font-mono text-slate-400">Deep Crawler & Schema Inspection</span>
          </div>

          <div className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. https://notion.so or domain.com"
              className="w-full pl-12 pr-28 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 dark:focus:border-sky-400 focus:bg-white dark:focus:bg-slate-900 transition-all font-medium text-base shadow-xs"
            />
            <div className="absolute right-3 hidden sm:flex items-center space-x-1.5">
              <span className="px-2 py-1 rounded-md bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono text-[10px] uppercase font-bold">
                Domain
              </span>
            </div>
          </div>
        </div>

        {/* Competitor URLs Toggle */}
        <div>
          {!showCompetitors ? (
            <button
              type="button"
              onClick={() => setShowCompetitors(true)}
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 flex items-center space-x-1.5 transition-colors cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-full bg-sky-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus className="w-3 h-3 text-sky-600 dark:text-sky-400" />
              </div>
              <span>Add Competitor Domains for Head-to-Head LLM Reasoning Analysis</span>
            </button>
          ) : (
            <div className="space-y-3 bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Benchmark Competitors (Max 3)</span>
                </label>
                {competitors.length < 3 && (
                  <button
                    type="button"
                    onClick={handleAddCompetitor}
                    className="text-xs text-sky-600 dark:text-sky-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Competitor</span>
                  </button>
                )}
              </div>

              {competitors.map((comp, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={comp}
                    onChange={(e) => handleCompetitorChange(idx, e.target.value)}
                    placeholder={`Competitor ${idx + 1} URL (e.g. coda.io)`}
                    className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none font-medium"
                  />
                  {competitors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCompetitor(idx)}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit CTA Button */}
        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="w-full py-4 px-6 rounded-2xl font-extrabold text-white bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 shadow-md transition-all active:scale-[0.99] flex items-center justify-center space-x-2 text-base cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2.5">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-slate-950/30 dark:border-t-slate-950 rounded-full animate-spin" />
              <span>Analyzing Domain Knowledge Graph & LLM Pathways...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-sky-400 dark:text-slate-950" />
              <span>Reverse Engineer AI Recommendations</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Quick Benchmark Presets */}
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center space-x-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Pre-verified Enterprise Benchmarks:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleQuickBenchmark('https://notion.so', ['https://coda.io', 'https://clickup.com'])}
            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold transition-colors cursor-pointer"
          >
            Notion vs Coda
          </button>
          <button
            type="button"
            onClick={() => handleQuickBenchmark('https://linear.app', ['https://jira.atlassian.com', 'https://asana.com'])}
            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold transition-colors cursor-pointer"
          >
            Linear vs Jira
          </button>
          <button
            type="button"
            onClick={() => handleQuickBenchmark('https://vercel.com', ['https://netlify.com', 'https://render.com'])}
            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold transition-colors cursor-pointer"
          >
            Vercel vs Netlify
          </button>
        </div>
      </div>

    </div>
  );
};
