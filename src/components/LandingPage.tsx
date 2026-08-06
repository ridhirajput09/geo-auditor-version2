import React from 'react';
import { AnalyzeForm } from './AnalyzeForm';
import { Sparkles, Brain, Target, ShieldCheck, Compass, CheckCircle, HelpCircle, ArrowUpRight, BarChart2, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onStartAnalysis: (url: string, competitorUrls: string[], searchQuery?: string) => void;
  isLoading: boolean;
  onExploreBenchmark: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartAnalysis,
  isLoading,
  onExploreBenchmark,
}) => {
  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-4xl mx-auto px-4">
        
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-sky-500/10 text-slate-800 dark:text-sky-300 text-xs font-bold border border-slate-200 dark:border-sky-500/20">
          <Sparkles className="w-3.5 h-3.5 text-sky-500" />
          <span>The AI Search & Recommendation Intelligence Platform</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
          Understand AI's Recommendation Decisions.{' '}
          <span className="text-sky-600 dark:text-sky-400">
            Become the Recommended Answer.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Traditional SEO tools monitor Google search rankings. GEO Insight reverse engineers the step-by-step reasoning chains and query rankings of ChatGPT Search, Google AI Overviews, Gemini, Perplexity, and Claude Web:
          <strong className="text-slate-900 dark:text-white font-semibold"> Why does AI rank your competitor #1? And how do you win the top spot?</strong>
        </p>

        {/* Analyze Form Embed */}
        <div className="pt-2">
          <AnalyzeForm onStartAnalysis={onStartAnalysis} isLoading={isLoading} />
        </div>

        <div className="pt-2">
          <button
            onClick={onExploreBenchmark}
            className="inline-flex items-center space-x-1.5 text-xs text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 font-bold transition-colors cursor-pointer group"
          >
            <span>Or explore pre-computed benchmark report (Notion vs Competitors)</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* The Core Capabilities Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built Around Core GEO Intelligence
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Actionable insights that answer the key questions of modern AI search optimization
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              1. AI Query Ranking Analysis
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Evaluate how your domain ranks for specific target prompts (e.g., "best college in Ghaziabad", "top CRM software"). Discover detected positions, platform citations, and competitor gap metrics.
            </p>
            <ul className="text-xs space-y-1.5 text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /><span>ChatGPT, Gemini & Perplexity visibility</span></li>
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /><span>Gap analysis & outranking justification</span></li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 hover:border-sky-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              2. Reverse Engineer LLM Reasoning
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Examine the step-by-step logic AI models use when choosing between your site and a competitor. Identify missing pricing, schema gaps, and unverified claims.
            </p>
            <ul className="text-xs space-y-1.5 text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" /><span>Step-by-step decision trees</span></li>
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" /><span>Competitor feature gap matrix</span></li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 hover:border-indigo-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              3. Monday Morning Action Roadmap
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Get an actionable, day-by-day plan with ready-to-publish Markdown content blocks, JSON-LD schema code snippets, and an interactive simulation calculator.
            </p>
            <ul className="text-xs space-y-1.5 text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" /><span>Day-by-day implementation plan</span></li>
              <li className="flex items-center space-x-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" /><span>1-Click AI content generator</span></li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};
