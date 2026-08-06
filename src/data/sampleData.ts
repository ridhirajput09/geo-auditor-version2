import { AnalysisReport } from '../types/geo.js';
import { calculateGroundingIntelligence } from '../../backend/groundingEngine.js';

const notionKnowledge = {
  url: 'https://notion.so',
  domain: 'notion.so',
  title: 'Notion – Your wiki, docs, & projects. Together.',
  metaDescription: 'A new tool that blends your everyday work apps into one. It is the all-in-one workspace for you and your team.',
  headings: [
    { level: 'h1', text: 'Your connected workspace for wiki, docs & projects' },
    { level: 'h2', text: 'Millions run on Notion every day' },
    { level: 'h2', text: 'Customize what you need' },
    { level: 'h3', text: 'AI integrated into every document' },
  ],
  paragraphsSample: [
    'Notion is the connected workspace where better, faster work happens. Now with Notion AI.',
    'Plan, write, and organize projects with team members across departments.',
    'Pricing starts with a generous free plan, with Plus tier at $10/user/month and Business tier at $18/user/month.',
  ],
  tablesCount: 2,
  tablesSample: [
    {
      headers: ['Plan Tier', 'Price', 'Core Features'],
      rows: [
        ['Free', '$0', 'Unlimited blocks for individuals, collaborative workspace'],
        ['Plus', '$10 / user / mo', 'Unlimited file uploads, 30-day page history'],
        ['Business', '$18 / user / mo', 'SAML SSO, private teamspaces, advanced analytics'],
      ],
    },
  ],
  imagesCount: 24,
  imagesWithAltCount: 22,
  internalLinksCount: 45,
  externalLinksCount: 12,
  canonicalUrl: 'https://notion.so',
  openGraphTags: { 'og:title': 'Notion', 'og:description': 'The all-in-one workspace.' },
  schemaTypes: ['Organization', 'SoftwareApplication', 'WebSite'],
  jsonLdRaw: [],
  robotsTxt: { exists: true, allowsAI: true },
  sitemap: { exists: true, urlCount: 340 },
  businessInfo: {
    category: 'B2B Software & SaaS',
    hasPricing: true,
    hasSecurity: true,
    hasFAQ: true,
    hasAbout: true,
    hasContact: true,
    hasTermsPrivacy: true,
    hasTestimonials: true,
    hasCaseStudies: true,
    hasComparisonPages: false,
    contactEmail: 'team@m.notion.so',
  },
};

