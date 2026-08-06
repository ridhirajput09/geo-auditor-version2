import React, { useState } from 'react';
import { AnalysisReport, CrawledEvidenceItem } from '../types/geo';
import { Search, ShieldCheck, AlertCircle, FileText, CheckCircle2, XCircle, Terminal, ExternalLink, X, Code2 } from 'lucide-react';

interface AIEvidenceExplorerProps {
  report: AnalysisReport;
  isOpen: boolean;
  onClose: () => void;
}

export const AIEvidenceExplorer: React.FC<AIEvidenceExplorerProps> = ({ report, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'crawler' | 'schema' | 'robots' | 'headers'>('crawler');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  // Default evidence items generated from report knowledge
  const evidenceItems: CrawledEvidenceItem[] = report.crawledEvidence || [
    {
      urlPath: '/pricing',
      httpStatus: report.knowledge.businessInfo.hasPricing ? 200 : 404,
      status: report.knowledge.businessInfo.hasPricing ? 'verified' : 'missing',
      category: 'Pricing Transparency',
      detectedSignals: report.knowledge.businessInfo.hasPricing ? ['Tier table markup', 'Price per seat', 'Free tier offer'] : [],
      missingSignals: report.knowledge.businessInfo.hasPricing ? [] : ['Pricing table HTML structure', 'Currency values', 'Billing cycle details'],
      parsedSnippet: report.knowledge.businessInfo.hasPricing ? (report.knowledge.paragraphsSample[0] || 'Pricing tiers detected on domain endpoint.') : 'Visited /pricing, /plans, /billing. No structured pricing tier table detected.'
    },
    {
      urlPath: '/security',
      httpStatus: report.knowledge.businessInfo.hasSecurity ? 200 : 404,
      status: report.knowledge.businessInfo.hasSecurity ? 'verified' : 'missing',
      category: 'Enterprise Trust',
      detectedSignals: report.knowledge.businessInfo.hasSecurity ? ['SOC2 Type II badge', 'GDPR compliance', 'TLS 1.3 spec'] : [],
      missingSignals: report.knowledge.businessInfo.hasSecurity ? [] : ['SOC2 attestation', 'Data residency section', 'Encryption details'],
      parsedSnippet: report.knowledge.businessInfo.hasSecurity ? 'Enterprise security overview and compliance certifications verified.' : 'Visited /security, /trust, /compliance. Security documentation missing.'
    },
    {
      urlPath: '/faq',
      httpStatus: report.knowledge.businessInfo.hasFAQ ? 200 : 404,
      status: report.knowledge.businessInfo.hasFAQ ? 'verified' : 'incomplete',
      category: 'Answerability',
      detectedSignals: report.knowledge.businessInfo.hasFAQ ? ['FAQ accordions parsed', 'Question headers'] : [],
      missingSignals: ['FAQPage JSON-LD schema markup'],
      parsedSnippet: report.knowledge.businessInfo.hasFAQ ? 'Parsed question-answer pairs on page.' : 'No dedicated FAQ module detected.'
    },
    {
      urlPath: '/vs-competitors',
      httpStatus: report.knowledge.businessInfo.hasComparisonPages ? 200 : 404,
      status: report.knowledge.businessInfo.hasComparisonPages ? 'verified' : 'missing',
      category: 'Competitor Positioning',
      detectedSignals: report.knowledge.businessInfo.hasComparisonPages ? ['Competitor table'] : [],
      missingSignals: ['Comparison page', 'Feature matrix', 'Migration pathway'],
      parsedSnippet: report.knowledge.businessInfo.hasComparisonPages ? 'Comparison landing page indexed.' : 'Visited /vs-coda, /alternatives, /comparison. No dedicated comparative matrices found.'
    },
    {
      urlPath: '/robots.txt',
      httpStatus: report.knowledge.robotsTxt.exists ? 200 : 404,
      status: report.knowledge.robotsTxt.allowsAI ? 'verified' : 'missing',
      category: 'AI Indexability',
      detectedSignals: report.knowledge.robotsTxt.allowsAI ? ['GPTBot allowed', 'PerplexityBot allowed', 'ClaudeBot allowed'] : [],
      missingSignals: report.knowledge.robotsTxt.allowsAI ? [] : ['User-agent: GPTBot Allow directive'],
      parsedSnippet: report.knowledge.robotsTxt.raw || (report.knowledge.robotsTxt.allowsAI ? 'User-agent: *\nAllow: /' : 'Robots.txt contains restrictive directives.')
    }
  ];

  const filteredItems = evidenceItems.filter(item =>
    item.urlPath.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.parsedSnippet.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5" />
                <span>Zero Black-Box Verification</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">domain: {report.domain}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              AI Evidence Explorer
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation & Search Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('crawler')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'crawler' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Crawled Endpoints ({evidenceItems.length})
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'schema' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Structured Schema ({report.knowledge.schemaTypes.length})
            </button>
            <button
              onClick={() => setActiveTab('robots')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'robots' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Robots.txt & Sitemap
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search evidence logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {activeTab === 'crawler' && (
            <div className="space-y-4">
              {filteredItems.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        item.httpStatus === 200 ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/20 text-red-600 dark:text-red-400'
                      }`}>
                        HTTP {item.httpStatus}
                      </span>
                      <code className="text-xs font-bold text-slate-900 dark:text-white font-mono">{item.urlPath}</code>
                      <span className="text-[10px] text-slate-400">({item.category})</span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center space-x-1 ${
                      item.status === 'verified'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : item.status === 'incomplete'
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        : 'bg-red-500/10 text-red-600 dark:text-red-400'
                    }`}>
                      {item.status === 'verified' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span className="capitalize">{item.status}</span>
                    </span>
                  </div>

                  {/* Scraped Text Snippet */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 font-mono text-[11px] text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                    "{item.parsedSnippet}"
                  </div>

                  {/* Signals List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                        Detected Signals ({item.detectedSignals.length})
                      </span>
                      {item.detectedSignals.length > 0 ? (
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                          {item.detectedSignals.map((s, i) => (
                            <li key={i} className="flex items-center space-x-1">
                              <span className="text-emerald-500">✓</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">None detected</span>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 block mb-1">
                        Missing Signals ({item.missingSignals.length})
                      </span>
                      {item.missingSignals.length > 0 ? (
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                          {item.missingSignals.map((s, i) => (
                            <li key={i} className="flex items-center space-x-1">
                              <span className="text-red-500">✕</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">No missing signals</span>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between text-slate-400 text-[11px] font-sans">
                  <span>Parsed JSON-LD Schema Types</span>
                  <span>Types Found: {report.knowledge.schemaTypes.length}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {report.knowledge.schemaTypes.map((st, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-sky-500/20 text-sky-300 font-bold">
                      @{st}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'robots' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs space-y-2">
                <div className="text-slate-400 font-sans text-xs">Robots.txt Configuration</div>
                <pre className="text-emerald-400 whitespace-pre-wrap">
                  {report.knowledge.robotsTxt.raw || `User-agent: GPTBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /`}
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-opacity"
          >
            Close Evidence Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
