import React, { useState } from 'react';
import {
  AIGroundingIntelligenceEngine,
  BusinessFactStatus,
  TruthAnchorItem,
  GroundingGapItem,
  KnowledgeTopicReliability,
  LlmsTxtReadiness,
  StructuredAssetOpportunity,
  AIGroundingRecommendation,
} from '../types/geo.js';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileCode,
  Sparkles,
  Copy,
  Check,
  Database,
  Search,
  ExternalLink,
  Info,
  Layers,
  Award,
  ArrowRight,
  Code2,
  FileText,
  Download,
  Terminal,
} from 'lucide-react';

interface AIGroundingIntelligenceProps {
  grounding: AIGroundingIntelligenceEngine;
  domain: string;
}

export const AIGroundingIntelligence: React.FC<AIGroundingIntelligenceProps> = ({
  grounding,
  domain,
}) => {
  const [activeTab, setActiveTab] = useState<
    'facts' | 'anchors' | 'gaps' | 'reliability' | 'llms' | 'structured' | 'recommendations'
  >('facts');

  const [copiedLlms, setCopiedLlms] = useState(false);
  const [copiedSchemaIndex, setCopiedSchemaIndex] = useState<number | null>(null);

  const handleCopyLlms = () => {
    navigator.clipboard.writeText(grounding.llmsTxt.recommendedContent);
    setCopiedLlms(true);
    setTimeout(() => setCopiedLlms(false), 2000);
  };

  const handleCopySchema = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedSchemaIndex(idx);
    setTimeout(() => setCopiedSchemaIndex(null), 2000);
  };

  const handleDownloadLlms = () => {
    const blob = new Blob([grounding.llmsTxt.recommendedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'llms.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="ai-grounding-intelligence-section" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8">
      {/* Top Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>AI Grounding Intelligence Engine</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Factual Grounding & Knowledge Reliability Analysis
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            Evaluates observable website evidence to identify where AI assistants may struggle to generate factual, grounded answers. Identifies structured truth anchors to eliminate ambiguity and prevent third-party reliance.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/60 p-2 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Info className="w-4 h-4 text-sky-500 shrink-0" />
          <span>Evaluates crawled content evidence only</span>
        </div>
      </div>

      {/* Top 3 Score Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Grounding Coverage Score */}
        <div className="bg-slate-50/70 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Fact Grounding Coverage</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {grounding.factCoverage.filter((f) => f.status === 'Complete').length} / {grounding.factCoverage.length} Complete
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-slate-900 dark:text-white">
              {grounding.groundingCoverageScore}%
            </span>
            <span className="text-xs font-medium text-slate-500">Coverage Score</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${grounding.groundingCoverageScore}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Evaluates presence of 11 critical commercial & technical business facts.
          </p>
        </div>

        {/* 2. Truth Anchor Score */}
        <div className="bg-slate-50/70 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Machine Truth Anchors</span>
            <span className="text-sky-600 dark:text-sky-400 font-bold">
              {grounding.truthAnchors.filter((a) => a.detected).length} / {grounding.truthAnchors.length} Detected
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-slate-900 dark:text-white">
              {grounding.truthAnchorScore}%
            </span>
            <span className="text-xs font-medium text-slate-500">Anchor Score</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${grounding.truthAnchorScore}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Measures machine-readable Schema.org, HTML tables, and verified proof assets.
          </p>
        </div>

        {/* 3. Knowledge Reliability Score */}
        <div className="bg-slate-50/70 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>AI Knowledge Reliability</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
              {grounding.reliabilityTopics.filter((t) => t.confidenceLevel === 'High').length} High Confidence
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-slate-900 dark:text-white">
              {grounding.knowledgeReliabilityScore}%
            </span>
            <span className="text-xs font-medium text-slate-500">Reliability Score</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${grounding.knowledgeReliabilityScore}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Estimates factual reliability for answering common buyer decision prompts.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-px text-xs font-bold scrollbar-none">
        <button
          onClick={() => setActiveTab('facts')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'facts'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Fact Coverage Matrix</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
            {grounding.factCoverage.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('anchors')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'anchors'
              ? 'border-sky-500 text-sky-600 dark:text-sky-400 bg-sky-50/50 dark:bg-sky-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Truth Anchors</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
            {grounding.truthAnchors.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('gaps')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'gaps'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Gap Analysis</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold">
            {grounding.groundingGaps.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('reliability')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'reliability'
              ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Topic Reliability</span>
        </button>

        <button
          onClick={() => setActiveTab('llms')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'llms'
              ? 'border-violet-500 text-violet-600 dark:text-violet-400 bg-violet-50/50 dark:bg-violet-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>llms.txt Readiness</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 font-bold">
            Missing
          </span>
        </button>

        <button
          onClick={() => setActiveTab('structured')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'structured'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-cyan-50/50 dark:bg-cyan-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Structured Assets</span>
        </button>

        <button
          onClick={() => setActiveTab('recommendations')}
          className={`px-4 py-3 rounded-t-xl transition-colors whitespace-nowrap flex items-center space-x-2 border-b-2 ${
            activeTab === 'recommendations'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Grounding Recommendations</span>
        </button>
      </div>

      {/* Tab 1: Fact Coverage Matrix */}
      {activeTab === 'facts' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Business Fact Grounding Matrix
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Measures whether important business facts are explicitly available on crawlable pages.
              </p>
            </div>
            <div className="flex items-center space-x-3 text-xs font-semibold">
              <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> <span>Complete</span>
              </span>
              <span className="flex items-center space-x-1 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5" /> <span>Partial</span>
              </span>
              <span className="flex items-center space-x-1 text-rose-600 dark:text-rose-400">
                <XCircle className="w-3.5 h-3.5" /> <span>Missing</span>
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/70 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-3.5">Business Fact</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Crawl Status</th>
                  <th className="p-3.5">Crawl Evidence</th>
                  <th className="p-3.5">AI Grounding Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {grounding.factCoverage.map((fact, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                      <span>{fact.factName}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {fact.category}
                      </span>
                    </td>
                    <td className="p-3.5">
                      {fact.status === 'Complete' ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                          <span>Complete</span>
                        </span>
                      ) : fact.status === 'Partial' ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
                          <AlertTriangle className="w-3 h-3 text-amber-500" />
                          <span>Partial</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50">
                          <XCircle className="w-3 h-3 text-rose-500" />
                          <span>Missing</span>
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400 max-w-xs">
                      <div>{fact.evidence}</div>
                      {fact.missingDetails && (
                        <div className="text-[11px] text-rose-600 dark:text-rose-400 mt-0.5">
                          Missing: {fact.missingDetails}
                        </div>
                      )}
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400 max-w-xs italic text-[11px]">
                      {fact.groundingImpact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Truth Anchors */}
      {activeTab === 'anchors' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Machine-Readable AI Truth Anchors
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detects authoritative structured data and machine-readable evidence that LLM crawlers consume directly to ground answers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {grounding.truthAnchors.map((anchor) => (
              <div
                key={anchor.id}
                className={`p-5 rounded-2xl border transition-all ${
                  anchor.detected
                    ? 'bg-emerald-50/30 dark:bg-emerald-950/10 border-emerald-200/80 dark:border-emerald-900/40'
                    : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    {anchor.detected ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {anchor.name}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {anchor.type}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      anchor.detected
                        ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {anchor.detected ? 'Detected' : 'Missing'}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {anchor.locationOrUrl && (
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Target Location: <code className="text-slate-800 dark:text-slate-200">{anchor.locationOrUrl}</code>
                    </div>
                  )}
                  <p><strong className="text-slate-800 dark:text-slate-200">Business Impact:</strong> {anchor.businessImpact}</p>
                  {!anchor.detected && (
                    <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 text-amber-900 dark:text-amber-300 text-[11px] font-medium">
                      <strong>Recommendation:</strong> {anchor.recommendation}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Grounding Gap Analysis */}
      {activeTab === 'gaps' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              AI Grounding Gap Analysis
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed breakdown of ungrounded business areas where AI systems may struggle or revert to third-party sources.
            </p>
          </div>

          <div className="space-y-4">
            {grounding.groundingGaps.map((gap) => (
              <div
                key={gap.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{gap.missingInformation}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Crawl Evidence</span>
                    <p className="text-slate-700 dark:text-slate-300">{gap.evidence}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/30 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">AI Grounding Impact</span>
                    <p className="text-amber-900 dark:text-amber-200 italic">{gap.groundingImpact}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 text-xs border-t border-slate-200/60 dark:border-slate-800/60 gap-2">
                  <div className="text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Suggested Fix:</strong> {gap.suggestedImprovement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Knowledge Reliability */}
      {activeTab === 'reliability' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              AI Knowledge Reliability Index
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Evaluates how confidently official website content answers common buyer decision questions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {grounding.reliabilityTopics.map((topic, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {topic.topic}
                  </h4>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      topic.confidenceLevel === 'High'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : topic.confidenceLevel === 'Medium'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {topic.confidenceLevel} Confidence ({topic.reliabilityScore}%)
                  </span>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      topic.reliabilityScore >= 80
                        ? 'bg-emerald-500'
                        : topic.reliabilityScore >= 50
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${topic.reliabilityScore}%` }}
                  />
                </div>

                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <p><strong className="text-slate-800 dark:text-slate-200">Evidence Found:</strong> {topic.evidenceFound}</p>
                  <p className="italic text-slate-500 dark:text-slate-400">{topic.reasoning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: llms.txt Readiness */}
      {activeTab === 'llms' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-violet-500/10 border border-violet-500/20">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>llms.txt Standard Status</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {grounding.llmsTxt.statusText}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
                {grounding.llmsTxt.purposeDescription}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyLlms}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs transition-colors flex items-center space-x-1.5 shadow-md shadow-violet-500/20 cursor-pointer"
              >
                {copiedLlms ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedLlms ? 'Copied llms.txt!' : '1-Click Copy llms.txt'}</span>
              </button>

              <button
                onClick={handleDownloadLlms}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {grounding.llmsTxt.benefits.map((benefit, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Code Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-violet-500" />
                <span>Recommended llms.txt File Preview (Ready to Deploy at https://{domain}/llms.txt)</span>
              </span>
              <span className="text-slate-400 font-mono text-[11px]">Markdown format</span>
            </div>

            <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed max-h-96">
              <code>{grounding.llmsTxt.recommendedContent}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Tab 6: Structured AI Assets */}
      {activeTab === 'structured' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Structured Data Opportunities (Schema.org)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              1-Click generate and copy schema scripts to embed in your website header for instant machine grounding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {grounding.structuredAssets.map((asset, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-4 h-4 text-cyan-500" />
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {asset.schemaType} Schema
                    </h4>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      asset.status === 'Detected'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : asset.status === 'Incomplete'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {asset.status}
                  </span>
                </div>

                <div className="relative">
                  <pre className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto max-h-40 border border-slate-800">
                    <code>{asset.generatedJsonLd}</code>
                  </pre>
                  <button
                    onClick={() => handleCopySchema(asset.generatedJsonLd, idx)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold transition-colors flex items-center space-x-1 cursor-pointer"
                  >
                    {copiedSchemaIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSchemaIndex === idx ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 7: Grounding Recommendations */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Prioritized Grounding Action Plan
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Actionable recommendations ranked by Business Impact, Grounding Impact, and expected gain.
            </p>
          </div>

          <div className="space-y-4">
            {grounding.topGroundingRecommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{rec.title}</span>
                  </h4>
                  <div className="flex items-center space-x-2 text-xs font-bold">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-mono">
                      Est. +{Math.max(5, rec.expectedGain - 3)}–{rec.expectedGain + 3}% Grounding Gain
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      Est. {rec.estimatedTime}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
                    <strong className="text-slate-800 dark:text-slate-200">Grounding Impact:</strong> {rec.groundingImpact}
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
                    <strong className="text-slate-800 dark:text-slate-200">Crawl Evidence:</strong> {rec.evidence}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-200 text-xs font-medium">
                  <strong>Actionable Step:</strong> {rec.actionableStep}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
