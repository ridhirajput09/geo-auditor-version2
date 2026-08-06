import React from 'react';
import { AnalysisReport, AICitationHeatmapPage } from '../types/geo';
import { Target, AlertTriangle, CheckCircle2, FileCode, Layers, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface AICitationHeatmapProps {
  report: AnalysisReport;
}

export const AICitationHeatmap: React.FC<AICitationHeatmapProps> = ({ report }) => {
  const defaultHeatmapPages: AICitationHeatmapPage[] = report.citationHeatmap || [
    {
      pageType: 'Homepage & Core Positioning',
      urlPattern: '/',
      readinessScore: 92,
      llmAnchorElements: ['H1 Title Hierarchy', 'Organization Schema', 'Brand Tagline'],
      missingEvidence: [],
      status: 'high'
    },
    {
      pageType: 'Case Studies & Customer Stories',
      urlPattern: '/customers, /case-studies',
      readinessScore: 89,
      llmAnchorElements: ['Metrics Quotes', 'Verified Enterprise Logos', 'Testimonials'],
      missingEvidence: ['Structured Review Schema'],
      status: 'high'
    },
    {
      pageType: 'FAQ & Answer Repository',
      urlPattern: '/faq',
      readinessScore: 74,
      llmAnchorElements: ['Question Accordions', 'Direct Answers'],
      missingEvidence: ['FAQPage JSON-LD Markup'],
      status: 'moderate'
    },
    {
      pageType: 'Blog & Thought Leadership',
      urlPattern: '/blog',
      readinessScore: 43,
      llmAnchorElements: ['Article Snippets'],
      missingEvidence: ['Author E-E-A-T Schema', 'Publication Dates'],
      status: 'low'
    },
    {
      pageType: 'Pricing Tiers & Billing Specs',
      urlPattern: '/pricing',
      readinessScore: report.knowledge.businessInfo.hasPricing ? 82 : 18,
      llmAnchorElements: report.knowledge.businessInfo.hasPricing ? ['Tier Table', 'Seat Price'] : [],
      missingEvidence: report.knowledge.businessInfo.hasPricing ? [] : ['HTML Tier Table', 'API Limits', 'Currency Values'],
      status: report.knowledge.businessInfo.hasPricing ? 'high' : 'critical'
    },
    {
      pageType: 'Security & Enterprise Compliance',
      urlPattern: '/security, /trust',
      readinessScore: report.knowledge.businessInfo.hasSecurity ? 88 : 15,
      llmAnchorElements: report.knowledge.businessInfo.hasSecurity ? ['SOC2 Badge', 'GDPR'] : [],
      missingEvidence: report.knowledge.businessInfo.hasSecurity ? [] : ['SOC2 Type II Report', 'Data Residency Map'],
      status: report.knowledge.businessInfo.hasSecurity ? 'high' : 'critical'
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Page-Level Grounding Score</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Citation Probability</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            AI Citation Readiness Heatmap
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Measures which site pages Large Language Models are most likely to rely on as verifiable citation evidence when formulating recommendations.
          </p>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {defaultHeatmapPages.map((page, idx) => {
          const isHigh = page.readinessScore >= 80;
          const isModerate = page.readinessScore >= 50 && page.readinessScore < 80;
          const isLow = page.readinessScore < 50;

          return (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all space-y-3 relative overflow-hidden ${
                isHigh
                  ? 'bg-emerald-500/5 border-emerald-500/30'
                  : isModerate
                  ? 'bg-amber-500/5 border-amber-500/30'
                  : 'bg-red-500/5 border-red-500/30'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {page.pageType}
                  </h4>
                  <code className="text-[11px] text-slate-400 font-mono block">{page.urlPattern}</code>
                </div>

                <div className="text-right">
                  <span className={`text-2xl font-extrabold font-mono ${
                    isHigh ? 'text-emerald-600 dark:text-emerald-400' : isModerate ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {page.readinessScore}%
                  </span>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Citation Score</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isHigh ? 'bg-emerald-500' : isModerate ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${page.readinessScore}%` }}
                />
              </div>

              {/* Anchors vs Missing Tags */}
              <div className="space-y-2 pt-1 text-xs">
                {page.llmAnchorElements.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
                      LLM Citation Anchors:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {page.llmAnchorElements.map((anchor, aIdx) => (
                        <span key={aIdx} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-medium">
                          ✓ {anchor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {page.missingEvidence.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase text-red-500 block mb-1">
                      Missing Grounding Evidence:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {page.missingEvidence.map((missing, mIdx) => (
                        <span key={mIdx} className="px-2 py-0.5 rounded bg-red-500/10 text-red-700 dark:text-red-300 text-[10px] font-medium">
                          ✕ {missing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
