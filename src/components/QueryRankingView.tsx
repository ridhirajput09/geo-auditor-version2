import React, { useState } from 'react';
import { SearchQueryRankingAnalysis, AnalysisReport } from '../types/geo';
import { analyzeQueryApi } from '../services/api';
import {
  Target,
  Sparkles,
  TrendingUp,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  Layers,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Zap,
  BarChart3,
  Bot,
  Globe,
} from 'lucide-react';

interface QueryRankingViewProps {
  report: AnalysisReport;
  onUpdateAnalysis?: (newAnalysis: SearchQueryRankingAnalysis) => void;
}

const CATEGORIES = [
  'B2B Software & SaaS',
  'Higher Education & Universities',
  'E-Commerce & Retail',
  'Healthcare & Wellness',
  'FinTech & Financial Services',
  'Real Estate & Property',
  'Hospitality & Travel',
  'Professional Services & Legal',
  'Local Services & Home Trades',
  'Food, Bakeries & Dining',
  'General Business & Organization',
];

export const QueryRankingView: React.FC<QueryRankingViewProps> = ({
  report,
  onUpdateAnalysis,
}) => {
  const [analysis, setAnalysis] = useState<SearchQueryRankingAnalysis | undefined>(
    report.queryRankingAnalysis
  );
  const [customQuery, setCustomQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentCategory, setCurrentCategory] = useState(report.knowledge.businessInfo.category);

  const handleCategoryChange = (newCat: string) => {
    setCurrentCategory(newCat);
    report.knowledge.businessInfo.category = newCat;
  };

  const handleRunNewQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim() || isSearching) return;

    setIsSearching(true);
    setErrorMsg(null);

    try {
      const result = await analyzeQueryApi(
        customQuery.trim(),
        report.knowledge.url,
        report.id,
        report.competitorGap?.competitors?.map((c) => c.url) || []
      );
      setAnalysis(result);
      if (onUpdateAnalysis) onUpdateAnalysis(result);
    } catch (err) {
      console.error('Query ranking search error:', err);
      setErrorMsg((err as Error).message || 'Failed to analyze ranking for query.');
    } finally {
      setIsSearching(false);
    }
  };

  const activeAnalysis = analysis || report.queryRankingAnalysis;

  return (
    <div className="space-y-8">
      
      {/* Search Header & Query Form */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Target className="w-3.5 h-3.5" />
                <span>Flagship GEO Engine</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                AI Search Query Ranking Analysis
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Simulate how search models (ChatGPT, Gemini, Perplexity, Claude, Bing) evaluate <strong className="text-white">{report.knowledge.domain}</strong> for target prompts.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-right space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Industry Category</span>
              <select
                value={currentCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="bg-slate-900/90 text-emerald-400 text-xs sm:text-sm font-extrabold px-2.5 py-1 rounded-xl border border-emerald-500/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-white font-medium">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Test New Query Input */}
          <form onSubmit={handleRunNewQuery} className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-1.5">
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Test Specific User Query / Prompt</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder={
                    activeAnalysis?.query
                      ? `Currently analyzing: "${activeAnalysis.query}"`
                      : 'e.g. "best college in Ghaziabad", "top MCA course", "best CRM for startups"'
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-emerald-400 focus:bg-white/15 transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching || !customQuery.trim()}
                className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition-all disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-emerald-500/20 shrink-0"
              >
                {isSearching ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                    <span>Simulating AI Search...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>Analyze Query Ranking</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {errorMsg && (
            <div className="bg-rose-500/20 border border-rose-500/30 rounded-xl p-3 text-xs text-rose-200">
              ⚠️ {errorMsg}
            </div>
          )}
        </div>
      </div>

      {!activeAnalysis ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800">
          <Target className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Target Query Specified Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
            Enter a prompt above (e.g., "best college in Ghaziabad", "top software for startups") to evaluate your domain's AI search ranking.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Executive Overview Cards (Detected Position + Overall GEO Score) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Target Query Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Evaluated Query</span>
              <p className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                "{activeAnalysis.query}"
              </p>
              <div className="pt-2 text-[11px] text-slate-500 flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-sky-500" />
                <span>Target: <strong>{activeAnalysis.targetDomain}</strong></span>
              </div>
            </div>

            {/* Position Card */}
            <div className={`rounded-2xl p-6 border space-y-2 ${
              activeAnalysis.detectedPosition === 1
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
                : activeAnalysis.detectedPosition && activeAnalysis.detectedPosition <= 3
                ? 'bg-sky-500/10 border-sky-500/30 text-sky-950 dark:text-sky-100'
                : activeAnalysis.detectedPosition
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-950 dark:text-amber-100'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-950 dark:text-rose-100'
            }`}>
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 block">Detected Position</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold">{activeAnalysis.positionLabel}</span>
              </div>
              <p className="text-xs font-medium opacity-90">
                {activeAnalysis.detectedPosition
                  ? `Ranked #${activeAnalysis.detectedPosition} across active LLM search engines.`
                  : 'Not cited in top recommendation answer synthesis.'}
              </p>
            </div>

            {/* GEO Score Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">GEO Visibility Score</span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                  AI Synthesis
                </span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {activeAnalysis.overallVisibilityScore}
                </span>
                <span className="text-slate-400 font-bold text-sm">/ 100</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${activeAnalysis.overallVisibilityScore}%` }}
                />
              </div>
            </div>

          </div>

          {/* Platform Citation Matrix */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-indigo-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Multi-Platform AI Search Citation Breakdown
              </h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {(activeAnalysis.platformPresence || []).map((plat, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-center space-y-1"
                >
                  <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">{plat.platform}</span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      plat.status.includes('Top 3') || plat.status.includes('Top Citation')
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : plat.status.includes('Top 5')
                        ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {plat.status}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">{plat.positionText}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Visibility Alert (If null position) */}
          {activeAnalysis.detectedPosition === null && activeAnalysis.missingVisibilityReasons && (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-3xl p-6 space-y-3">
              <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 font-extrabold text-base">
                <ShieldAlert className="w-5 h-5" />
                <span>Why Domain Was NOT Found in Top AI Results for "{activeAnalysis.query}"</span>
              </div>
              <ul className="space-y-2 text-xs text-rose-950 dark:text-rose-200">
                {(activeAnalysis.missingVisibilityReasons || []).map((reason, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Strengths */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Query Citation Strengths</h3>
              </div>
              <ul className="space-y-2.5">
                {(activeAnalysis.strengths || []).map((str, idx) => (
                  <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 font-medium bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
                    {str}
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-rose-500">
                <XCircle className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Query Citation Weaknesses</h3>
              </div>
              <ul className="space-y-2.5">
                {(activeAnalysis.weaknesses || []).map((wk, idx) => (
                  <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 font-medium bg-rose-500/5 p-3 rounded-xl border border-rose-500/10">
                    {wk}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Top Ranked Competitors & Why They Outrank */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Higher-Ranked Competitor Analysis
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Why AI models rank them higher</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(activeAnalysis.topRankedCompetitors || []).map((comp, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center justify-center">
                        #{comp.rank}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{comp.name}</h4>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">{comp.domain}</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Why LLMs Outrank Target Domain:</span>
                    <ul className="space-y-1">
                      {(comp.whyOutranks || []).map((reason, rIdx) => (
                        <li key={rIdx} className="text-slate-600 dark:text-slate-300 flex items-start space-x-1.5">
                          <span className="text-amber-500 font-bold">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gap Analysis Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-sky-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                GEO Factor Gap Analysis Table
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                    <th className="py-3 px-3">Evaluation Factor</th>
                    <th className="py-3 px-3">Your Score</th>
                    <th className="py-3 px-3">Competitor Avg</th>
                    <th className="py-3 px-3">Best Competitor</th>
                    <th className="py-3 px-3">LLM Retrieval Justification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {(activeAnalysis.gapAnalysisTable || []).map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-white">{row.factor}</td>
                      <td className="py-3.5 px-3">
                        <span className={`px-2 py-0.5 rounded font-mono font-bold ${
                          row.yourScore >= 8
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : row.yourScore >= 5
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                        }`}>
                          {row.yourScore} / 10
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-500">{row.competitorAvgScore} / 10</td>
                      <td className="py-3.5 px-3 font-mono text-emerald-600 font-bold">{row.bestCompetitorScore} / 10</td>
                      <td className="py-3.5 px-3 text-slate-600 dark:text-slate-300 max-w-xs">{row.justification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Priority Improvement Roadmap */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Prioritized Action Roadmap for Query #{activeAnalysis.query}
              </h3>
            </div>

            <div className="space-y-3">
              {(activeAnalysis.improvementRoadmap || []).map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-extrabold uppercase">
                      {item.priority}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.action}</p>
                  </div>
                  <div className="shrink-0 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold text-right">
                    <span>Expected Gain: {item.expectedImpact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Future Rank Prediction Box */}
          {activeAnalysis.futureRankPrediction && (
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-xl space-y-6">
              <div className="flex items-center space-x-2 text-emerald-400">
                <TrendingUp className="w-6 h-6" />
                <h3 className="text-xl font-extrabold">Predicted Ranking & Impact After Improvements</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Current Rank</span>
                  <span className="text-2xl font-extrabold text-amber-400">{activeAnalysis.futureRankPrediction.currentPositionText}</span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-emerald-300 block">Estimated Position</span>
                  <span className="text-2xl font-extrabold text-emerald-400">{activeAnalysis.futureRankPrediction.estimatedPositionAfterImprovements}</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Current GEO Score</span>
                  <span className="text-2xl font-extrabold text-slate-300">{activeAnalysis.futureRankPrediction.currentScore} / 100</span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-emerald-300 block">Estimated GEO Score</span>
                  <span className="text-2xl font-extrabold text-emerald-300">{activeAnalysis.futureRankPrediction.estimatedScoreAfterImprovements} / 100</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-1">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span>Confidence Level: {activeAnalysis.futureRankPrediction.confidenceLevel}</span>
                </div>
                <p className="leading-relaxed text-slate-300 pt-1">
                  {activeAnalysis.futureRankPrediction.primaryLeverExplanation}
                </p>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
