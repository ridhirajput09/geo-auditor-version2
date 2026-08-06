export interface WebsiteKnowledgeObject {
  url: string;
  domain: string;
  title: string;
  metaDescription: string;
  headings: { level: string; text: string }[];
  paragraphsSample: string[];
  tablesCount: number;
  tablesSample: { headers: string[]; rows: string[][] }[];
  imagesCount: number;
  imagesWithAltCount: number;
  internalLinksCount: number;
  externalLinksCount: number;
  canonicalUrl: string;
  openGraphTags: Record<string, string>;
  schemaTypes: string[];
  jsonLdRaw: any[];
  robotsTxt: {
    exists: boolean;
    allowsAI: boolean;
    raw?: string;
  };
  sitemap: {
    exists: boolean;
    urlCount: number;
    raw?: string;
  };
  businessInfo: {
    category: string;
    hasPricing: boolean;
    hasSecurity: boolean;
    hasFAQ: boolean;
    hasAbout: boolean;
    hasContact: boolean;
    hasTermsPrivacy: boolean;
    hasTestimonials: boolean;
    hasCaseStudies: boolean;
    hasComparisonPages: boolean;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
  };
}

export interface SignalResult {
  id: string;
  name: string;
  pillar: 'discoverability' | 'answerability' | 'trust' | 'recommendation' | 'actionReadiness';
  score: number;
  maxScore: number;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  evidence: string[];
  recommendations: string[];
  impact: string;
}

export interface ScoreBreakdown {
  discoverability: { score: number; maxScore: number; details: string };
  answerability: { score: number; maxScore: number; details: string };
  trust: { score: number; maxScore: number; details: string };
  recommendationIntelligence: { score: number; maxScore: number; details: string };
  actionReadiness: { score: number; maxScore: number; details: string };
  totalScore: number;
  recommendationProbability: number;
}

export interface AIQuestionCoverage {
  id: string;
  question: string;
  category: string;
  answered: boolean;
  confidence: number;
  evidence: string;
  missingInformation: string;
  priority: 'High' | 'Medium' | 'Low';
  businessImpact: string;
}

export interface KnowledgeGapTopic {
  topic: string;
  coverageScore: number; // 0-100
  status: 'Complete' | 'Partial' | 'Missing';
  missingKeyQuestions: string[];
}

export interface AIVisibilityBlocker {
  id: string;
  issue: string;
  evidence: string;
  whyItMatters: string;
  businessImpact: string;
  aiImpact: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  estimatedEffort: 'Low' | 'Medium' | 'High';
  expectedGain: number; // e.g. 14
  recommendation: string;
  confidenceLevel?: 'High' | 'Medium' | 'Critical';
  evidenceSource?: string;
}

export interface ReasoningStep {
  stepNumber: number;
  decisionFactor: string;
  whyTargetFailed: string;
  whyCompetitorWon: string;
  evidenceQuote: string;
}

export interface AIRecommendationReasoningChain {
  competitorName: string;
  competitorUrl: string;
  userPromptScenario: string;
  llmDecisionOutcome: string;
  reasoningSteps: ReasoningStep[];
  keyDifferentiatorSummary: string;
}

export interface CompetitorFeatureRow {
  featureName: string;
  targetValue: string | boolean;
  competitorValues: Record<string, string | boolean>;
  gapSeverity: 'critical' | 'moderate' | 'minor' | 'none';
  strategicAction: string;
}

export interface CompetitorGapMatrix {
  competitors: { name: string; url: string }[];
  rows: CompetitorFeatureRow[];
}

export interface AIRecommendationSimulatorItem {
  id: string;
  actionTitle: string;
  gainPercentage: number;
  description: string;
  implemented: boolean;
  category: string;
}

export interface AIConfidenceLossItem {
  id: string;
  factor: string;
  lossPercentage: number; // e.g. -18
  reason: string;
  priority: 'Critical' | 'High' | 'Medium';
}

export interface CitationFactor {
  name: string;
  score: number; // 0-100
  status: 'strong' | 'moderate' | 'weak' | 'missing';
  evidence: string;
}

export interface CitationReadiness {
  score: number; // 0-100
  factors: CitationFactor[];
  summary: string;
}

export interface HallucinationRisk {
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  reasons: string[];
  missingTopicsAtRisk: string[];
  expectedAIBehaviors: string[];
  preventativeActions: string[];
}

export interface MondayActionPlanItem {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  title: string;
  description: string;
  contentType: 'Pricing Page' | 'FAQ Block' | 'Comparison Page' | 'Security Overview' | 'Case Study Template' | 'ROI Guide';
  impact: string;
  effort: 'Low' | 'Medium' | 'High';
  expectedGain: number;
  confidenceLevel?: 'High' | 'Medium' | 'Critical';
  evidenceSource?: string;
  weaknessFixed?: string;
  aiMechanicReason?: string;
}

export type ActionPlanItem = MondayActionPlanItem;

export interface AIGeneratedContent {
  id: string;
  contentType: string;
  title: string;
  description: string;
  contentMarkdown: string;
}

export interface AICitationHeatmapPage {
  pageType: string;
  urlPattern: string;
  readinessScore: number; // 0-100
  llmAnchorElements: string[];
  missingEvidence: string[];
  status: 'high' | 'moderate' | 'low' | 'critical';
}

export interface AIDecisionStep {
  id: string;
  promptCategory: string;
  buyerCriterion: string;
  targetStatus: 'passed' | 'failed' | 'warning';
  competitorStatus: 'passed' | 'failed';
  targetEvidence: string;
  competitorEvidence: string;
  decisionReason: string;
}

