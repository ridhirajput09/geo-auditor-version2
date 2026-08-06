import React from 'react';
import { ActionPlanItem } from '../types/geo.js';
import { Calendar, TrendingUp, Sparkles, Clock, ArrowRight, ShieldAlert, CheckCircle2, Terminal } from 'lucide-react';

interface ActionPlanProps {
  plan: ActionPlanItem[];
  onOpenContentGenerator: (task: ActionPlanItem) => void;
}

export const MondayActionPlan: React.FC<ActionPlanProps> = ({ plan, onOpenContentGenerator }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Monday Morning AI Recommendation Action Plan
              </h3>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                5-Day Execution Roadmap
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Prioritized execution roadmap designed specifically to eliminate identified AI recommendation blockers and outperform competitors in RAG vector search.
            </p>
          </div>
        </div>
      </div>

      {/* Days Roadmap */}
      <div className="grid grid-cols-1 gap-4">
        {plan.map((item) => (
          <div
            key={item.id}
            className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-4 hover:border-emerald-500/50 transition-all shadow-sm"
          >
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-sm">
                  {item.day}
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                  Confidence: {item.confidenceLevel || 'High (Crawler Proof)'}
                </span>
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {item.title}
                </h4>
              </div>

              <div className="flex items-center space-x-3 text-xs shrink-0">
                <span className="flex items-center space-x-1 text-slate-500 dark:text-slate-400 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Effort: <strong className="text-slate-700 dark:text-slate-200">{item.effort}</strong></span>
                </span>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-extrabold border border-emerald-500/20 flex items-center space-x-1 font-mono">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Estimated +{Math.max(5, item.expectedGain - 3)}–{item.expectedGain + 3}% Rec Gain</span>
                </span>
              </div>

            </div>

            {/* Description & Impact */}
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {item.description}
            </p>

            {/* AI Recommendation Mechanics & Blocker Fixed Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-amber-800 dark:text-amber-300 text-[11px]">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Identified Blocker Solved:</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-snug">
                  {item.weaknessFixed || 'Resolves missing structured evidence parsed by AI crawlers during product evaluation prompts.'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-sky-800 dark:text-sky-300 text-[11px]">
                  <Terminal className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>AI Recommendation Engine Mechanics:</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-snug">
                  {item.aiMechanicReason || 'Provides explicit machine-readable facts so LLM search engines (GPT-4o, Gemini, Perplexity) rank this domain over unverified competitors.'}
                </p>
              </div>
            </div>

            {/* Footer Row with Generator Button */}
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Target Outcome: <strong className="text-slate-800 dark:text-slate-200">{item.impact}</strong></span>
              </div>

              <button
                onClick={() => onOpenContentGenerator(item)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 font-extrabold text-xs shadow-sm flex items-center justify-center space-x-2 transition-all transform active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-400 dark:text-slate-950" />
                <span>Auto-Generate Copy & Schema</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

