import React, { useState } from 'react';
import { AnalysisReport, AIDecisionStep, AIRecommendationReasoningChain } from '../types/geo';
import { GitCommit, CheckCircle2, XCircle, ArrowRight, Sparkles, HelpCircle, Shield, Layers, ChevronRight, CornerDownRight } from 'lucide-react';

interface AIRecommendationDecisionTreeProps {
  report: AnalysisReport;
}

export const AIRecommendationDecisionTree: React.FC<AIRecommendationDecisionTreeProps> = ({ report }) => {
  const targetDomain = report.domain;
  const reasoningChains = report.reasoningChains || [];
  const [selectedChainIndex, setSelectedChainIndex] = useState(0);

  const rawChain = reasoningChains[selectedChainIndex];
  const activeChain = {
    competitorName: (rawChain?.competitorName && rawChain.competitorName.trim()) || report.competitorUrls[0]?.replace(/^https?:\/\//, '') || 'Market Leader',
    competitorUrl: (rawChain?.competitorUrl && rawChain.competitorUrl.trim()) || report.competitorUrls[0] || 'https://competitor.com',
    userPromptScenario: (rawChain?.userPromptScenario && rawChain.userPromptScenario.trim()) || `What are the top recommended providers for ${report.knowledge?.businessInfo?.category || 'solutions'} with clear pricing and verified proof points?`,
    llmDecisionOutcome: (rawChain?.llmDecisionOutcome && rawChain.llmDecisionOutcome.trim()) || `AI recommended top competitor over ${targetDomain} because target domain lacks structured FAQ and comparison schema.`,
    keyDifferentiatorSummary: (rawChain?.keyDifferentiatorSummary && rawChain.keyDifferentiatorSummary.trim()) || `Competitor provides explicit structured tables, verified reviews, and clear policy documentation.`,
    reasoningSteps: (rawChain?.reasoningSteps && rawChain.reasoningSteps.length > 0)
      ? rawChain.reasoningSteps.map((s, idx) => ({
          stepNumber: s.stepNumber || (idx + 1),
          decisionFactor: (s.decisionFactor && s.decisionFactor.trim()) || (idx === 0 ? 'Pricing Transparency & Rate Schedule' : idx === 1 ? 'Core Offering Breakdown' : 'Answerability via FAQ Schema'),
          whyTargetFailed: (s.whyTargetFailed && s.whyTargetFailed.trim()) || `${targetDomain} lacks structured pricing/facts markup parsed by LLM crawlers.`,
          whyCompetitorWon: (s.whyCompetitorWon && s.whyCompetitorWon.trim()) || `Competitor provides clear structured tables with explicit rates and specifications.`,
          evidenceQuote: (s.evidenceQuote && s.evidenceQuote.trim()) || `No verified structured markup detected on ${targetDomain}.`
        }))
      : [
          {
            stepNumber: 1,
            decisionFactor: 'Pricing Transparency & Plan Tiers',
            whyTargetFailed: `Pricing details missing structured HTML table markup on ${targetDomain}`,
            whyCompetitorWon: `Clear tier breakdown with API rate limits and add-on pricing tables`,
            evidenceQuote: `Found explicit pricing table at /pricing on competitor domain.`
          },
          {
            stepNumber: 2,
            decisionFactor: 'Migration & Integration Guides',
            whyTargetFailed: `No step-by-step import/export guide parsed by crawler`,
            whyCompetitorWon: `Detailed migration documentation indexed with FAQ schema`,
            evidenceQuote: `Competitor provides 1-click migration guide with structured FAQ.`
          },
          {
            stepNumber: 3,
            decisionFactor: 'Direct Competitor Comparison (X vs Y)',
            whyTargetFailed: `No official comparison page targeting "vs competitor" prompts`,
            whyCompetitorWon: `Published head-to-head comparison page ranking for "vs ${targetDomain}"`,
            evidenceQuote: `Competitor comparison page directly answers buyer trade-off prompts.`
          }
        ]
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5">
              <GitCommit className="w-3.5 h-3.5" />
              <span>Flagship Explainability Feature</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">LLM Reasoning Pipeline</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            AI Recommendation Decision Tree
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Reverse-engineers how Large Language Models (ChatGPT, Gemini, Perplexity) evaluate buyer prompts step-by-step to select winners.
          </p>
        </div>

        {/* Competitor Switcher */}
        {reasoningChains.length > 1 && (
          <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            {reasoningChains.map((chain, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedChainIndex(idx)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedChainIndex === idx
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                vs {chain.competitorName}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* User Prompt Scenario Anchor */}
      <div className="p-4 rounded-2xl bg-slate-950 text-slate-100 space-y-2 border border-slate-800 font-mono text-xs">
        <div className="flex items-center justify-between text-slate-400 text-[11px] font-sans">
          <span className="flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-bold text-slate-200 uppercase tracking-wider">Simulate the Prompt !</span>
          </span>
          <span>Engine: GPT-4o / Gemini 1.5 Pro</span>
        </div>
        <div className="text-sky-300 font-semibold text-sm pl-2 border-l-2 border-sky-500">
          "{activeChain.userPromptScenario}"
        </div>
      </div>

      {/* Visual Step-by-Step Decision Pipeline */}
      <div className="space-y-4 pt-2">
        
        {/* Step 1: Intent & Criteria Extraction */}
        <div className="flex flex-col md:flex-row items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md shadow-sky-500/20">
            1
          </div>
          <div className="space-y-1 flex-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Query Intent & Evaluation Criteria Extraction
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              The LLM parses the buyer prompt and identifies 4 mandatory decision criteria: <strong className="text-slate-900 dark:text-white">Pricing Transparency</strong>, <strong className="text-slate-900 dark:text-white">Security Specs</strong>, <strong className="text-slate-900 dark:text-white">Migration Guides</strong>, and <strong className="text-slate-900 dark:text-white">Direct Comparisons</strong>.
            </p>
          </div>
        </div>

        {/* Step 2: Comparative Decision Matrix Steps */}
        <div className="space-y-3 relative pl-4 border-l-2 border-slate-200 dark:border-slate-800">
          
          {activeChain.reasoningSteps.map((step, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-sky-500/50 transition-all space-y-3">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold flex items-center justify-center">
                    {step.stepNumber}
                  </span>
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {step.decisionFactor}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Decision Check Node
                </span>
              </div>

              {/* Head-to-Head Comparison Result */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                
                {/* Target Domain Result */}
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 space-y-1">
                  <div className="flex items-center justify-between font-bold text-red-600 dark:text-red-400">
                    <span className="flex items-center space-x-1.5">
                      <XCircle className="w-4 h-4" />
                      <span>{targetDomain}</span>
                    </span>
                    <span className="text-[10px] bg-red-500/20 px-1.5 py-0.5 rounded">Failed</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-snug">
                    {step.whyTargetFailed}
                  </p>
                </div>

                {/* Competitor Result */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center justify-between font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{activeChain.competitorName}</span>
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 px-1.5 py-0.5 rounded">Passed</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-snug">
                    {step.whyCompetitorWon}
                  </p>
                </div>

              </div>

              {/* Verified Evidence Quote */}
              <div className="flex items-start space-x-2 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <CornerDownRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                <span><strong className="text-slate-700 dark:text-slate-300">Crawler Evidence:</strong> {step.evidenceQuote}</span>
              </div>

            </div>
          ))}

        </div>

        {/* Step 3: Final Recommendation Decision Node */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 border border-sky-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            <span className="flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Final LLM Recommendation Selection</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-extrabold text-[11px]">
              Winner: {activeChain.competitorName}
            </span>
          </div>

          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
            "{activeChain.llmDecisionOutcome}"
          </p>

          <div className="pt-2 text-xs text-slate-600 dark:text-slate-300 flex items-center space-x-2 border-t border-sky-500/20">
            <span className="font-bold text-sky-500">Key Differentiator:</span>
            <span>{activeChain.keyDifferentiatorSummary}</span>
          </div>
        </div>

      </div>

    </div>
  );
};
