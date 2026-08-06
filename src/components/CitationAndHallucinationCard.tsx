import React from 'react';
import { AIConfidenceLossItem, CitationReadiness, HallucinationRisk } from '../types/geo.js';
import { ShieldAlert, Quote, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';

interface CitationProps {
  confidenceLoss: AIConfidenceLossItem[];
  citationReadiness: CitationReadiness;
  hallucinationRisk: HallucinationRisk;
}

export const CitationAndHallucinationCard: React.FC<CitationProps> = ({
  confidenceLoss,
  citationReadiness,
  hallucinationRisk,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* AI Confidence Loss Meter & Citation Readiness */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        
        <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              AI Confidence Loss Meter
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Estimate of how missing content blocks reduce LLM recommendation confidence.
            </p>
          </div>
        </div>

        {/* Confidence Loss Loop */}
        <div className="space-y-3">
          {confidenceLoss.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <div>
                <div className="font-bold text-slate-900 dark:text-white">
                  {item.factor}
                </div>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">{item.reason}</p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-extrabold text-xs border border-rose-500/20 flex-shrink-0">
                {item.lossPercentage}%
              </span>
            </div>
          ))}
        </div>

        {/* Citation Readiness Bar */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-900 dark:text-white flex items-center space-x-1">
              <Quote className="w-3.5 h-3.5 text-sky-500" />
              <span>Citation Readiness Score</span>
            </span>
            <span className="text-sky-600 dark:text-sky-400">{citationReadiness.score}%</span>
          </div>

          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full"
              style={{ width: `${citationReadiness.score}%` }}
            />
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">{citationReadiness.summary}</p>
        </div>

      </div>

      {/* AI Hallucination Risk Meter */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        
        <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              AI Hallucination Risk Meter
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Areas where missing canonical website facts cause AI engines to hallucinate or rely on unverified forum copy.
            </p>
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
          <span className="text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
            Current Hallucination Risk Level:
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-extrabold text-xs">
            {hallucinationRisk.riskLevel} Risk
          </span>
        </div>

        {/* Expected AI Behaviors */}
        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-slate-900 dark:text-white">Expected AI Response Behavior:</h4>
          {hallucinationRisk.expectedAIBehaviors.map((beh, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 italic text-slate-600 dark:text-slate-300">
              "{beh}"
            </div>
          ))}
        </div>

        {/* Preventative Actions */}
        <div className="space-y-2 text-xs pt-2">
          <h4 className="font-bold text-slate-900 dark:text-white">Preventative Actions:</h4>
          <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
            {hallucinationRisk.preventativeActions.map((act, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
