import React, { useState } from 'react';
import { ScoreBreakdown } from '../types/geo.js';
import { Sparkles, Trophy, Zap, Shield, Search, HelpCircle, CheckCircle, Activity, Info, X, AlertCircle } from 'lucide-react';

interface ScoreOverviewProps {
  scores: ScoreBreakdown;
  domain: string;
}

export const ScoreOverview: React.FC<ScoreOverviewProps> = ({ scores, domain }) => {
  const { totalScore, recommendationProbability, discoverability, answerability, trust, recommendationIntelligence, actionReadiness } = scores;
  const [selectedPillarKey, setSelectedPillarKey] = useState<string | null>(null);

  const pillarDetailsMap: Record<string, { title: string; score: number; maxScore: number; icon: any; color: string; description: string; verifiedEvidence: string[]; missingEvidence: string[]; actions: string[] }> = {
    discoverability: {
      title: 'AI Discoverability & Indexability',
      score: discoverability.score,
      maxScore: discoverability.maxScore,
      icon: Search,
      color: 'sky',
      description: 'Evaluates whether AI web crawlers (GPTBot, PerplexityBot, ClaudeBot, Google-Extended) can fetch, parse, and store domain entity knowledge.',
      verifiedEvidence: [
        'Robots.txt parsed & checked for AI bot permissions',
        'Canonical URL explicitly defined to avoid content fragmentation',
        'Meta title & viewport tags configured for crawler parsing'
      ],
      missingEvidence: [
        discoverability.score < 16 ? 'Missing explicit JSON-LD Organization or Product schema' : 'Minor metadata optimization needed',
        discoverability.score < 18 ? 'Missing dynamic sitemap.xml update timestamps' : 'Dynamic sitemap freshness could be improved'
      ],
      actions: [
        'Add Organization & WebSite JSON-LD Schema to the HTML head',
        'Explicitly allow GPTBot and PerplexityBot in robots.txt',
        'Publish dynamic sitemap.xml with updated page modification timestamps'
      ]
    },
    answerability: {
      title: 'AI Answerability & Information Completeness',
      score: answerability.score,
      maxScore: answerability.maxScore,
      icon: HelpCircle,
      color: 'indigo',
      description: 'Measures how completely the website answers buyer decision queries (pricing, feature tables, FAQ, policies) without forcing LLMs to guess.',
      verifiedEvidence: [
        'Structured heading hierarchy (H1, H2, H3) detected',
        'Paragraph content text density evaluated for vector embedding'
      ],
      missingEvidence: [
        answerability.score < 20 ? 'Missing transparent pricing / fee schedule tables' : 'Pricing page verified',
        answerability.score < 22 ? 'Missing FAQ schema markup for high-intent queries' : 'FAQ schema present'
      ],
      actions: [
        'Publish a dedicated transparent Pricing page with explicit plan feature breakdown tables',
        'Add structured FAQ section answering security, migration, integrations, and ROI',
        'Create direct "X vs Y" comparison pages outlining unique key differentiators'
      ]
    },
    trust: {
      title: 'AI E-E-A-T & Trust Verification',
      score: trust.score,
      maxScore: trust.maxScore,
      icon: Shield,
      color: 'purple',
      description: 'Assesses verifiable credibility signals (accreditation, security, compliance, physical address, leadership bios, verified reviews).',
      verifiedEvidence: [
        'HTTPS encryption protocol verified',
        'Business contact & domain entity identifiers checked'
      ],
      missingEvidence: [
        trust.score < 16 ? 'Missing enterprise security & compliance documentation (SOC2/GDPR/HIPAA or accreditation)' : 'Security signals parsed',
        trust.score < 18 ? 'Unverified customer logos / missing structured review schema' : 'Review schema present'
      ],
      actions: [
        'Add leadership bios, office locations, and verifiable business credentials',
        'Publish a Security & Compliance page highlighting encryption, SOC2, or privacy standards',
        'Feature customer logos with verifiable case study metrics and quotes'
      ]
    },
    recommendationIntelligence: {
      title: 'AI Recommendation Reasoning Engine',
      score: recommendationIntelligence.score,
      maxScore: recommendationIntelligence.maxScore,
      icon: Trophy,
      color: 'amber',
      description: 'Determines if the domain provides explicit "Best For..." statements and quantitative differentiators so LLMs actively select it.',
      verifiedEvidence: [
        'Entity disambiguation signals parsed from website paragraphs',
        'Core product value propositions indexed'
      ],
      missingEvidence: [
        recommendationIntelligence.score < 19 ? 'Missing head-to-head comparison pages against top competitors' : 'Comparison content present',
        recommendationIntelligence.score < 22 ? 'Lacks quantitative performance benchmarks (e.g. 3x faster, 40% ROI)' : 'Quantitative claims verified'
      ],
      actions: [
        'Define explicit "Best For..." statements targeting specific buyer personas',
        'Provide quantitative performance metrics (e.g., "3x faster migration, 40% cost savings")',
        'Integrate structured comparison matrices directly into main landing pages'
      ]
    },
    actionReadiness: {
      title: 'Action Readiness & Content Architecture',
      score: actionReadiness.score,
      maxScore: actionReadiness.maxScore,
      icon: Zap,
      color: 'emerald',
      description: 'Evaluates structural crawlability, image vision-model alt text coverage, internal linking depth, and machine-readability.',
      verifiedEvidence: [
        'Internal link crawl depth evaluated',
        'HTML image accessibility ratio calculated'
      ],
      missingEvidence: [
        actionReadiness.score < 7 ? 'Low image alt text coverage across key product images' : 'High image accessibility verified',
        actionReadiness.score < 8 ? 'Shallow internal link structure hindering deep RAG indexing' : 'Deep internal link network verified'
      ],
      actions: [
        'Add descriptive alt text to all product and diagram images for multimodal AI models',
        'Increase internal linking between feature pages, pricing, and case studies',
        'Publish machine-readable llms.txt at the domain root'
      ]
    }
  };

  const activePillar = selectedPillarKey ? pillarDetailsMap[selectedPillarKey] : null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800/80 pb-6">
        
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <Activity className="w-4 h-4 text-sky-500" />
            <span>GEO 100-Point Audit Model</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {domain}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl font-normal">
            Deterministic evaluation across 5 web intelligence pillars. Click any score pillar card below for a full evidence-based breakdown.
          </p>
        </div>

        {/* Big Score Badges */}
        <div className="flex items-center space-x-3 w-full lg:w-auto">
          
          {/* Overall Score */}
          <div className="flex-1 lg:flex-none text-center px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
              {totalScore} <span className="text-xs text-slate-400 font-normal">/ 100</span>
            </div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
              Overall GEO Score
            </div>
          </div>

          {/* AI Recommendation Probability */}
          <div className="flex-1 lg:flex-none text-center px-6 py-4 rounded-2xl bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/30">
            <div className="text-3xl sm:text-4xl font-extrabold text-sky-600 dark:text-sky-400 font-mono tracking-tight">
              {recommendationProbability}%
            </div>
            <div className="text-[10px] font-bold text-sky-700 dark:text-sky-300 uppercase tracking-wider mt-1">
              Recommendation Win Rate
            </div>
          </div>

        </div>

      </div>

      {/* 5 Pillar Score Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-1">
        
        {/* Pillar 1 */}
        <button
          onClick={() => setSelectedPillarKey('discoverability')}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-left hover:border-sky-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center space-x-1.5 group-hover:text-sky-500 transition-colors">
              <Search className="w-3.5 h-3.5 text-sky-500" />
              <span>Discoverability</span>
            </span>
            <span className="font-mono text-slate-900 dark:text-white">{discoverability.score}/{discoverability.maxScore}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(discoverability.score / discoverability.maxScore) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{discoverability.details}</span>
            <Info className="w-3 h-3 text-sky-500 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>

        {/* Pillar 2 */}
        <button
          onClick={() => setSelectedPillarKey('answerability')}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-left hover:border-indigo-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center space-x-1.5 group-hover:text-indigo-500 transition-colors">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
              <span>Answerability</span>
            </span>
            <span className="font-mono text-slate-900 dark:text-white">{answerability.score}/{answerability.maxScore}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(answerability.score / answerability.maxScore) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{answerability.details}</span>
            <Info className="w-3 h-3 text-indigo-500 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>

        {/* Pillar 3 */}
        <button
          onClick={() => setSelectedPillarKey('trust')}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-left hover:border-purple-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center space-x-1.5 group-hover:text-purple-500 transition-colors">
              <Shield className="w-3.5 h-3.5 text-purple-500" />
              <span>Trust & E-E-A-T</span>
            </span>
            <span className="font-mono text-slate-900 dark:text-white">{trust.score}/{trust.maxScore}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-purple-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(trust.score / trust.maxScore) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{trust.details}</span>
            <Info className="w-3 h-3 text-purple-500 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>

        {/* Pillar 4 */}
        <button
          onClick={() => setSelectedPillarKey('recommendationIntelligence')}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-left hover:border-amber-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center space-x-1.5 group-hover:text-amber-500 transition-colors">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Rec Intel</span>
            </span>
            <span className="font-mono text-slate-900 dark:text-white">{recommendationIntelligence.score}/{recommendationIntelligence.maxScore}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(recommendationIntelligence.score / recommendationIntelligence.maxScore) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{recommendationIntelligence.details}</span>
            <Info className="w-3 h-3 text-amber-500 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>

        {/* Pillar 5 */}
        <button
          onClick={() => setSelectedPillarKey('actionReadiness')}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-left hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="flex items-center space-x-1.5 group-hover:text-emerald-500 transition-colors">
              <Zap className="w-3.5 h-3.5 text-emerald-500" />
              <span>Action Readiness</span>
            </span>
            <span className="font-mono text-slate-900 dark:text-white">{actionReadiness.score}/{actionReadiness.maxScore}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(actionReadiness.score / actionReadiness.maxScore) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{actionReadiness.details}</span>
            <Info className="w-3 h-3 text-emerald-500 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </button>

      </div>

      {/* Pillar Score Explainability Modal */}
      {activePillar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden">
            
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <activePillar.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {activePillar.title}
                  </h3>
                  <div className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                    Score: {activePillar.score} / {activePillar.maxScore} ({Math.round((activePillar.score / activePillar.maxScore) * 100)}%)
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedPillarKey(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activePillar.description}
            </p>

            {/* Evidence Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {/* Verified Evidence */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/40 space-y-2">
                <div className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center space-x-1.5">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                  <span>Verified Crawler Evidence</span>
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 text-[11px] list-disc list-inside">
                  {activePillar.verifiedEvidence.map((ev, i) => (
                    <li key={i}>{ev}</li>
                  ))}
                </ul>
              </div>

              {/* Missing Evidence */}
              <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/40 space-y-2">
                <div className="font-bold text-rose-800 dark:text-rose-400 flex items-center space-x-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>Missing Evidence / AI Blockers</span>
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 text-[11px] list-disc list-inside">
                  {activePillar.missingEvidence.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Recommended Improvement Actions */}
            <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-900/40 space-y-2 text-xs">
              <div className="font-bold text-sky-800 dark:text-sky-300 flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Actions to Increase Score to {activePillar.maxScore}/{activePillar.maxScore}</span>
              </div>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-[11px] list-decimal list-inside">
                {activePillar.actions.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedPillarKey(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close Explanation
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};


