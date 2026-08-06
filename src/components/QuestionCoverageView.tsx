import React from 'react';
import { AIQuestionCoverage } from '../types/geo.js';
import { HelpCircle, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface QuestionCoverageProps {
  questions: AIQuestionCoverage[];
}

export const QuestionCoverageView: React.FC<QuestionCoverageProps> = ({ questions }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            AI Customer Question Coverage Matrix
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Evaluates whether your web content provides sufficient evidence for LLMs to answer prospective buyer queries.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 font-semibold">Category & Buyer Decision Question</th>
              <th className="py-3 px-4 font-semibold">AI Answerable</th>
              <th className="py-3 px-4 font-semibold">RAG Confidence</th>
              <th className="py-3 px-4 font-semibold">Crawler Evidence & Recommendation Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
            {(questions || []).map((q) => (
              <tr key={q.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors">
                
                <td className="py-3.5 px-4 max-w-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-0.5">
                    {q.category}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {q.question}
                  </span>
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  {q.answered ? (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Answered</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold border border-rose-500/20">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Missing</span>
                    </span>
                  )}
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap font-bold">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${q.confidence >= 75 ? 'bg-emerald-500' : q.confidence >= 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${q.confidence}%` }}
                      />
                    </div>
                    <span>{q.confidence}%</span>
                  </div>
                </td>

                <td className="py-3.5 px-4 max-w-sm">
                  {q.answered ? (
                    <div className="space-y-0.5">
                      <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        ✓ Grounded: {q.evidence}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Provides verifiable facts for LLM answer synthesis.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-rose-600 dark:text-rose-400 font-semibold">
                        ⚠️ Missing Fact: {q.missingInformation}
                      </p>
                      <p className="text-[11px] text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 p-2 rounded-lg border border-amber-200/60 dark:border-amber-900/40">
                        <strong>AI Behavior Impact:</strong> {q.businessImpact || 'Unanswered query causes LLM vector search to mark business as unverified and recommend competitors.'}
                      </p>
                    </div>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