export const SAMPLE_NOTION_REPORT: AnalysisReport = {
  id: 'sample-notion-2026',
  createdAt: '2026-08-06T03:00:00.000Z',
  url: 'https://notion.so',
  domain: 'notion.so',
  competitorUrls: ['https://coda.io', 'https://clickup.com'],
  executiveSummary: `Analysis of notion.so indicates exceptionally high AI Discoverability (19/20) and AI Trust (18/20), backed by structured Organization Schema and global brand recognition. However, in head-to-head AI commercial recommendation scenarios against Coda.io and ClickUp.com, Large Language Models (ChatGPT, Gemini, Perplexity) frequently cite Coda for complex formula/automation tasks and ClickUp for structured project management workflows.\n\nNotion's core opportunity to dominate 100% of commercial AI recommendation prompts lies in strengthening structured FAQ Schema around database migrations and publishing direct "Notion vs Coda" and "Notion vs ClickUp" comparative matrices. Doing so will boost Notion's AI Recommendation Probability from 78% to 94%.`,
  knowledge: notionKnowledge,
  groundingIntelligence: calculateGroundingIntelligence(notionKnowledge),
  scores: {
    discoverability: { score: 19, maxScore: 20, details: 'Flawless schema and AI crawler permissions' },
    answerability: { score: 20, maxScore: 25, details: 'Strong pricing table; lacks competitor comparison schema' },
    trust: { score: 18, maxScore: 20, details: 'High enterprise security & verified case studies' },
    recommendationIntelligence: { score: 21, maxScore: 25, details: 'High brand authority; missing comparative matrices' },
    actionReadiness: { score: 8, maxScore: 10, details: 'Excellent internal linking and accessible media' },
    totalScore: 86,
    recommendationProbability: 82,
  },
  signals: [
    {
      id: 'sig-notion-1',
      name: 'AI Discoverability & Indexability',
      pillar: 'discoverability',
      score: 19,
      maxScore: 20,
      status: 'excellent',
      evidence: ['Robots.txt explicitly allows GPTBot and Perplexity.', 'SoftwareApplication JSON-LD markup parsed.'],
      recommendations: ['Add deeper granular schema for template library.'],
      impact: 'Enables real-time retrieval by AI search bots.',
    },
  ],
  blockers: [
    {
      id: 'blk-notion-1',
      issue: 'Missing Official "Notion vs Coda" & "Notion vs ClickUp" Comparison Pages',
      evidence: 'No dedicated comparison hub parsed on notion.so domain.',
      whyItMatters: 'When buyers ask "Should I choose Notion or Coda for technical documentation?", AI relies on Coda\'s comparison page.',
      businessImpact: 'Cedes comparative evaluation share to competitors.',
      aiImpact: 'Lowers recommendation confidence during "X vs Y" buyer prompts.',
      priority: 'Critical',
      estimatedEffort: 'Medium',
      expectedGain: 12,
      recommendation: 'Publish official comparison landing pages highlighting Notion AI and database speed advantages.',
    },
  ],
  reasoningChains: [
    {
      competitorName: 'Coda.io',
      competitorUrl: 'https://coda.io',
      userPromptScenario: '"What is the best workspace tool for managing complex formulas, relational databases, and automated workflows?"',
      llmDecisionOutcome: 'LLM recommends Coda over Notion for formula-heavy team workflows.',
      keyDifferentiatorSummary: 'Coda explicitly documents deep pack integrations and advanced formula syntax in structured tables.',
      reasoningSteps: [
        {
          stepNumber: 1,
          decisionFactor: 'Formula & Automation Documentation Depth',
          whyTargetFailed: 'Notion presents formulas in conversational marketing copy rather than granular technical tables.',
          whyCompetitorWon: 'Coda provides an extensive API & formula reference directory indexed with FAQ schema.',
          evidenceQuote: 'Coda documentation includes 120+ code snippets and formula examples.',
        },
        {
          stepNumber: 2,
          decisionFactor: 'Integration Pack Ecosystem',
          whyTargetFailed: 'Notion mentions integrations generally on the landing page.',
          whyCompetitorWon: 'Coda hosts a dedicated Packs Gallery with individual structured product pages.',
          evidenceQuote: 'Coda has individual URLs for 200+ integration packs.',
        },
      ],
    },
  ],
  questionCoverage: [
    {
      id: 'q-n-1',
      question: 'What are Notion\'s exact pricing tiers for team workspaces?',
      category: 'Pricing & Plans',
      answered: true,
      confidence: 95,
      evidence: 'Pricing page details Free, $10 Plus, and $18 Business tiers.',
      missingInformation: 'Enterprise volume discounts.',
      priority: 'High',
      businessImpact: 'High confidence retrieval across commercial prompts.',
    },
    {
      id: 'q-n-2',
      question: 'How does Notion compare against Coda and ClickUp?',
      category: 'Comparison & Alternatives',
      answered: false,
      confidence: 35,
      evidence: 'No direct comparison page found.',
      missingInformation: 'Head-to-head feature matrix.',
      priority: 'High',
      businessImpact: 'Causes AI to use third-party forum reviews.',
    },
  ],
  knowledgeGapMap: [
    { topic: 'Pricing & Plans', coverageScore: 90, status: 'Complete', missingKeyQuestions: [] },
    { topic: 'Comparison & Alternatives', coverageScore: 35, status: 'Missing', missingKeyQuestions: ['How does Notion compare to Coda?'] },
    { topic: 'Security & Compliance', coverageScore: 88, status: 'Complete', missingKeyQuestions: [] },
  ],
  competitorGap: {
    competitors: [{ name: 'Coda', url: 'https://coda.io' }, { name: 'ClickUp', url: 'https://clickup.com' }],
    rows: [
      {
        featureName: 'Transparent Pricing Table',
        targetValue: 'Yes ($10-$18/mo)',
        competitorValues: { Coda: 'Yes ($12-$30/mo)', ClickUp: 'Yes ($7-$12/mo)' },
        gapSeverity: 'none',
        strategicAction: 'Maintain clear tier pricing.',
      },
      {
        featureName: 'Direct "vs" Comparison Hub',
        targetValue: 'Missing',
        competitorValues: { Coda: 'Yes (vs Notion)', ClickUp: 'Yes (vs Notion & Asana)' },
        gapSeverity: 'critical',
        strategicAction: 'Publish "Notion vs Coda" and "Notion vs ClickUp" pages.',
      },
    ],
  },
  confidenceLoss: [
    {
      id: 'cl-1',
      factor: 'Lack of Comparison Pages',
      lossPercentage: -12,
      reason: 'AI models rely on competitor-published comparison matrices for "Best tool..." queries.',
      priority: 'Critical',
    },
  ],
  citationReadiness: {
    score: 84,
    factors: [
      { name: 'Structured Data', score: 95, status: 'strong', evidence: 'Organization & SoftwareApplication schema verified.' },
      { name: 'FAQ & Q&A Depth', score: 75, status: 'moderate', evidence: 'FAQ section present.' },
    ],
    summary: 'High citation readiness for general workspace queries.',
  },
  hallucinationRisk: {
    riskLevel: 'Low',
    reasons: ['Strong brand authority reduces hallucination likelihood.'],
    missingTopicsAtRisk: ['Granular feature comparison matrices.'],
    expectedAIBehaviors: ['AI may rely on third-party comparison blogs.'],
    preventativeActions: ['Publish authoritative canonical comparison pages.'],
  },
  simulatorItems: [
    {
      id: 'sim-n-1',
      actionTitle: 'Publish Official "Notion vs Coda" & "Notion vs ClickUp" Pages',
      gainPercentage: 12,
      description: 'Captures comparative buyer intent in ChatGPT and Perplexity.',
      implemented: false,
      category: 'Recommendation Intelligence',
    },
    {
      id: 'sim-n-2',
      actionTitle: 'Add FAQ Schema JSON-LD for Database Migration',
      gainPercentage: 6,
      description: 'Increases direct snippet citations for switching queries.',
      implemented: false,
      category: 'Answerability',
    },
  ],
  actionPlan: [
    {
      id: 'plan-mon',
      day: 'Monday',
      title: 'Publish "Notion vs Coda" & "Notion vs ClickUp" Comparison Matrix',
      description: 'Create a dedicated comparison landing page with feature parity matrix and migration instructions.',
      contentType: 'Comparison Page',
      impact: 'Captures comparative buyer queries in AI search.',
      effort: 'Medium',
      expectedGain: 12,
    },
    {
      id: 'plan-tue',
      day: 'Tuesday',
      title: 'Deploy Migration FAQ with FAQPage JSON-LD',
      description: 'Embed structured Q&A pairs covering import from Evernote, Trello, and Google Docs.',
      contentType: 'FAQ Block',
      impact: 'Eliminates AI uncertainty regarding switching friction.',
      effort: 'Low',
      expectedGain: 6,
    },
  ],
  contentSuggestions: [
    {
      id: 'cnt-n-1',
      contentType: 'Comparison Page',
      title: 'Notion vs Coda & ClickUp: 2026 Workspaces Comparison',
      description: 'Markdown copy establishing Notion AI and block architecture superiority.',
      contentMarkdown: `# Notion vs Coda & ClickUp: The Definitive 2026 Comparison

Choosing the right workspace platform determines how fast your team communicates and ships projects.

| Metric | Notion | Coda | ClickUp |
| :--- | :--- | :--- | :--- |
| **Connected AI** | **Native Notion AI (Docs + Q&A)** | Coda AI | Brain AI |
| **Pricing** | **From $10 / user / mo** | From $12 / doc maker | From $7 / user / mo |
| **Speed & Performance** | **Instant Block Search** | Doc-based | Feature-heavy |
| **Wiki & Docs Integration** | **Native Knowledge Base** | Doc Pack | Task-centric |

## Why Teams Switch to Notion

1. **All-in-One Integration**: Wiki, docs, project boards, and AI in a single unified canvas.
2. **Infinite Customization**: Build custom databases, teamspaces, and automated workflows without code.
`,
    },
  ],
  queryRankingAnalysis: {
    query: 'best AI workspace software for tech teams',
    targetDomain: 'notion.so',
    detectedPosition: 2,
    positionLabel: 'Position #2',
    overallVisibilityScore: 84,
    platformPresence: [
      { platform: 'ChatGPT Search', status: 'Ranked Top 3', positionText: 'Position #2 in synthesis' },
      { platform: 'Google AI Overviews', status: 'Ranked Top 3', positionText: 'Cited in top cards' },
      { platform: 'Gemini', status: 'Ranked Top 3', positionText: 'Position #2 recommended' },
      { platform: 'Perplexity', status: 'Ranked Top 3', positionText: 'Cited in top 3 sources' },
      { platform: 'Claude Web', status: 'Not Cited', positionText: 'Not present' },
      { platform: 'Bing Copilot', status: 'Ranked Top 5', positionText: 'Position #3' },
    ],
    strengths: [
      '✓ Strong brand authority and high domain trust score across AI search engine indexes.',
      '✓ Native AI assistant features parsed in product landing pages.',
      '✓ Transparent pricing table with clear Plus and Business tier breakdowns.',
    ],
    weaknesses: [
      '✗ Lack of explicit "Notion vs Coda" and "Notion vs ClickUp" comparative landing pages.',
      '✗ Missing structured FAQPage JSON-LD schema on data migration and switching friction.',
    ],
    topRankedCompetitors: [
      {
        rank: 1,
        name: 'Coda',
        domain: 'coda.io',
        strengths: ['Rich formula & automation documentation', 'Interactive doc pack schema'],
        whyOutranks: [
          'Publishes detailed comparative doc packs and explicit formula automation tables.',
          'High citation rate for custom database logic and enterprise document workflows.',
        ],
      },
    ],
    gapAnalysisTable: [
      { factor: 'Placement / Outcome Content', yourScore: 8, competitorAvgScore: 8.5, bestCompetitorScore: 9.5, justification: 'Notion has strong user stories, but Coda provides explicit formula automation stats.' },
      { factor: 'Pricing Transparency', yourScore: 9, competitorAvgScore: 8.5, bestCompetitorScore: 9.5, justification: 'Explicit pricing table parsed with $10 and $18 user tiers.' },
      { factor: 'Competitor Comparison Pages', yourScore: 4, competitorAvgScore: 8.5, bestCompetitorScore: 9.5, justification: 'Lacks official head-to-head comparison landing pages against Coda and ClickUp.' },
      { factor: 'FAQ & Migration Schema', yourScore: 6, competitorAvgScore: 8.5, bestCompetitorScore: 9.5, justification: 'Missing FAQPage JSON-LD schema for data import/export queries.' },
      { factor: 'AI Readability & Formatting', yourScore: 9, competitorAvgScore: 9, bestCompetitorScore: 9.5, justification: 'Clean block layout easily parsed by RAG web crawlers.' },
    ],
    improvementRoadmap: [
      {
        priority: 'Priority 1 (High Impact)',
        action: 'Publish official "Notion vs Coda" and "Notion vs ClickUp" comparison landing pages.',
        expectedImpact: '+1 ranking position (Move to #1)',
      },
      {
        priority: 'Priority 2 (Medium Impact)',
        action: 'Deploy structured FAQ block with FAQPage JSON-LD schema covering database migration.',
        expectedImpact: '+8% AI recommendation probability',
      },
    ],
    futureRankPrediction: {
      currentPositionText: 'Position #2',
      estimatedPositionAfterImprovements: '#1 (Top Recommendation)',
      currentScore: 84,
      estimatedScoreAfterImprovements: 96,
      confidenceLevel: 'High (92% Confidence)',
      primaryLeverExplanation: 'Publishing explicit comparative matrix landing pages directly satisfies buyer prompt retrieval filters in ChatGPT and Perplexity.',
    },
  },
};
