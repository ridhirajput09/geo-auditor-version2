import React, { useState } from 'react';
import { AnalysisReport, ActionPlanItem } from '../types/geo.js';
import { AIExecutiveBrief } from './AIExecutiveBrief';
import { BusinessIntelligenceSummary } from './BusinessIntelligenceSummary';
import { CrawlIntelligenceSummary } from './CrawlIntelligenceSummary';
import { AIRecommendationDecisionTree } from './AIRecommendationDecisionTree';
import { AICitationHeatmap } from './AICitationHeatmap';
import { AIEvidenceExplorer } from './AIEvidenceExplorer';
import { ScoreOverview } from './ScoreOverview';
import { AIGroundingIntelligence } from './AIGroundingIntelligence';
import { AIRecommendationReasoningCard } from './AIRecommendationReasoningCard';
import { VisibilityBlockersList } from './VisibilityBlockersList';
import { QuestionCoverageView } from './QuestionCoverageView';
import { KnowledgeGapMap } from './KnowledgeGapMap';
import { CompetitorGapMatrix } from './CompetitorGapMatrix';
import { AIRecommendationSimulator } from './AIRecommendationSimulator';
import { CitationAndHallucinationCard } from './CitationAndHallucinationCard';
import { MondayActionPlan } from './MondayActionPlan';
import { ExecutiveVerdict } from './ExecutiveVerdict';
import { AIContentGeneratorModal } from './AIContentGeneratorModal';
import { exportPdfApi } from '../services/api';
import { Download, Search } from 'lucide-react';

interface DashboardProps {
  report: AnalysisReport;
  onNewAnalysis: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ report, onNewAnalysis }) => {
  const [selectedTask, setSelectedTask] = useState<ActionPlanItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleOpenContentModal = (task: ActionPlanItem) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleExportPdf = async () => {
    setIsExporting(true);
    try {
      await exportPdfApi(report);
    } catch (err) {
      alert('Failed to launch PDF print view.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Action Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
          <span>Report ID: <code className="text-slate-900 dark:text-white font-mono">{report.id}</code></span>
          <span>&bull;</span>
          <span>Analyzed on {new Date(report.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsEvidenceOpen(true)}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-sky-500" />
            <span>Inspect Evidence Logs</span>
          </button>

          <button
            onClick={onNewAnalysis}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors cursor-pointer"
          >
            + Analyze Another Site
          </button>

          <button
            onClick={handleExportPdf}
            disabled={isExporting}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs transition-colors flex items-center space-x-1.5 shadow-md shadow-sky-500/20 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Generating PDF...' : 'Export Complete PDF'}</span>
          </button>
        </div>
      </div>

      {/* Full Audit Content */}
      <>
        {/* 1. Executive Strategic Brief */}
        <AIExecutiveBrief
          report={report}
          onOpenEvidenceExplorer={() => setIsEvidenceOpen(true)}
        />

        {/* 2. Automated Business Intelligence Summary (Before Scoring) */}
        <BusinessIntelligenceSummary report={report} />

        {/* 3. Live Crawl Intelligence Summary */}
        <CrawlIntelligenceSummary report={report} />

        {/* 4. Score Overview (100-Point Model) */}
        <ScoreOverview scores={report.scores} domain={report.domain} />

        {/* Flagship Explainability Feature: AI Recommendation Decision Tree */}
        <AIRecommendationDecisionTree report={report} />

        {/* AI Citation Readiness Heatmap */}
        <AICitationHeatmap report={report} />

        {/* Flagship: AI Grounding Intelligence Engine */}
        {report.groundingIntelligence && (
          <AIGroundingIntelligence grounding={report.groundingIntelligence} domain={report.domain} />
        )}

        {/* 5. Reverse-Engineered AI Recommendation Reasoning */}
        {report.reasoningChains && report.reasoningChains.length > 0 && (
          <AIRecommendationReasoningCard chains={report.reasoningChains} targetDomain={report.domain} />
        )}

        {/* 6. Primary AI Visibility & Grounding Blockers */}
        <VisibilityBlockersList blockers={report.blockers} />

        {/* 7. 5-Day Implementation Roadmap (Monday Action Plan) */}
        <MondayActionPlan plan={report.actionPlan} onOpenContentGenerator={handleOpenContentModal} />

        {/* 8. AI Recommendation Simulator */}
        <AIRecommendationSimulator initialScore={report.scores.recommendationProbability} items={report.simulatorItems} />

        {/* 9. Question Coverage & Knowledge Gap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <QuestionCoverageView questions={report.questionCoverage} />
          </div>
          <div className="lg:col-span-1">
            <KnowledgeGapMap topics={report.knowledgeGapMap} />
          </div>
        </div>

        {/* 10. Competitor Feature Matrix */}
        {report.competitorGap && (
          <CompetitorGapMatrix matrix={report.competitorGap} targetDomain={report.domain} />
        )}

        {/* 11. Evidence Gap Analysis */}
        <CitationAndHallucinationCard
          confidenceLoss={report.confidenceLoss}
          citationReadiness={report.citationReadiness}
          hallucinationRisk={report.hallucinationRisk}
        />

        {/* 12. Final Senior Management Consulting Executive Verdict */}
        <ExecutiveVerdict report={report} />
      </>

      {/* Evidence Explorer Modal */}
      <AIEvidenceExplorer
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        report={report}
      />

      {/* Content Generator Modal */}
      <AIContentGeneratorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={selectedTask}
        domain={report.domain}
      />

    </div>
  );
};
