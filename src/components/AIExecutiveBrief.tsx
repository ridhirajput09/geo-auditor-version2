import React from 'react';
import { AnalysisReport } from '../types/geo';
import { Sparkles, ArrowUpRight, ShieldAlert, CheckCircle2, Clock, Zap, TrendingUp, HelpCircle } from 'lucide-react';

interface AIExecutiveBriefProps {
  report: AnalysisReport;
  onOpenEvidenceExplorer?: () => void;
}

export const AIExecutiveBrief: React.FC<AIExecutiveBriefProps> = ({ report, onOpenEvidenceExplorer }) => {
  const topBlocker = report.blockers[0];
  const topPlanItem = report.actionPlan[0];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-sky-500/10 via-indigo-500/5 to-transparent rounded-bl-full pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>McKinsey-Grade Strategic Executive Brief</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">domain: {report.domain}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Recommendation Intelligence Brief
          </h2>
        </div>

        {onOpenEvidenceExplorer && (
          <button
            onClick={onOpenEvidenceExplorer}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center space-x-2 cursor-pointer border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <HelpCircle className="w-4 h-4 text-sky-500" />
            <span>Inspect Evidence Logs</span>
          </button>
        )}
      </div>

      {/* Metric Highlights Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Recommendation Probability */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-sky-50/50 dark:from-slate-950 dark:to-sky-950/30 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Current Rec. Probability</span>
            <TrendingUp className="w-4 h-4 text-sky-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {report.scores.recommendationProbability}%
            </span>
            <span className="text-xs text-amber-500 font-semibold">LLM Ignored Threshold</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
            Likelihood ChatGPT/Gemini selects {report.domain} in commercial prompts.
          </p>
        </div>

        {/* Why AI Ignored */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-amber-50/50 dark:from-slate-950 dark:to-amber-950/30 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Primary AI Decision Blocker</span>
            <ShieldAlert className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
            {topBlocker ? topBlocker.issue : 'Missing Comparative Content'}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
            AI fails to verify structural pricing & competitor matrices.
          </p>
        </div>

        {/* Top Priority */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/50 dark:from-slate-950 dark:to-emerald-950/30 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Top Strategic Priority</span>
            <Zap className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
            {topPlanItem ? topPlanItem.title : 'Publish Pricing & FAQ Schema'}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
            Single highest lever to win buyer prompt evaluations.
          </p>
        </div>

        {/* Expected Gain & Effort */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-purple-50/50 dark:from-slate-950 dark:to-purple-950/30 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Estimated Improvement</span>
            <Clock className="w-4 h-4 text-purple-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              Est. +10–15%
            </span>
            <span className="text-xs text-slate-500 font-medium">in 2 Days</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
            Projected gain upon executing Monday-Friday action plan.
          </p>
        </div>

      </div>

      {/* Strategic Executive Prose Statement */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
          <span>Executive Narrative Assessment</span>
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line font-normal">
          {report.executiveSummary || `If a prospective enterprise customer asks ChatGPT, Gemini, or Perplexity for the top solution in your industry, your business (${report.domain}) is currently unlikely to be recommended as the primary choice. AI search engines cannot confidently ground pricing transparency, comparison benchmarks, migration documentation, or enterprise security signals relative to key competitors. Addressing these structural knowledge gaps will turn your brand into the default recommended answer.`}
        </p>
      </div>

    </div>
  );
};