export interface CrawledEvidenceItem {
  urlPath: string;
  httpStatus: number;
  status: 'verified' | 'missing' | 'incomplete';
  detectedSignals: string[];
  missingSignals: string[];
  parsedSnippet: string;
  category: string;
}

// AI Grounding Intelligence Engine Interfaces
export interface BusinessFactStatus {
  factName: string;
  category: 'Commercial' | 'Technical' | 'Trust' | 'Operational';
  status: 'Complete' | 'Partial' | 'Missing';
  evidence: string;
  missingDetails?: string;
  groundingImpact: string;
}

export interface TruthAnchorItem {
  id: string;
  name: string;
  detected: boolean;
  type: 'Structured Data' | 'Table Data' | 'Statistical Evidence' | 'Third-Party Proof';
  locationOrUrl?: string;
  priority: 'Critical' | 'High' | 'Medium';
  businessImpact: string;
  recommendation: string;
}

export interface GroundingGapItem {
  id: string;
  missingInformation: string;
  evidence: string;
  groundingImpact: string;
  potentialBusinessImpact: string;
  suggestedImprovement: string;
}

export interface KnowledgeTopicReliability {
  topic: string;
  confidenceLevel: 'High' | 'Medium' | 'Low' | 'Missing';
  reliabilityScore: number;
  evidenceFound: string;
  reasoning: string;
}

export interface LlmsTxtReadiness {
  exists: boolean;
  urlChecked: string;
  statusText: string;
  purposeDescription: string;
  benefits: string[];
  recommendedContent: string;
}

export interface StructuredAssetOpportunity {
  schemaType: 'FAQPage' | 'Organization' | 'Product' | 'SoftwareApplication' | 'BreadcrumbList' | 'Article';
  status: 'Detected' | 'Incomplete' | 'Missing';
  detectedLocation?: string;
  generatedJsonLd: string;
}

export interface AIGroundingRecommendation {
  id: string;
  title: string;
  businessImpact: 'High' | 'Critical' | 'Medium';
  groundingImpact: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  estimatedTime: string;
  expectedGain: number;
  evidence: string;
  actionableStep: string;
}

export interface AIGroundingIntelligenceEngine {
  groundingCoverageScore: number;
  truthAnchorScore: number;
  knowledgeReliabilityScore: number;
  factCoverage: BusinessFactStatus[];
  truthAnchors: TruthAnchorItem[];
  groundingGaps: GroundingGapItem[];
  reliabilityTopics: KnowledgeTopicReliability[];
  llmsTxt: LlmsTxtReadiness;
  structuredAssets: StructuredAssetOpportunity[];
  topGroundingRecommendations: AIGroundingRecommendation[];
}

export interface QueryRankCompetitor {
  rank: number;
  name: string;
  domain: string;
  strengths: string[];
  whyOutranks: string[];
}

export interface QueryGapFactor {
  factor: string;
  yourScore: number;
  competitorAvgScore: number;
  bestCompetitorScore: number;
  justification: string;
}

export interface QueryActionRoadmapItem {
  priority: 'Priority 1 (High Impact)' | 'Priority 2 (Medium Impact)' | 'Priority 3 (Incremental Gains)';
  action: string;
  expectedImpact: string;
}

export interface SearchQueryRankingAnalysis {
  query: string;
  targetDomain: string;
  detectedPosition: number | null;
  positionLabel: string;
  overallVisibilityScore: number;
  platformPresence: {
    platform: string;
    status: 'Ranked Top 3' | 'Ranked Top 5' | 'Ranked Top 10' | 'Not Cited' | 'Top Citation';
    positionText: string;
  }[];
  strengths: string[];
  weaknesses: string[];
  missingVisibilityReasons?: string[];
  topRankedCompetitors: QueryRankCompetitor[];
  gapAnalysisTable: QueryGapFactor[];
  improvementRoadmap: QueryActionRoadmapItem[];
  futureRankPrediction: {
    currentPositionText: string;
    estimatedPositionAfterImprovements: string;
    currentScore: number;
    estimatedScoreAfterImprovements: number;
    confidenceLevel: string;
    primaryLeverExplanation: string;
  };
}

export interface AnalysisReport {
  id: string;
  createdAt: string;
  url: string;
  domain: string;
  competitorUrls: string[];
  knowledge: WebsiteKnowledgeObject;
  scores: ScoreBreakdown;
  signals: SignalResult[];
  blockers: AIVisibilityBlocker[];
  reasoningChains: AIRecommendationReasoningChain[];
  questionCoverage: AIQuestionCoverage[];
  knowledgeGapMap: KnowledgeGapTopic[];
  competitorGap: CompetitorGapMatrix;
  confidenceLoss: AIConfidenceLossItem[];
  citationReadiness: CitationReadiness;
  hallucinationRisk: HallucinationRisk;
  simulatorItems: AIRecommendationSimulatorItem[];
  actionPlan: MondayActionPlanItem[];
  contentSuggestions: AIGeneratedContent[];
  executiveSummary: string;
  citationHeatmap?: AICitationHeatmapPage[];
  decisionTreeSteps?: AIDecisionStep[];
  crawledEvidence?: CrawledEvidenceItem[];
  groundingIntelligence?: AIGroundingIntelligenceEngine;
  queryRankingAnalysis?: SearchQueryRankingAnalysis;
}
