import React, { useEffect, useState } from 'react';
import { Sparkles, Globe, Cpu, CheckCircle2, ShieldCheck, FileText } from 'lucide-react';

interface AnalysisLoadingProps {
  url: string;
}

const STEPS = [
  { label: 'Crawling Target Website & Subpages...', icon: Globe },
  { label: 'Parsing Schema.org JSON-LD & Technical Signals...', icon: FileText },
  { label: 'Evaluating AI Commercial Question Coverage...', icon: Cpu },
  { label: 'Simulating LLM Competitor Decision Chains...', icon: Sparkles },
  { label: 'Synthesizing Monday Morning Action Plan...', icon: ShieldCheck },
];

export const AnalysisLoading: React.FC<AnalysisLoadingProps> = ({ url }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-xl mx-auto my-20 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-sky-500/10 text-center space-y-8 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute -top-16 -left-16 w-32 h-32 bg-sky-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Main Spinner Icon */}
      <div className="relative inline-flex items-center justify-center">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 animate-pulse">
          <Sparkles className="w-10 h-10 animate-bounce" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Analyzing AI Recommendation Decisions
        </h2>
        <p className="text-sm text-sky-600 dark:text-sky-400 font-medium truncate max-w-md mx-auto">
          {url}
        </p>
      </div>

      {/* Steps List */}
      <div className="space-y-3 text-left max-w-md mx-auto pt-2">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div
              key={idx}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all border ${
                isCurrent
                  ? 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400 font-semibold'
                  : isDone
                  ? 'bg-slate-50 dark:bg-slate-950/40 border-slate-200/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300'
                  : 'opacity-40 border-transparent text-slate-400'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              ) : isCurrent ? (
                <div className="w-5 h-5 border-2 border-sky-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
              ) : (
                <Icon className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-xs sm:text-sm">{step.label}</span>
            </div>
          );
        })}
      </div>

      <div className="text-xs text-slate-400 dark:text-slate-500 pt-2">
        Gemini 3.6 Flash is evaluating RAG chunking and LLM reasoning chains...
      </div>

    </div>
  );
};
