import React from 'react';
import { CompetitorGapMatrix as CompetitorGapType } from '../types/geo.js';
import { Scale, Check, X, ShieldAlert, Sparkles, HelpCircle, Layers, Award } from 'lucide-react';

interface CompetitorGapProps {
  matrix: CompetitorGapType;
  targetDomain: string;
}

export const CompetitorGapMatrix: React.FC<CompetitorGapProps> = ({ matrix, targetDomain }) => {
  const competitors = matrix?.competitors || [];
  const primaryComp = competitors[0]?.name || 'Top Competitor';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Competitor AI Trust & Recommendation Intelligence Matrix
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold text-[10px] uppercase tracking-wider border border-amber-500/20">
                AI Authority & Grounding
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Explains why Large Language Models trust competitor domains over <span className="font-semibold text-slate-800 dark:text-slate-200">{targetDomain}</span> based on entity coverage, factual grounding, answer completeness, and structured knowledge.
            </p>
          </div>
        </div>
      </div>

      {/* Consulting Disclaimer on Competitors */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start space-x-3 text-xs text-amber-900 dark:text-amber-200">
        <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="leading-snug">
          <strong>Illustrative Sector Competitor Benchmark:</strong> Competitor columns below display benchmark profiles modeled after top-ranking peers in this industry sector. Enter specific competitor domain URLs in the search bar for head-to-head live comparisons.
        </div>
      </div>

      {/* 3 Core AI Recommendation Questions Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/40 space-y-1.5">
          <div className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center space-x-1.5">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>1. Why AI Lacks Confidence</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
            {targetDomain} lacks structured HTML pricing/cost tables, FAQ schema, and quantitative proof points, forcing AI crawlers to classify business details as unverified.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 space-y-1.5">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center space-x-1.5">
            <Award className="w-4 h-4 shrink-0" />
            <span>2. Why AI Trusts Competitors More</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
            {primaryComp} publishes explicit structured facts, complete FAQ schema, transparent fee structures, and verified case studies that RAG search engines easily extract.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/80 dark:border-sky-900/40 space-y-1.5">
          <div className="text-xs font-bold text-sky-700 dark:text-sky-400 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>3. Evidence Required to Win</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
            Deploy machine-readable Schema.org markup, plain-text comparison matrices, explicit policy disclosures, and dedicated llms.txt knowledge anchors.
          </p>
        </div>
      </div>

      {/* Detailed Head-to-Head Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
              <th className="py-3.5 px-4 font-bold">AI Decision Asset / Trust Signal</th>
              <th className="py-3.5 px-4 font-bold text-sky-600 dark:text-sky-400">{targetDomain}</th>
              {competitors.map((c, i) => (
                <th key={i} className="py-3.5 px-4 font-bold text-slate-800 dark:text-slate-200">{c.name}</th>
              ))}
              <th className="py-3.5 px-4 font-bold">AI Recommendation Behavior Impact</th>
              <th className="py-3.5 px-4 font-bold">Strategic Action Required</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
            {(matrix?.rows || []).map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-950/40 transition-colors">
                
                <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  <div className="space-y-0.5">
                    <div>{row.featureName}</div>
                    <div className="text-[10px] text-slate-400 font-normal uppercase font-mono">
                      {idx === 0 ? 'Factual Grounding' : idx === 1 ? 'Answer Completeness' : idx === 2 ? 'Entity Coverage' : 'Trust Authority'}
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4 font-bold">
                  {row.targetValue === 'Yes' || row.targetValue === 'Verified' ? (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold border border-emerald-500/20">
                      <Check className="w-3.5 h-3.5" />
                      <span>{row.targetValue}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-extrabold border border-rose-500/20">
                      <X className="w-3.5 h-3.5" />
                      <span>{row.targetValue}</span>
                    </span>
                  )}
                </td>

                {competitors.map((c, cIdx) => (
                  <td key={cIdx} className="py-3.5 px-4 text-slate-800 dark:text-slate-200 font-semibold">
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                      <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span>{row.competitorValues?.[c.name] || 'Verified'}</span>
                    </span>
                  </td>
                ))}

                <td className="py-3.5 px-4 text-xs font-medium text-slate-600 dark:text-slate-400 max-w-xs leading-snug">
                  {row.gapSeverity === 'critical' ? (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      Disqualifies {targetDomain} during commercial AI search prompt synthesis.
                    </span>
                  ) : (
                    <span className="text-amber-600 dark:text-amber-400 font-medium">
                      Lowers RAG confidence score relative to competitors.
                    </span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-xs font-bold text-sky-700 dark:text-sky-300 max-w-xs leading-snug">
                  {row.strategicAction}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

