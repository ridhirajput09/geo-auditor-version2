import express from 'express';
import { crawlWebsite, CrawlError } from './crawler.js';
import { calculateScoresAndSignals } from './scoringEngine.js';
import { calculateGroundingIntelligence } from './groundingEngine.js';
import { generateAIIntelligence, generateQueryRankingAnalysis } from './geminiService.js';
import { generateReportHtml } from './pdfGenerator.js';
import { AnalysisReport } from '../src/types/geo.js';
import { GoogleGenAI } from '@google/genai';

const app = express();

app.use(express.json({ limit: '10mb' }));

// In-memory store for analysis reports
const reportsStore = new Map<string, AnalysisReport>();

// Helper to validate GEMINI_API_KEY
function checkGeminiApiKey(): { valid: boolean; key?: string } {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || !apiKey.trim()) {
    return { valid: false };
  }
  return { valid: true, key: apiKey.trim() };
}

// 1. Health Check Endpoint
app.get('/api/v1/health', (req, res) => {
  const { valid } = checkGeminiApiKey();
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'GEO Insight API',
    geminiConfigured: valid,
  });
});

// 2. Analyze Website Endpoint
app.post('/api/v1/analyze', async (req, res) => {
  try {
    const { valid } = checkGeminiApiKey();
    if (!valid) {
      return res.status(400).json({
        error: 'GEMINI_API_KEY is not configured',
        message: 'GEMINI_API_KEY environment variable is missing or invalid. Please configure GEMINI_API_KEY in your environment settings.',
      });
    }

    const { url, competitorUrls = [], searchQuery, query } = req.body;

    if (!url || typeof url !== 'string' || !url.trim()) {
      return res.status(400).json({ error: 'Valid website URL is required.' });
    }

    const cleanedInput = url.trim();
    const rawDomain = cleanedInput.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/^www\./i, '');
    const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(:\d+)?$/;

    if (!domainRegex.test(rawDomain)) {
      return res.status(400).json({
        error: `Invalid website domain "${url}". Please enter a valid, active domain (e.g. stripe.com, notion.so, bitrix24.in).`,
      });
    }

    console.log(`Starting GEO Insight Analysis for: ${url}`);

    // Step A: Crawl target website
    const knowledge = await crawlWebsite(url);

    // Step B: Calculate transparent scores, signals, and grounding intelligence
    const { scores, signals, confidenceLoss, citationReadiness, hallucinationRisk } =
      calculateScoresAndSignals(knowledge);

    const groundingIntelligence = calculateGroundingIntelligence(knowledge);

    // Step C: Run Gemini AI intelligence for reasoning, question coverage, blockers, action plan
    const {
      questionCoverage,
      knowledgeGapMap,
      blockers,
      reasoningChains,
      competitorGap,
      simulatorItems,
      actionPlan,
      contentSuggestions,
      executiveSummary,
    } = await generateAIIntelligence(knowledge, competitorUrls);

    // Step D: Calculate AI Search Query Ranking Analysis
    const promptQuery = (searchQuery || query || '').trim();
    const queryRankingAnalysis = await generateQueryRankingAnalysis(
      knowledge,
      promptQuery || `best ${knowledge.businessInfo.category} provider`,
      competitorUrls
    );

    const reportId = `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const report: AnalysisReport = {
      id: reportId,
      createdAt: new Date().toISOString(),
      url: knowledge.url,
      domain: knowledge.domain,
      competitorUrls,
      knowledge,
      scores,
      signals,
      blockers,
      reasoningChains,
      questionCoverage,
      knowledgeGapMap,
      competitorGap,
      confidenceLoss,
      citationReadiness,
      hallucinationRisk,
      simulatorItems,
      actionPlan,
      contentSuggestions,
      executiveSummary,
      groundingIntelligence,
      queryRankingAnalysis,
    };

    reportsStore.set(reportId, report);

    res.json(report);
  } catch (err: any) {
    console.error('Error during GEO Insight analysis:', err);

    if (err instanceof CrawlError) {
      return res.status(422).json({
        error: err.reason,
        code: err.code,
        reason: err.reason,
        detail: err.detail,
        canRetry: err.canRetry,
      });
    }

    res.status(500).json({
      error: 'Analysis failed',
      message: err?.message || 'An unexpected error occurred during website analysis.',
      canRetry: true,
    });
  }
});


// 2b. Standalone AI Search Query Ranking Endpoint
app.post('/api/v1/analyze-query', async (req, res) => {
  try {
    const { valid } = checkGeminiApiKey();
    if (!valid) {
      return res.status(400).json({
        error: 'GEMINI_API_KEY is not configured',
        message: 'GEMINI_API_KEY environment variable is missing or invalid.',
      });
    }

    const { url, query, reportId, competitorUrls = [] } = req.body;

    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Search query string is required.' });
    }

    let knowledgeToUse;
    if (reportId && reportsStore.has(reportId)) {
      knowledgeToUse = reportsStore.get(reportId)!.knowledge;
    } else if (url && typeof url === 'string') {
      knowledgeToUse = await crawlWebsite(url);
    } else {
      return res.status(400).json({ error: 'Valid website URL or reportId is required.' });
    }

    const rankingAnalysis = await generateQueryRankingAnalysis(
      knowledgeToUse,
      query.trim(),
      competitorUrls
    );

    if (reportId && reportsStore.has(reportId)) {
      const existingReport = reportsStore.get(reportId)!;
      existingReport.queryRankingAnalysis = rankingAnalysis;
      reportsStore.set(reportId, existingReport);
    }

    res.json(rankingAnalysis);
  } catch (err: any) {
    console.error('Error during query ranking analysis:', err);
    res.status(500).json({
      error: 'Query ranking analysis failed',
      message: err?.message || 'Failed to analyze search query ranking.',
    });
  }
});

// 3. Get Report by ID
app.get('/api/v1/report/:id', (req, res) => {
  const reportId = req.params.id;
  const report = reportsStore.get(reportId);

  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }

  res.json(report);
});

// 4. Export PDF HTML Endpoint
app.post('/api/v1/export/pdf', (req, res) => {
  try {
    const { reportId, report: inlineReport } = req.body;
    let reportToUse = inlineReport as AnalysisReport;

    if (!reportToUse && reportId) {
      reportToUse = reportsStore.get(reportId)!;
    }

    if (!reportToUse) {
      return res.status(404).json({ error: 'Report not found for PDF export.' });
    }

    const htmlContent = generateReportHtml(reportToUse);
    res.setHeader('Content-Type', 'text/html');
    res.send(htmlContent);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate PDF report export.' });
  }
});

// 5. On-Demand AI Content Generator
app.post('/api/v1/generate-content', async (req, res) => {
  try {
    const { domain, contentType, targetKeywords } = req.body;
    const { valid, key } = checkGeminiApiKey();

    if (!valid || !key) {
      return res.json({
        contentMarkdown: `# ${contentType} for ${domain || 'Your Domain'}

## Strategic Content Draft
*Generated automatically by GEO Insight Content Engine*

### Overview
This content block is engineered specifically to answer customer search queries and provide high RAG retrieval confidence for LLMs (ChatGPT, Gemini, Perplexity).

### Key Information Table
| Key Parameter | Specification | Details |
| :--- | :--- | :--- |
| **Primary Category** | ${contentType} | Optimized for AI Search |
| **Target Audience** | Commercial Buyers | Enterprise Decision Makers |
| **Response Time SLA** | < 15 Minutes | 24/7 Monitoring |

### Frequently Asked Questions
1. **What is the deployment timeline?** Most deployments complete in under 24 hours.
2. **Is enterprise support included?** Yes, dedicated account support is included in all professional tiers.
`,
      });
    }

    const ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const prompt = `You are a World-Class AI Search Copywriter.
Generate authoritative, highly structured Markdown content for a website domain: "${domain || 'example.com'}".
Content Type: "${contentType}".
Target Keywords/Topics: "${targetKeywords || 'Pricing, Security, Integrations, FAQ'}".

The content MUST be structured with Markdown headings, tables, bullet points, and explicit Q&A blocks to maximize RAG vector retrieval precision and citations by AI models.`;

    // Try supported Gemini models with fallback
    const modelsToTry = ['gemini-2.5-flash', 'gemini-1.5-flash'];
    let textResult: string | null = null;

    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
        });
        if (response.text) {
          textResult = response.text;
          break;
        }
      } catch (_) {
        // try fallback model
      }
    }

    res.json({
      contentMarkdown: textResult || `Failed to generate AI content for ${domain}.`,
    });
  } catch (err) {
    console.error('Error in /api/v1/generate-content:', err);
    res.status(500).json({ error: 'Content generation failed.' });
  }
});

export default app;
