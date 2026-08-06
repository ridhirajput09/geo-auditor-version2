import React from 'react';
import { KnowledgeGapTopic } from '../types/geo.js';
import { Layers, HelpCircle, AlertCircle, CheckCircle } from 'lucide-react';

interface KnowledgeGapProps {
  topics: KnowledgeGapTopic[];
}

export const KnowledgeGapMap: React.FC<KnowledgeGapProps> = ({ topics }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                AI Knowledge Gap Map
              </h3>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                Unanswered High-Intent Questions
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Identifies critical business knowledge gaps where missing website content causes LLMs (ChatGPT, Gemini, Perplexity) to lose recommendation confidence.
            </p>
          </div>
        </div>
      </div>

      {/* Topics Bars */}
      <div className="space-y-4">
        {(topics || []).map((t, idx) => (
          <div key={idx} className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-slate-900 dark:text-white text-sm">{t.topic}</span>
              <span
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                  t.coverageScore >= 80
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                    : t.coverageScore >= 40
                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                }`}
              >
                {t.status} ({t.coverageScore}% Coverage)
              </span>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  t.coverageScore >= 80
                    ? 'bg-emerald-500'
                    : t.coverageScore >= 40
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${t.coverageScore}%` }}
              />
            </div>

            {/* Unanswered Buyer Questions Callout */}
            {(t.missingKeyQuestions || []).length > 0 && (
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1 text-xs">
                <div className="flex items-center space-x-1.5 font-bold text-rose-600 dark:text-rose-400 text-[11px]">
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Unanswered Buyer Decision Prompts:</span>
                </div>
                <ul className="space-y-1 text-slate-600 dark:text-slate-400 text-[11px] list-disc list-inside">
                  {(t.missingKeyQuestions || []).map((q, qIdx) => (
                    <li key={qIdx}>{q}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

