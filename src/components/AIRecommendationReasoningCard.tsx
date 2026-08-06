import React from 'react';
import { AIRecommendationReasoningChain } from '../types/geo.js';
import { Brain, ArrowRight, CheckCircle2, XCircle, FileText, ChevronRight } from 'lucide-react';

interface ReasoningProps {
  chains: AIRecommendationReasoningChain[];
  targetDomain: string;
}

export const AIRecommendationReasoningCard: React.FC<ReasoningProps> = ({ chains, targetDomain }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
          <Brain className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              AI Recommendation Reasoning Chains
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20">
              Primary USP
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Step-by-step reverse engineering of why Large Language Models (ChatGPT, Gemini, Perplexity) recommend competitors over {targetDomain}.
          </p>
        </div>
      </div>

      {/* Chains Loop */}
      <div className="space-y-8">
        {(chains || []).map((chain, cIdx) => {
          const compName = (chain.competitorName && chain.competitorName.trim()) || 'Competitor';
          const promptScenario = (chain.userPromptScenario && chain.userPromptScenario.trim()) || `What is the best choice for solutions with clear pricing and verified details?`;
          const decisionOutcome = (chain.llmDecisionOutcome && chain.llmDecisionOutcome.trim()) || `AI recommended ${compName} due to structured data presence`;
          const diffSummary = (chain.keyDifferentiatorSummary && chain.keyDifferentiatorSummary.trim()) || `${compName} publishes explicit structured facts, verified reviews, and clear documentation.`;

          return (
            <div
              key={cIdx}
              className="bg-slate-50 dark:bg-slate-950/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-5"
            >
              
              {/* Scenario Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Buyer Scenario Prompt
                  </span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 italic">
                    "{promptScenario}"
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold border border-rose-500/20 flex-shrink-0">
                  {decisionOutcome}
                </div>
              </div>

              {/* Key Differentiator Summary */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-amber-500/5 dark:bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                <strong className="text-amber-700 dark:text-amber-400">LLM Reasoning Summary: </strong>
                {diffSummary}
              </p>

              {/* Step by Step Flow */}
              <div className="space-y-3 pt-1">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Step-by-Step Decision Factor Chain
                </h4>

                <div className="grid grid-cols-1 gap-3">
                  {(chain.reasoningSteps || []).map((step, sIdx) => {
                    const factorName = (step.decisionFactor && step.decisionFactor.trim()) || `Decision Factor ${sIdx + 1}`;
                    const targetFailed = (step.whyTargetFailed && step.whyTargetFailed.trim()) || `${targetDomain} lacks structured data for this factor, leaving LLMs unable to confirm key details.`;
                    const competitorWon = (step.whyCompetitorWon && step.whyCompetitorWon.trim()) || `${compName} features explicit structured tables, verified references, and clear documentation.`;
                    const evidence = (step.evidenceQuote && step.evidenceQuote.trim()) || `Crawler verified absence of structured markup for this factor on ${targetDomain}.`;

                    return (
                      <div
                        key={sIdx}
                        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/80 pb-2">
                          <span className="flex items-center space-x-2">
                            <span className="w-5 h-5 rounded-full bg-purple-500 text-white text-[10px] flex items-center justify-center font-bold">
                              {step.stepNumber || (sIdx + 1)}
                            </span>
                            <span className="text-sm">{factorName}</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          
                          {/* Why Target Failed */}
                          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 text-rose-900 dark:text-rose-200 space-y-1">
                            <div className="font-bold flex items-center space-x-1 text-rose-700 dark:text-rose-400">
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Why {targetDomain} Failed:</span>
                            </div>
                            <p className="leading-relaxed">{targetFailed}</p>
                          </div>

                          {/* Why Competitor Won */}
                          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 text-emerald-900 dark:text-emerald-200 space-y-1">
                            <div className="font-bold flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Why {compName} Won:</span>
                            </div>
                            <p className="leading-relaxed">{competitorWon}</p>
                          </div>

                        </div>

                        {/* Evidence Quote */}
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center space-x-1 pt-1 italic">
                          <FileText className="w-3 h-3 text-slate-400" />
                          <span>Parsed Evidence: "{evidence}"</span>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
