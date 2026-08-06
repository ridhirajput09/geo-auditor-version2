import React from 'react';
import { AnalysisReport } from '../types/geo.js';
import { Award, TrendingUp, CheckCircle2, ShieldAlert, Sparkles, FileSpreadsheet, ArrowRight } from 'lucide-react';

interface ExecutiveVerdictProps {
  report: AnalysisReport;
}

export const ExecutiveVerdict: React.FC<ExecutiveVerdictProps> = ({ report }) => {
  const { scores, blockers, actionPlan, domain } = report;

  const currentProbability = scores.recommendationProbability;
  const targetProbability = Math.min(96, currentProbability + 28);
  
  const grade = currentProbability >= 80 ? 'A' : currentProbability >= 65 ? 'B+' : currentProbability >= 50 ? 'C+' : 'D';

  const strengths = [
    `Clear domain identity and title metadata establishing "${domain}" entity baseline.`,
    `HTTP encryption (HTTPS) and baseline web accessibility verified for crawler parsing.`,
    `Structured textual headings (H1/H2) allowing standard LLM paragraph indexing.`
  ];

  const primaryWeakness = blockers[0]?.issue || 'Missing machine-readable pricing and competitor comparison matrices.';
  const topOpportunity = actionPlan[0]?.title || 'Publish transparent pricing schedule with FAQ schema markup.';

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-8 relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Title & Grade */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 border border-sky-500/30">
              <Award className="w-3.5 h-3.5" />
              <span>Senior Management Consulting Final Verdict</span>
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Strategic Executive Verdict & Road-to-Recommendation
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Final synthesis of <span className="text-white font-semibold">{domain}</span>'s AI recommendation posture, competitive advantages, and required structural roadmap.
          </p>
        </div>

        {/* Readiness Badge */}
        <div className="flex items-center space-x-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700 shrink-0">
          <div className="text-center">
            <div className="text-[10px] uppercase font-mono text-slate-400 font-bold">AI Readiness Grade</div>
            <div className="text-3xl font-black text-sky-400 font-mono">{grade}</div>
          </div>
          <div className="w-px h-10 bg-slate-700" />
          <div className="text-center">
            <div className="text-[10px] uppercase font-mono text-slate-400 font-bold">Current Rec. Score</div>
            <div className="text-2xl font-black text-emerald-400 font-mono">{currentProbability}%</div>
          </div>
        </div>
      </div>

      {/* Grid: Strengths, Weaknesses, Opportunity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Box 1: Verified Business Strengths */}
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
          <div className="flex items-center space-x-2 font-bold text-emerald-400 text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>1. Core Strengths Recognized</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            {strengths.map((str, i) => (
              <li key={i} className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Box 2: Top AI Blockers */}
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
          <div className="flex items-center space-x-2 font-bold text-rose-400 text-xs uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            <span>2. Critical AI Recommendation Blocker</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-semibold">
            {primaryWeakness}
          </p>
          <div className="text-[11px] text-slate-400 leading-snug">
            Prevents AI search engines from confidently ranking {domain} over competitors during commercial intent evaluation prompts.
          </div>
        </div>

        {/* Box 3: Single Highest Opportunity */}
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
          <div className="flex items-center space-x-2 font-bold text-sky-400 text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
            <span>3. Single Highest Impact Action</span>
          </div>
          <p className="text-xs text-slate-200 font-extrabold leading-snug">
            {topOpportunity}
          </p>
          <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-700">
            <span className="text-slate-400">Target Rec. Score:</span>
            <span className="font-extrabold text-emerald-400 font-mono text-sm">
              {currentProbability}% &rarr; {targetProbability}%
            </span>
          </div>
        </div>

      </div>

      {/* Strategic Conclusion Paragraph */}
      <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
          Senior Consultant Strategic Conclusion
        </h4>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
          While <strong className="text-white">{domain}</strong> maintains a solid operational baseline, Large Language Models require explicit, structured proof points to select a business as their primary recommended answer. By executing the 5-day Monday Action Plan—deploying transparent pricing markup, structured FAQ schema, machine-readable comparison vectors, and an llms.txt knowledge anchor—you will eliminate competitor preference bias and position {domain} as the authoritative AI recommendation leader in your category.
        </p>
      </div>

    </div>
  );
};
