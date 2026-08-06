import React from 'react';
import { AIVisibilityBlocker } from '../types/geo.js';
import { AlertTriangle, TrendingUp, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';

interface BlockersProps {
  blockers: AIVisibilityBlocker[];
}

export const VisibilityBlockersList: React.FC<BlockersProps> = ({ blockers }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Primary AI Visibility Blockers
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-rose-500/10 text-rose-600 border border-rose-500/20">
              Ranked Impact
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            The exact missing web assets that reduce LLM recommendation probability and prevent your business from being cited.
          </p>
        </div>
      </div>

      {/* Blockers Cards */}
      <div className="space-y-4">
        {(blockers || []).map((blk) => (
          <div
            key={blk.id}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-sky-500/40 transition-colors"
          >
            
            {/* Title & Badges */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                    blk.priority === 'Critical'
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {blk.priority} Priority
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                  Confidence: {blk.confidenceLevel || 'High (Direct Crawler Proof)'}
                </span>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {blk.issue}
                </h4>
              </div>

              <div className="flex items-center space-x-3 text-xs shrink-0">
                <span className="flex items-center space-x-1 text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Effort: <strong>{blk.estimatedEffort}</strong></span>
                </span>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-extrabold border border-emerald-500/20 flex items-center space-x-1 font-mono">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Estimated +{Math.max(5, blk.expectedGain - 3)}–{blk.expectedGain + 3}% Impact</span>
                </span>
              </div>
            </div>

            {/* Why It Matters, Business Impact, and Expected AI Impact 3-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-extrabold text-slate-900 dark:text-white block text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  1. Why This Matters
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug font-normal">{blk.whyItMatters}</p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-extrabold text-slate-900 dark:text-white block text-[11px] uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  2. Business Impact
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug font-normal">{blk.businessImpact}</p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-extrabold text-slate-900 dark:text-white block text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  3. Expected AI Impact & Behavior
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-snug font-normal">
                  {blk.aiImpact || 'Forces RAG search engines to mark business details as unverified, causing AI to default to competitors who provide explicit machine-readable facts.'}
                </p>
              </div>
            </div>

            {/* Evidence & Recommendation */}
            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400 italic">
                <strong>Evidence:</strong> "{blk.evidence}"
              </span>
              <span className="text-sky-600 dark:text-sky-400 font-semibold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                <span>Fix: {blk.recommendation}</span>
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
