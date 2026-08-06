import {
  WebsiteKnowledgeObject,
  ScoreBreakdown,
  SignalResult,
  AIConfidenceLossItem,
  CitationReadiness,
  HallucinationRisk,
} from '../src/types/geo.js';

export function calculateScoresAndSignals(knowledge: WebsiteKnowledgeObject): {
  scores: ScoreBreakdown;
  signals: SignalResult[];
  confidenceLoss: AIConfidenceLossItem[];
  citationReadiness: CitationReadiness;
  hallucinationRisk: HallucinationRisk;
} {
  const { robotsTxt, sitemap, metaDescription, title, schemaTypes, businessInfo, tablesCount, headings, imagesCount, imagesWithAltCount, internalLinksCount, paragraphsSample } = knowledge;

  // 1. Discoverability (Max 20)
  let discScore = 0;
  const discEvidence: string[] = [];

  if (robotsTxt.exists && robotsTxt.allowsAI) {
    discScore += 5;
    discEvidence.push('Robots.txt is present and explicitly permits AI crawlers (GPTBot, Perplexity, Claude, Gemini).');
  } else if (robotsTxt.exists) {
    discScore += 2;
    discEvidence.push('Robots.txt is present but contains restrictive crawler directives.');
  } else {
    discEvidence.push('Robots.txt file missing; AI crawlers cannot verify indexing permissions cleanly.');
  }

  if (sitemap.exists) {
    discScore += 4;
    discEvidence.push(`Sitemap.xml found with approximately ${sitemap.urlCount} indexed URLs.`);
  } else {
    discEvidence.push('Sitemap.xml not detected at standard root endpoint.');
  }

  if (schemaTypes.length > 0) {
    discScore += 5;
    discEvidence.push(`Structured Data (JSON-LD) detected with schema types: ${schemaTypes.join(', ')}.`);
  } else {
    discEvidence.push('No Schema.org / JSON-LD structured data detected on the primary landing page.');
  }

  if (title.length > 5) {
    discScore += 3;
    discEvidence.push(`Title tag optimized: "${title.slice(0, 60)}"`);
  }
  if (metaDescription.length > 10) {
    discScore += 3;
    discEvidence.push(`Meta description present (${metaDescription.length} chars).`);
  } else {
    discEvidence.push('Meta description tag is missing or excessively brief.');
  }

  // 2. Answerability (Max 25)
  let ansScore = 0;
  const ansEvidence: string[] = [];

  if (businessInfo.hasPricing) {
    ansScore += 7;
    ansEvidence.push('Pricing page/tier information detected on domain.');
  } else {
    ansEvidence.push('CRITICAL: No clear pricing information or tier tables found on domain.');
  }

  if (businessInfo.hasFAQ) {
    ansScore += 6;
    ansEvidence.push('FAQ section detected with structured question/answer pairs.');
  } else {
    ansEvidence.push('No dedicated FAQ module detected for core buyer questions.');
  }

  if (businessInfo.hasComparisonPages) {
    ansScore += 5;
    ansEvidence.push('Competitor comparison keywords/pages detected (e.g., vs, alternatives).');
  } else {
    ansEvidence.push('No "vs competitor" or comparison pages found to anchor LLM decision frameworks.');
  }

  if (tablesCount > 0) {
    ansScore += 4;
    ansEvidence.push(`Tabular data structure present (${tablesCount} table(s) parsed).`);
  } else {
    ansEvidence.push('Lack of HTML comparison tables; LLMs heavily favor tables for structured extraction.');
  }

  if (headings.length >= 4) {
    ansScore += 3;
    ansEvidence.push(`Rich heading hierarchy parsed (${headings.length} headings across H1-H4).`);
  }

  // 3. Trust (Max 20)
  let trustScore = 0;
  const trustEvidence: string[] = [];

  if (businessInfo.hasAbout) {
    trustScore += 4;
    trustEvidence.push('About page & company background details detected.');
  } else {
    trustEvidence.push('Missing explicit "About Us" or executive leadership credentials.');
  }

  if (businessInfo.hasContact) {
    trustScore += 4;
    trustEvidence.push(`Direct contact info available (Email: ${businessInfo.contactEmail || 'Yes'}, Phone: ${businessInfo.contactPhone || 'Listed'}).`);
  } else {
    trustEvidence.push('No direct contact email or phone number extracted.');
  }

  if (businessInfo.hasSecurity) {
    trustScore += 4;
    trustEvidence.push('Security & compliance documentation found (SOC2/GDPR/Security tags).');
  } else {
    trustEvidence.push('No security, compliance, or enterprise safety page found.');
  }

  if (businessInfo.hasTestimonials || businessInfo.hasCaseStudies) {
    trustScore += 4;
    trustEvidence.push('Social proof elements present (Case Studies / Customer Testimonials).');
  } else {
    trustEvidence.push('Missing verifiable customer case studies or named testimonials.');
  }

  if (businessInfo.hasTermsPrivacy) {
    trustScore += 4;
    trustEvidence.push('Legal policies verified (Terms of Service / Privacy Policy).');
  } else {
    trustEvidence.push('Privacy policy or terms of service link missing.');
  }

  // 4. Recommendation Intelligence (Max 25)
  let recScore = 0;
  const recEvidence: string[] = [];

  if (businessInfo.hasPricing && businessInfo.hasFAQ) {
    recScore += 7;
    recEvidence.push('High foundational recommendation capability (Pricing + FAQ combined).');
  } else {
    recEvidence.push('Low LLM recommendation confidence due to missing core buyer decision assets.');
  }

  if (businessInfo.hasComparisonPages) {
    recScore += 6;
    recEvidence.push('Direct competitive positioning matrix present for LLM retrieval.');
  } else {
    recEvidence.push('When users ask "What is the best alternative to X?", AI cannot cite your positioning.');
  }

  if (schemaTypes.includes('Organization') || schemaTypes.includes('SoftwareApplication') || schemaTypes.includes('Product')) {
    recScore += 6;
    recEvidence.push(`Entity recognition enabled via high-value Schema type(s): ${schemaTypes.join(', ')}.`);
  } else {
    recEvidence.push('Missing Organization/Product Schema, reducing LLM entity disambiguation confidence.');
  }

  if (paragraphsSample.length >= 5) {
    recScore += 6;
    recEvidence.push('Comprehensive descriptive paragraphs present for semantic embedding retrieval.');
  } else {
    recEvidence.push('Thin web content; insufficient text density for vector search synthesis.');
  }

  // 5. Action Readiness (Max 10)
  let actScore = 0;
  const actEvidence: string[] = [];

  if (internalLinksCount >= 5) {
    actScore += 4;
    actEvidence.push(`Strong internal link structure parsed (${internalLinksCount} internal links).`);
  } else {
    actScore += 1;
    actEvidence.push('Low internal linking depth; AI crawlers cannot deep-crawl subpages easily.');
  }

  const altRatio = imagesCount > 0 ? imagesWithAltCount / imagesCount : 1;
  if (altRatio >= 0.7) {
    actScore += 3;
    actEvidence.push(`High image accessibility & vision-model indexing (${Math.round(altRatio * 100)}% alt text coverage).`);
  } else {
    actEvidence.push(`Poor image alt coverage (${imagesWithAltCount}/${imagesCount} images have alt tags).`);
  }

  if (knowledge.canonicalUrl) {
    actScore += 3;
    actEvidence.push('Canonical URL explicitly defined to avoid duplicate content confusion.');
  }

  // Pillar scores
  const scores: ScoreBreakdown = {
    discoverability: {
      score: discScore,
      maxScore: 20,
      details: discScore >= 16 ? 'Excellent indexing & technical readiness' : 'Technical discoverability needs improvement',
    },
    answerability: {
      score: ansScore,
      maxScore: 25,
      details: ansScore >= 18 ? 'High buyer query coverage' : 'Key buyer questions cannot be answered by AI',
    },
    trust: {
      score: trustScore,
      maxScore: 20,
      details: trustScore >= 16 ? 'Strong E-E-A-T trust signals' : 'Missing enterprise trust signals',
    },
    recommendationIntelligence: {
      score: recScore,
      maxScore: 25,
      details: recScore >= 19 ? 'Strong competitive recommendation anchor' : 'Competitors win LLM recommendations',
    },
    actionReadiness: {
      score: actScore,
      maxScore: 10,
      details: actScore >= 7 ? 'Content is ready for immediate optimization' : 'Requires structural site fixes',
    },
    totalScore: discScore + ansScore + trustScore + recScore + actScore,
    recommendationProbability: Math.min(98, Math.max(12, Math.round((discScore + ansScore + trustScore + recScore + actScore) * 0.95))),
  };

  // Signals List
  const signals: SignalResult[] = [
    {
      id: 'sig-disc',
      name: 'AI Discoverability & Indexability',
      pillar: 'discoverability',
      score: discScore,
      maxScore: 20,
      status: discScore >= 16 ? 'excellent' : discScore >= 11 ? 'good' : discScore >= 7 ? 'warning' : 'critical',
      evidence: discEvidence,
      recommendations: [
        'Add Organization / SoftwareApplication Schema.org JSON-LD to the root header.',
        'Ensure robots.txt explicitly allows user-agents: GPTBot, PerplexityBot, Google-Extended, ClaudeBot.',
        'Submit dynamic sitemap.xml with updated page modification timestamps.',
      ],
      impact: 'Allows AI crawlers to discover, parse, and index your brand knowledge graph.',
    },
    {
      id: 'sig-ans',
      name: 'AI Answerability & Information Completeness',
      pillar: 'answerability',
      score: ansScore,
      maxScore: 25,
      status: ansScore >= 20 ? 'excellent' : ansScore >= 14 ? 'good' : ansScore >= 9 ? 'warning' : 'critical',
      evidence: ansEvidence,
      recommendations: [
        'Publish a dedicated transparent Pricing page with explicit plan feature breakdown tables.',
        'Add a structured FAQ section answering security, migration, integrations, and ROI.',
        'Create direct "X vs Y" comparison pages outlining unique key differentiators.',
      ],
      impact: 'Enables LLMs to answer direct buyer queries with high factual confidence.',
    },
    {
      id: 'sig-trust',
      name: 'AI E-E-A-T & Trust Verification',
      pillar: 'trust',
      score: trustScore,
      maxScore: 20,
      status: trustScore >= 16 ? 'excellent' : trustScore >= 12 ? 'good' : trustScore >= 8 ? 'warning' : 'critical',
      evidence: trustEvidence,
      recommendations: [
        'Add leadership bios, office locations, and verifiable business credentials.',
        'Publish a Security & Compliance page highlighting encryption, SOC2, or privacy standards.',
        'Feature customer logos with verifiable case study metrics and quotes.',
      ],
      impact: 'Prevents LLM hallucination penalties caused by low entity trust confidence.',
    },
    {
      id: 'sig-rec',
      name: 'AI Recommendation Reasoning Engine',
      pillar: 'recommendation',
      score: recScore,
      maxScore: 25,
      status: recScore >= 19 ? 'excellent' : recScore >= 13 ? 'good' : recScore >= 8 ? 'warning' : 'critical',
      evidence: recEvidence,
      recommendations: [
        'Define explicit "Best For..." statements targeting specific buyer personas.',
        'Provide quantitative performance metrics (e.g., "3x faster migration, 40% cost savings").',
        'Integrate structured comparison matrices directly into main landing pages.',
      ],
      impact: 'Directly influences whether ChatGPT, Gemini, or Perplexity recommends your product over competitors.',
    },
  ];

  // Confidence Loss Meter
  const confidenceLoss: AIConfidenceLossItem[] = [];
  const category = businessInfo.category;

  if (!businessInfo.hasPricing) {
    let factor = 'Missing Transparent Pricing & Fee Schedule';
    let reason = 'When users ask AI "How much does [Brand] cost?", LLMs lower recommendation confidence due to unverified rates.';
    if (category === 'Higher Education & Universities') {
      factor = 'Missing Tuition, Fee Schedule & Financial Aid Breakdown';
      reason = 'When prospective students ask AI "What is the tuition at [University]?", LLMs flag missing official cost tables.';
    } else if (category === 'Food, Bakeries & Dining') {
      factor = 'Missing Custom Cake & Menu Pricing Guide';
      reason = 'When customers ask AI "How much are custom cakes at [Bakery]?", LLMs state that prices are unlisted.';
    }

    confidenceLoss.push({
      id: 'loss-1',
      factor,
      lossPercentage: -18,
      reason,
      priority: 'Critical',
    });
  }

  if (!businessInfo.hasComparisonPages) {
    let factor = 'No Comparison or Alternatives Content';
    let reason = 'AI assistants cannot evaluate relative strengths against competitors during "Best choices for..." queries.';
    if (category === 'Higher Education & Universities') {
      factor = 'Missing University & Program Comparison Pages';
      reason = 'AI engines cannot contrast academic programs, placement rates, or campus amenities against peer institutions.';
    } else if (category === 'Food, Bakeries & Dining') {
      factor = 'Missing Flavor, Menu & Custom Order Comparison Details';
      reason = 'AI search cannot compare specialty cake offerings or catering packages against local competitors.';
    }

    confidenceLoss.push({
      id: 'loss-2',
      factor,
      lossPercentage: -14,
      reason,
      priority: 'Critical',
    });
  }

  if (!businessInfo.hasSecurity) {
    if (category === 'B2B Software & SaaS' || category === 'FinTech & Financial Services') {
      confidenceLoss.push({
        id: 'loss-3',
        factor: 'Missing Enterprise Security & Compliance Documentation',
        lossPercentage: -12,
        reason: 'LLMs default to safe, compliant competitors for B2B queries when security credentials (SOC2/GDPR) are absent.',
        priority: 'High',
      });
    } else if (category === 'Higher Education & Universities') {
      confidenceLoss.push({
        id: 'loss-3',
        factor: 'Missing Accreditation & Verified Placement Rates',
        lossPercentage: -12,
        reason: 'AI assistants require explicit regional accreditation details and graduate employment stats to verify credibility.',
        priority: 'High',
      });
    } else if (category === 'Food, Bakeries & Dining') {
      confidenceLoss.push({
        id: 'loss-3',
        factor: 'Missing Allergen Disclosures & Food Safety Credentials',
        lossPercentage: -12,
        reason: 'AI assistants urge caution when users query dietary safety (e.g. gluten-free, nut-free) without explicit claims.',
        priority: 'High',
      });
    }
  }

  if (!businessInfo.hasFAQ) {
    confidenceLoss.push({
      id: 'loss-4',
      factor: 'Lack of Structured FAQ Knowledge',
      lossPercentage: -9,
      reason: 'Reduces RAG (Retrieval-Augmented Generation) precision for common user objections and decision queries.',
      priority: 'High',
    });
  }

  if (schemaTypes.length === 0) {
    confidenceLoss.push({
      id: 'loss-5',
      factor: 'Missing Schema.org Entity Markup',
      lossPercentage: -7,
      reason: 'LLM knowledge graphs fail to disambiguate brand identity from generic web text.',
      priority: 'Medium',
    });
  }

  // Citation Readiness
  const citationFactors = [
    {
      name: 'Structured Data & Definitions',
      score: schemaTypes.length > 0 ? 85 : 25,
      status: schemaTypes.length > 0 ? ('strong' as const) : ('missing' as const),
      evidence: schemaTypes.length > 0 ? `Schema types verified: ${schemaTypes.join(', ')}` : 'No schema types found.',
    },
    {
      name: 'Tabular Data & Specs',
      score: tablesCount > 0 ? 90 : 30,
      status: tablesCount > 0 ? ('strong' as const) : ('weak' as const),
      evidence: tablesCount > 0 ? `${tablesCount} HTML data table(s) parsed.` : 'No HTML data tables available for tabular extraction.',
    },
    {
      name: 'FAQ & Direct Answers',
      score: businessInfo.hasFAQ ? 88 : 20,
      status: businessInfo.hasFAQ ? ('strong' as const) : ('missing' as const),
      evidence: businessInfo.hasFAQ ? 'FAQ section detected.' : 'FAQ missing; AI cannot cite succinct answers.',
    },
    {
      name: 'Source & Evidence Density',
      score: paragraphsSample.length >= 6 ? 80 : 40,
      status: paragraphsSample.length >= 6 ? ('moderate' as const) : ('weak' as const),
      evidence: `Extracted ${paragraphsSample.length} text blocks for RAG chunking.`,
    },
  ];

  const citationReadinessScore = Math.round(
    citationFactors.reduce((sum, f) => sum + f.score, 0) / citationFactors.length
  );

  const citationReadiness: CitationReadiness = {
    score: citationReadinessScore,
    factors: citationFactors,
    summary:
      citationReadinessScore >= 75
        ? 'High citation readiness; AI models can confidently snippet and cite content in search results.'
        : 'Moderate to low citation readiness; AI models struggle to extract concise, authoritative facts.',
  };

  // Hallucination Risk
  let riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical' = 'Low';
  const hallucinationReasons: string[] = [];
  const missingTopicsAtRisk: string[] = [];
  const expectedAIBehaviors: string[] = [];

  if (!businessInfo.hasPricing) {
    if (category === 'Higher Education & Universities') {
      missingTopicsAtRisk.push('Tuition Fees, Housing Costs & Financial Aid');
      hallucinationReasons.push('AI models approximate annual tuition and fees based on third-party forums or historical averages.');
      expectedAIBehaviors.push('ChatGPT responds: "Official tuition rates are not listed on the website, but estimates range from $15,000-$30,000..."');
    } else if (category === 'Food, Bakeries & Dining') {
      missingTopicsAtRisk.push('Custom Cake Pricing, Per-Slice Rates & Deposits');
      hallucinationReasons.push('AI models provide speculative price ranges for custom orders and wedding cakes.');
      expectedAIBehaviors.push('Gemini responds: "Pricing for custom cakes at this bakery is not published; contact directly for quotes..."');
    } else {
      missingTopicsAtRisk.push('Exact Pricing & Rates');
      hallucinationReasons.push('AI models generate approximate or outdated pricing estimates based on third-party forums.');
      expectedAIBehaviors.push('ChatGPT responds: "Pricing is not publicly listed on the official website..."');
    }
  }

  if (!businessInfo.hasSecurity) {
    if (category === 'Higher Education & Universities') {
      missingTopicsAtRisk.push('Accreditation Boards & Graduate Placement Rates');
      hallucinationReasons.push('AI cannot confirm institutional accreditation status or career outcome guarantees.');
      expectedAIBehaviors.push('Perplexity responds: "Official placement rate statistics were not verified on the university website..."');
    } else if (category === 'Food, Bakeries & Dining') {
      missingTopicsAtRisk.push('Gluten-Free / Vegan Allergen Safeguards');
      hallucinationReasons.push('AI cannot guarantee allergen safety for buyers with severe dietary restrictions.');
      expectedAIBehaviors.push('Claude responds: "It is unconfirmed whether cross-contamination safeguards exist for gluten-free cakes..."');
    } else if (category === 'B2B Software & SaaS') {
      missingTopicsAtRisk.push('Data Encryption, Compliance (SOC2/GDPR)');
      hallucinationReasons.push('AI assumes lack of compliance or urges caution when asked by enterprise buyers.');
      expectedAIBehaviors.push('Gemini responds: "It is unclear if [Brand] meets enterprise SOC2 or HIPAA compliance standards..."');
    }
  }

  if (missingTopicsAtRisk.length >= 3) riskLevel = 'Critical';
  else if (missingTopicsAtRisk.length === 2) riskLevel = 'High';
  else if (missingTopicsAtRisk.length === 1) riskLevel = 'Moderate';

  const hallucinationRisk: HallucinationRisk = {
    riskLevel,
    reasons: hallucinationReasons,
    missingTopicsAtRisk,
    expectedAIBehaviors,
    preventativeActions: [
      'Publish canonical facts on pricing, security, and features in plain text tables.',
      'Add schema markup with explicit property definitions.',
      'Create an authoritative FAQ page to override third-party hallucinated summaries.',
    ],
  };

  return {
    scores,
    signals,
    confidenceLoss,
    citationReadiness,
    hallucinationRisk,
  };
}
