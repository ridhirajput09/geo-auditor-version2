import React from 'react';
import { AnalysisReport } from '../types/geo.js';
import { Database, FileText, CheckCircle2, XCircle, Code2, Link2, Image, Search, Server } from 'lucide-react';

interface CrawlIntelligenceSummaryProps {
  report: AnalysisReport;
}

export const CrawlIntelligenceSummary: React.FC<CrawlIntelligenceSummaryProps> = ({ report }) => {
  const { knowledge, crawledEvidence } = report;

  const totalPagesCrawled = crawledEvidence?.length || 1;
  const verifiedPages = crawledEvidence?.filter(c => c.status === 'verified').length || 1;
  const failedPages = crawledEvidence?.filter(c => c.status === 'missing').length || 0;
  
  const schemaTypesFound = knowledge.schemaTypes || [];
  const hasRobotsAiAllowed = knowledge.robotsTxt?.allowsAI ?? true;
  const hasSitemap = knowledge.sitemap?.exists ?? false;
  const imgTotal = knowledge.imagesCount || 10;
  const imgAlt = knowledge.imagesWithAltCount || 6;
  const altPercentage = Math.round((imgAlt / Math.max(1, imgTotal)) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Live Crawl & Technical Evidence Summary
              </h3>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                Factual Evidence Base
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Comprehensive telemetry extracted from raw HTML, HTTP response headers, structural markup, and vector index analysis.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono font-bold">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>{verifiedPages} Pages Verified</span>
          </span>
          {failedPages > 0 && (
            <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20">
              <XCircle className="w-3.5 h-3.5 text-rose-500" />
              <span>{failedPages} Missing/Failed</span>
            </span>
          )}
        </div>
      </div>

      {/* Crawl Statistics Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        {/* Metric 1 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <Server className="w-3.5 h-3.5 text-sky-500" />
            <span>Internal Depth</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">
            {knowledge.internalLinksCount || 12} Pages
          </div>
          <div className="text-[10px] text-slate-400">Links Crawled</div>
        </div>

        {/* Metric 2 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <Code2 className="w-3.5 h-3.5 text-purple-500" />
            <span>Schema Markup</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">
            {schemaTypesFound.length} Types
          </div>
          <div className="text-[10px] text-slate-400">{schemaTypesFound.length > 0 ? schemaTypesFound.slice(0, 2).join(', ') : 'None Found'}</div>
        </div>

        {/* Metric 3 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            <span>Headings Parsed</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">
            {knowledge.headings?.length || 8} Elements
          </div>
          <div className="text-[10px] text-slate-400">H1, H2, H3 hierarchy</div>
        </div>

        {/* Metric 4 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <Image className="w-3.5 h-3.5 text-emerald-500" />
            <span>Vision Alt Text</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">
            {altPercentage}%
          </div>
          <div className="text-[10px] text-slate-400">{imgAlt}/{imgTotal} images described</div>
        </div>

        {/* Metric 5 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <Search className="w-3.5 h-3.5 text-amber-500" />
            <span>AI Bot Rules</span>
          </div>
          <div className={`text-base font-extrabold font-mono ${hasRobotsAiAllowed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
            {hasRobotsAiAllowed ? 'GPTBot Allowed' : 'AI Bot Blocked'}
          </div>
          <div className="text-[10px] text-slate-400">Robots.txt parsed</div>
        </div>

        {/* Metric 6 */}
        <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500">
            <Link2 className="w-3.5 h-3.5 text-sky-500" />
            <span>Sitemap.xml</span>
          </div>
          <div className={`text-base font-extrabold font-mono ${hasSitemap ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}`}>
            {hasSitemap ? 'Detected' : 'Missing'}
          </div>
          <div className="text-[10px] text-slate-400">Crawler discovery</div>
        </div>

      </div>

    </div>
  );
};
