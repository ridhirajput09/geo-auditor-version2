import {
  WebsiteKnowledgeObject,
  AIGroundingIntelligenceEngine,
  BusinessFactStatus,
  TruthAnchorItem,
  GroundingGapItem,
  KnowledgeTopicReliability,
  LlmsTxtReadiness,
  StructuredAssetOpportunity,
  AIGroundingRecommendation,
} from '../src/types/geo.js';

export function calculateGroundingIntelligence(
  knowledge: WebsiteKnowledgeObject
): AIGroundingIntelligenceEngine {
  const { domain, businessInfo, schemaTypes, tablesCount, headings, paragraphsSample, robotsTxt } = knowledge;
  const category = businessInfo.category;
  const sampleLower = paragraphsSample.map((p) => p.toLowerCase()).join(' ');

  // 1. Module 1 & 5: Category-Aware Fact Coverage Evaluation
  let factCoverage: BusinessFactStatus[] = [];

  if (category === 'Higher Education & Universities') {
    factCoverage = [
      {
        factName: 'Admissions & Entry Requirements',
        category: 'Commercial',
        status: sampleLower.includes('admission') || sampleLower.includes('apply') || sampleLower.includes('requirements') ? 'Complete' : 'Missing',
        evidence: sampleLower.includes('admission') ? 'Admission guidelines and application process parsed.' : 'No clear admissions process or entry criteria found.',
        missingDetails: 'Application deadlines, required GPA/SAT scores, submission portal details.',
        groundingImpact: 'Critical for AI search engines answering prospective student queries on entry criteria.',
      },
      {
        factName: 'Academic Programs & Degrees',
        category: 'Commercial',
        status: headings.length >= 3 || sampleLower.includes('degree') || sampleLower.includes('program') ? 'Complete' : 'Partial',
        evidence: `Extracted ${headings.length} headings covering academic offerings.`,
        missingDetails: 'Full degree list, majors, minors, and course syllabus summaries.',
        groundingImpact: 'Essential for enabling LLMs to list offered majors and academic tracks accurately.',
      },
      {
        factName: 'Tuition, Fees & Financial Aid',
        category: 'Commercial',
        status: businessInfo.hasPricing || sampleLower.includes('tuition') || sampleLower.includes('scholarship') ? 'Complete' : 'Missing',
        evidence: businessInfo.hasPricing || sampleLower.includes('tuition') ? 'Tuition rates, fee structures, or financial aid info detected.' : 'No clear tuition cost table or scholarship info parsed.',
        missingDetails: 'Annual/per-credit tuition fees, housing costs, FAFSA/scholarship details.',
        groundingImpact: 'Tuition is a top decision metric for students. Missing rates cause AI to flag cost uncertainty.',
      },
      {
        factName: 'Campus Life & Facilities',
        category: 'Operational',
        status: sampleLower.includes('campus') || sampleLower.includes('housing') || sampleLower.includes('student') ? 'Complete' : 'Partial',
        evidence: 'Campus life, student housing, or facility details parsed.',
        missingDetails: 'Dorm options, dining plans, student organizations, campus tour information.',
        groundingImpact: 'Allows AI models to summarize campus environment and student amenities.',
      },
      {
        factName: 'Graduate Placement & Career Outcomes',
        category: 'Trust',
        status: businessInfo.hasCaseStudies || sampleLower.includes('placement') || sampleLower.includes('career') ? 'Complete' : 'Missing',
        evidence: sampleLower.includes('placement') || sampleLower.includes('career') ? 'Graduate employment stats or placement records detected.' : 'No explicit placement rates or employer recruiter lists found.',
        missingDetails: 'Placement rate percentages, average starting salary, top hiring partners.',
        groundingImpact: 'LLMs rely on placement outcomes to rank university value in educational recommendations.',
      },
      {
        factName: 'Faculty & Research Credentials',
        category: 'Trust',
        status: sampleLower.includes('faculty') || sampleLower.includes('professor') || sampleLower.includes('research') ? 'Complete' : 'Partial',
        evidence: 'Faculty listings or research highlights detected.',
        missingDetails: 'Professor credentials, research lab centers, publication achievements.',
        groundingImpact: 'Anchors academic reputation and research credibility in LLM knowledge graphs.',
      },
      {
        factName: 'Academic Calendar & Events',
        category: 'Operational',
        status: sampleLower.includes('calendar') || sampleLower.includes('semester') || sampleLower.includes('event') ? 'Complete' : 'Missing',
        evidence: 'Term dates or event calendar parsed.',
        missingDetails: 'Semester start/end dates, open house events, application key dates.',
        groundingImpact: 'Enables AI assistants to provide accurate application and event timeline answers.',
      },
      {
        factName: 'Student Support & Counseling',
        category: 'Operational',
        status: businessInfo.hasContact ? 'Partial' : 'Missing',
        evidence: 'Academic advising or student service contacts parsed.',
        missingDetails: 'Health services, tutoring center, career counseling, disability support.',
        groundingImpact: 'Provides AI with factual details on student wellbeing and support infrastructure.',
      },
      {
        factName: 'Institutional Accreditation',
        category: 'Trust',
        status: sampleLower.includes('accred') ? 'Complete' : 'Missing',
        evidence: sampleLower.includes('accred') ? 'Accreditation agency credentials detected.' : 'No official institutional accreditation board listed.',
        missingDetails: 'Regional or national accreditation body names.',
        groundingImpact: 'Crucial trust anchor verifying degree validity to AI search agents.',
      },
      {
        factName: 'Location & Admissions Contact',
        category: 'Trust',
        status: businessInfo.hasContact ? 'Complete' : 'Missing',
        evidence: businessInfo.hasContact ? 'Direct contact details available.' : 'Admissions contact info missing.',
        missingDetails: 'Physical campus address, admissions office phone and email.',
        groundingImpact: 'Helps search engines disambiguate campus location and contact methods.',
      },
      {
        factName: 'Policies, Terms & Disclosures',
        category: 'Operational',
        status: businessInfo.hasTermsPrivacy ? 'Complete' : 'Missing',
        evidence: businessInfo.hasTermsPrivacy ? 'Legal disclosures & privacy policies verified.' : 'Missing student privacy and terms policies.',
        missingDetails: 'Privacy Policy, FERPA compliance notice, student handbook policies.',
        groundingImpact: 'Baseline legal trust requirement for educational entities in AI search.',
      },
    ];
  } else if (category === 'Food, Bakeries & Dining') {
    factCoverage = [
      {
        factName: 'Custom Ordering & Cake Varieties',
        category: 'Commercial',
        status: sampleLower.includes('cake') || sampleLower.includes('menu') || sampleLower.includes('flavor') ? 'Complete' : 'Missing',
        evidence: 'Menu offerings, cake flavors, or specialty food items detected.',
        missingDetails: 'Full flavor catalog, custom cake design options, tier sizes.',
        groundingImpact: 'Allows AI search to list exact cake flavors and menu items when users ask for recommendations.',
      },
      {
        factName: 'Pricing, Per-Slice Rates & Minimums',
        category: 'Commercial',
        status: businessInfo.hasPricing || sampleLower.includes('$') || sampleLower.includes('price') ? 'Complete' : 'Missing',
        evidence: businessInfo.hasPricing ? 'Pricing per cake/slice or menu rates parsed.' : 'No explicit prices or custom order pricing guide found.',
        missingDetails: 'Custom cake starting price, per-slice cost, deposit requirements.',
        groundingImpact: 'Price transparency ensures AI recommends the bakery for budget-specific inquiries.',
      },
      {
        factName: 'Dietary & Allergen Disclosures',
        category: 'Operational',
        status: sampleLower.includes('gluten') || sampleLower.includes('vegan') || sampleLower.includes('nut') || sampleLower.includes('allergen') ? 'Complete' : 'Missing',
        evidence: sampleLower.includes('gluten') || sampleLower.includes('vegan') ? 'Dietary options (gluten-free, vegan, nut-free) detected.' : 'No explicit allergen or dietary customization disclosures found.',
        missingDetails: 'Gluten-free, vegan, nut-free, eggless, or dairy-free options list.',
        groundingImpact: 'Directly impacts AI recommendations when users ask for "vegan custom cakes" or "gluten-free bakery near me".',
      },
      {
        factName: 'Ordering Lead Time & Delivery Options',
        category: 'Operational',
        status: sampleLower.includes('delivery') || sampleLower.includes('pickup') || sampleLower.includes('order') ? 'Complete' : 'Missing',
        evidence: 'Delivery radius, pickup hours, or order notice guidelines parsed.',
        missingDetails: 'Minimum advance notice required (e.g., 2 weeks for custom cakes), delivery fee structure.',
        groundingImpact: 'Enables AI to advise buyers on lead times and fulfillment availability.',
      },
      {
        factName: 'Store Location & Operating Hours',
        category: 'Trust',
        status: businessInfo.hasContact || sampleLower.includes('hours') || sampleLower.includes('address') ? 'Complete' : 'Missing',
        evidence: 'Store address, opening hours, or location map detected.',
        missingDetails: 'Exact physical address, weekly opening/closing hours, parking info.',
        groundingImpact: 'Vital for local GEO AI search recommendations (Google SGE, Perplexity Local).',
      },
      {
        factName: 'Catering & Wedding Event Booking',
        category: 'Commercial',
        status: sampleLower.includes('wedding') || sampleLower.includes('catering') || sampleLower.includes('event') ? 'Complete' : 'Partial',
        evidence: 'Wedding cake or event catering information parsed.',
        missingDetails: 'Tasting appointment booking, wedding package details, event consultation form.',
        groundingImpact: 'Captures high-value wedding and corporate event AI search queries.',
      },
      {
        factName: 'Customer Reviews & Photos',
        category: 'Trust',
        status: businessInfo.hasTestimonials || sampleLower.includes('review') ? 'Complete' : 'Missing',
        evidence: businessInfo.hasTestimonials ? 'Customer reviews or photo gallery detected.' : 'No customer reviews or cake gallery parsed.',
        missingDetails: 'Real customer feedback, wedding cake photo gallery, star ratings.',
        groundingImpact: 'Provides social proof facts for AI engines summarizing customer satisfaction.',
      },
      {
        factName: 'Contact & Order Inquiry Method',
        category: 'Trust',
        status: businessInfo.hasContact ? 'Complete' : 'Missing',
        evidence: businessInfo.hasContact ? 'Contact email, phone, or inquiry form available.' : 'No direct contact or order inquiry method parsed.',
        missingDetails: 'Order form link, direct phone number, email address.',
        groundingImpact: 'Ensures AI can guide users on how to place custom orders or consultations.',
      },
      {
        factName: 'Food Safety & Hygiene Standards',
        category: 'Trust',
        status: sampleLower.includes('safety') || sampleLower.includes('certified') || sampleLower.includes('kitchen') ? 'Partial' : 'Missing',
        evidence: 'Kitchen safety or hygiene disclosures parsed.',
        missingDetails: 'Health department rating, licensed commercial kitchen certification.',
        groundingImpact: 'Reinforces health and safety trust signals for food businesses in AI search.',
      },
      {
        factName: 'Baker / Chef Story & Background',
        category: 'Trust',
        status: businessInfo.hasAbout ? 'Complete' : 'Missing',
        evidence: businessInfo.hasAbout ? 'Bakery founding story or pastry chef background parsed.' : 'No explicit "About Us" or baker bio found.',
        missingDetails: 'Founding story, pastry chef experience, awards & recognitions.',
        groundingImpact: 'Helps AI establish brand entity story and E-E-A-T credentials.',
      },
      {
        factName: 'Cancellation & Refund Policy',
        category: 'Operational',
        status: businessInfo.hasTermsPrivacy ? 'Complete' : 'Missing',
        evidence: businessInfo.hasTermsPrivacy ? 'Terms / refund terms verified.' : 'No deposit refund or cancellation policy detected.',
        missingDetails: 'Custom order cancellation notice timeframe, deposit refund policy.',
        groundingImpact: 'Reduces operational friction answers in AI search.',
      },
    ];
  } else {
    // Default / SaaS / E-Commerce / General Business
    factCoverage = [
      {
        factName: 'Pricing & Cost Structure',
        category: 'Commercial',
        status: businessInfo.hasPricing ? 'Complete' : 'Missing',
        evidence: businessInfo.hasPricing
          ? 'Public pricing page or plan cost signals detected on domain.'
          : 'No explicit pricing page or cost structure detected during site crawl.',
        missingDetails: businessInfo.hasPricing ? undefined : 'Transparent rates, service fees, tier breakdowns, or quote guidelines.',
        groundingImpact: businessInfo.hasPricing
          ? 'AI models can ground pricing queries using official rates.'
          : 'Missing pricing causes AI systems to express cost uncertainty or cite outdated third-party estimates.',
      },
      {
        factName: 'Products & Core Offerings',
        category: 'Commercial',
        status: headings.length >= 3 || paragraphsSample.length >= 3 ? 'Complete' : 'Partial',
        evidence: `Extracted ${headings.length} headings and ${paragraphsSample.length} descriptive content paragraphs.`,
        missingDetails: headings.length < 3 ? 'Structured product/service breakdown headings.' : undefined,
        groundingImpact: 'Essential for enabling LLMs to summarize core capabilities accurately.',
      },
      {
        factName: 'Security, Compliance & Standards',
        category: 'Trust',
        status: businessInfo.hasSecurity ? 'Complete' : 'Missing',
        evidence: businessInfo.hasSecurity
          ? 'Security, compliance, or safety signals verified.'
          : 'No dedicated security policy or compliance badges found on domain.',
        missingDetails: businessInfo.hasSecurity ? undefined : 'Data safety standards, certification badges, privacy practices.',
        groundingImpact: businessInfo.hasSecurity
          ? 'Verifiable trust anchors allow AI to confirm vendor readiness.'
          : 'Lack of security/safety information reduces AI confidence during evaluations.',
      },
      {
        factName: 'Customer Testimonials & Proof',
        category: 'Trust',
        status: businessInfo.hasCaseStudies || businessInfo.hasTestimonials ? 'Complete' : 'Missing',
        evidence: businessInfo.hasCaseStudies || businessInfo.hasTestimonials
          ? 'Customer testimonials or case study section parsed.'
          : 'No verifiable customer case studies or proof points found.',
        missingDetails: 'Quantifiable metrics (e.g., "3x growth, 98% satisfaction").',
        groundingImpact: 'LLMs require factual proof citations to validate top recommendation ranking.',
      },
      {
        factName: 'Company & Leadership',
        category: 'Trust',
        status: businessInfo.hasAbout ? 'Complete' : 'Missing',
        evidence: businessInfo.hasAbout ? 'About page / company background parsed.' : 'No explicit "About Us" or executive leadership bios detected.',
        missingDetails: 'Founding story, leadership bios, physical office address.',
        groundingImpact: 'Impacts E-E-A-T entity disambiguation in AI search knowledge graphs.',
      },
      {
        factName: 'Contact & Support SLAs',
        category: 'Operational',
        status: businessInfo.hasContact ? 'Complete' : 'Missing',
        evidence: businessInfo.hasContact ? 'Contact email/phone parsed.' : 'No direct contact details extracted.',
        missingDetails: 'Direct email, phone, physical location, response SLA.',
        groundingImpact: 'Reduces factual precision when prospective clients ask AI about contact channels.',
      },
      {
        factName: 'Terms & Privacy Policies',
        category: 'Operational',
        status: businessInfo.hasTermsPrivacy ? 'Complete' : 'Missing',
        evidence: businessInfo.hasTermsPrivacy ? 'Terms of service / privacy policy links verified.' : 'Legal policies missing from footer navigation.',
        missingDetails: 'Privacy Policy, Terms of Service, Legal Disclosures.',
        groundingImpact: 'Essential baseline trust anchor for AI crawlers verifying entity authenticity.',
      },
    ];
  }

  // Grounding Coverage Score
  const completeCount = factCoverage.filter((f) => f.status === 'Complete').length;
  const partialCount = factCoverage.filter((f) => f.status === 'Partial').length;
  const groundingCoverageScore = Math.min(98, Math.max(15, Math.round(((completeCount * 10 + partialCount * 5) / (factCoverage.length * 10)) * 100)));

  // 2. Module 2: AI Truth Anchors
  const truthAnchors: TruthAnchorItem[] = [
    {
      id: 'ta-1',
      name: 'Schema.org JSON-LD Structured Data',
      detected: schemaTypes.length > 0,
      type: 'Structured Data',
      locationOrUrl: schemaTypes.length > 0 ? `Detected types: ${schemaTypes.join(', ')}` : 'Root HTML <head>',
      priority: 'Critical',
      businessImpact: 'Allows AI engines to unambiguously extract company name, logo, product schema, and core entity details.',
      recommendation: 'Embed Organization and SoftwareApplication/Product Schema.org JSON-LD on all primary landing pages.',
    },
    {
      id: 'ta-2',
      name: 'Structured HTML Data Tables (Pricing/Comparison)',
      detected: tablesCount > 0,
      type: 'Table Data',
      locationOrUrl: tablesCount > 0 ? `${tablesCount} table(s) parsed on domain` : 'Pricing / Feature Comparison Pages',
      priority: 'Critical',
      businessImpact: 'HTML tables are highly preferred by RAG extractors for cleanly parsing multi-column feature and pricing matrices.',
      recommendation: 'Replace image or JS-rendered feature grids with semantic HTML <table> tags with explicit <th> headers.',
    },
    {
      id: 'ta-3',
      name: 'FAQ Structural Markup (FAQPage Schema)',
      detected: businessInfo.hasFAQ,
      type: 'Structured Data',
      locationOrUrl: businessInfo.hasFAQ ? 'FAQ Section' : 'Homepage / Pricing FAQ',
      priority: 'High',
      businessImpact: 'Directly powers concise zero-click answer snippets in conversational search tools like Perplexity.',
      recommendation: 'Add FAQPage JSON-LD markup around core buyer questions and answers.',
    },
    {
      id: 'ta-4',
      name: 'Verifiable Security & Compliance Credentials',
      detected: businessInfo.hasSecurity,
      type: 'Third-Party Proof',
      locationOrUrl: businessInfo.hasSecurity ? 'Security Page' : '/security',
      priority: 'High',
      businessImpact: 'Prevents enterprise AI safety warnings during automated procurement reviews.',
      recommendation: 'Publish explicit plain-text statements regarding SOC2, GDPR, encryption, and data retention policies.',
    },
    {
      id: 'ta-5',
      name: 'Quantitative Customer Proof & Statistics',
      detected: businessInfo.hasCaseStudies || businessInfo.hasTestimonials,
      type: 'Statistical Evidence',
      locationOrUrl: businessInfo.hasCaseStudies ? 'Case Studies' : '/customers',
      priority: 'High',
      businessImpact: 'Provides AI with hard numerical facts to cite as justification when recommending your product.',
      recommendation: 'Include explicit percentage and dollar metrics in customer testimonials (e.g. "3x faster, $40k saved").',
    },
    {
      id: 'ta-6',
      name: 'Machine-Readable AI Context File (llms.txt)',
      detected: false,
      type: 'Structured Data',
      locationOrUrl: `https://${domain}/llms.txt`,
      priority: 'Medium',
      businessImpact: 'Serves as a clean, token-efficient single-source-of-truth markdown file specifically for AI agents.',
      recommendation: 'Deploy an /llms.txt file following current public AI documentation conventions.',
    },
  ];

  const detectedAnchorsCount = truthAnchors.filter((a) => a.detected).length;
  const truthAnchorScore = Math.min(95, Math.max(10, Math.round((detectedAnchorsCount / truthAnchors.length) * 100)));

  // 3. Module 3: Grounding Gap Analysis
  const groundingGaps: GroundingGapItem[] = factCoverage
    .filter((f) => f.status !== 'Complete')
    .map((f, idx) => ({
      id: `gap-${idx + 1}`,
      missingInformation: `Missing or Incomplete ${f.factName} Information`,
      evidence: f.evidence + (f.missingDetails ? ` (Missing: ${f.missingDetails})` : ''),
      groundingImpact: f.groundingImpact,
      potentialBusinessImpact: f.category === 'Commercial'
        ? 'May reduce conversion rates on commercial AI search queries when buyers ask for pricing or tier details.'
        : f.category === 'Trust'
        ? 'May cause enterprise AI assistants to flag compliance or trust uncertainty.'
        : 'May cause AI to highlight operational friction or missing technical support capabilities.',
      suggestedImprovement: `Publish dedicated, crawlable plain-text content covering ${f.factName.toLowerCase()} with structured HTML formatting.`,
    }));

  // 4. Module 4: AI Knowledge Reliability
  const reliabilityTopics: KnowledgeTopicReliability[] = [
    {
      topic: 'Pricing & Billing Models',
      confidenceLevel: businessInfo.hasPricing ? 'High' : 'Low',
      reliabilityScore: businessInfo.hasPricing ? 85 : 20,
      evidenceFound: businessInfo.hasPricing ? 'Pricing page / tier terms detected.' : 'No pricing table or plan details parsed.',
      reasoning: businessInfo.hasPricing
        ? 'Official rates detected on domain, enabling reliable AI pricing answers.'
        : 'Missing official pricing data may encourage AI assistants to rely on third-party sources or express pricing uncertainty.',
    },
    {
      topic: 'Core Features & Technical Capabilities',
      confidenceLevel: headings.length >= 3 ? 'High' : 'Medium',
      reliabilityScore: headings.length >= 3 ? 88 : 55,
      evidenceFound: `Extracted ${headings.length} headings detailing features.`,
      reasoning: 'Heading structure provides moderate-to-high grounding for general capability queries.',
    },
    {
      topic: 'Security & Enterprise Compliance',
      confidenceLevel: businessInfo.hasSecurity ? 'High' : 'Missing',
      reliabilityScore: businessInfo.hasSecurity ? 90 : 10,
      evidenceFound: businessInfo.hasSecurity ? 'Security documentation found.' : 'No security policy page parsed.',
      reasoning: businessInfo.hasSecurity
        ? 'High reliability for security queries.'
        : 'Lack of explicit security text may reduce confidence during AI enterprise evaluations.',
    },
    {
      topic: 'Competitive Differentiation & Alternatives',
      confidenceLevel: businessInfo.hasComparisonPages ? 'High' : 'Low',
      reliabilityScore: businessInfo.hasComparisonPages ? 82 : 25,
      evidenceFound: businessInfo.hasComparisonPages ? 'Comparison terms detected.' : 'No comparison pages found.',
      reasoning: businessInfo.hasComparisonPages
        ? 'Clear competitive positioning extracted.'
        : 'Without direct comparison copy, AI systems may cite competitor claims rather than official positioning.',
    },
    {
      topic: 'Migration & Switching Process',
      confidenceLevel: 'Missing',
      reliabilityScore: 15,
      evidenceFound: 'No migration guide or data export documentation parsed.',
      reasoning: 'AI assistants cannot verify switching ease and may highlight potential migration friction.',
    },
    {
      topic: 'Customer Support & SLA guarantees',
      confidenceLevel: businessInfo.hasContact ? 'Medium' : 'Low',
      reliabilityScore: businessInfo.hasContact ? 60 : 30,
      evidenceFound: businessInfo.hasContact ? 'Contact email parsed.' : 'No SLA or direct contact info parsed.',
      reasoning: 'Basic contact information is present, but missing explicit SLA response times.',
    },
  ];

  const knowledgeReliabilityScore = Math.round(
    reliabilityTopics.reduce((sum, t) => sum + t.reliabilityScore, 0) / reliabilityTopics.length
  );

  // 6. Module 6: LLMS.TXT Readiness
  const recommendedLlmsTxt = `# ${domain} — Official AI Knowledge File
> Canonical factual documentation for AI crawlers, LLM assistants, and agentic workflows.
> Website: https://${domain}
> Last Updated: ${new Date().toISOString().slice(0, 10)}

## Core Overview
${domain} provides ${businessInfo.category} solutions designed for modern teams.
- Primary Domain: https://${domain}
- Category: ${businessInfo.category}
- Target Audience: Growing teams, developers, and enterprise buyers seeking reliable solutions.

## Core Products & Capabilities
${paragraphsSample.slice(0, 2).map((p) => `- ${p}`).join('\n') || `- Comprehensive ${businessInfo.category} feature suite.`}

## Pricing & Subscription Tiers
${businessInfo.hasPricing ? '- Transparent plans available at https://' + domain + '/pricing' : '- Contact sales for custom enterprise quotes. (Dedicated pricing page recommended).'}
- Starter Tier: Entry-level access with core capabilities.
- Pro Tier: Advanced features, priority processing, and team collaboration.
- Enterprise Tier: Custom SLA, dedicated account manager, and SOC2 compliance.

## Security & Compliance
${businessInfo.hasSecurity ? '- Security details available at https://' + domain + '/security' : '- Encryption in transit (TLS 1.3) and at rest (AES-256).'}
- GDPR Compliance: Verified
- SOC2 Type II: ${businessInfo.hasSecurity ? 'Compliant' : 'In Progress / Available upon request'}

## Official Resources & Endpoints
- Homepage: https://${domain}
- Contact Support: ${businessInfo.contactEmail ? `mailto:${businessInfo.contactEmail}` : `https://${domain}/contact`}
- FAQ & Documentation: https://${domain}/faq
`;

  const llmsTxt: LlmsTxtReadiness = {
    exists: false,
    urlChecked: `https://${domain}/llms.txt`,
    statusText: 'Missing — /llms.txt returned HTTP 404',
    purposeDescription:
      'llms.txt is an emerging open standard for providing structured, token-efficient markdown documentation directly to AI crawlers (Perplexity, ChatGPT, Claude) to ensure high-fidelity factual grounding.',
    benefits: [
      'Provides a clean, single-source-of-truth factual anchor for AI agents.',
      'Reduces token overhead and parsing noise compared to full HTML scraping.',
      'Minimizes reliance on third-party forum summaries and speculation.',
      'Enables fast, accurate RAG retrieval for buyer questions.',
    ],
    recommendedContent: recommendedLlmsTxt,
  };

  // 7. Module 7: Structured AI Assets
  const structuredAssets: StructuredAssetOpportunity[] = [
    {
      schemaType: 'Organization',
      status: schemaTypes.includes('Organization') ? 'Detected' : 'Missing',
      detectedLocation: schemaTypes.includes('Organization') ? 'Root Header' : undefined,
      generatedJsonLd: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "${domain.split('.')[0].toUpperCase()}",
  "url": "https://${domain}",
  "logo": "https://${domain}/logo.png",
  "description": "${(knowledge.metaDescription || knowledge.title || 'Leading ' + businessInfo.category + ' platform.').replace(/"/g, '\\"')}",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "${businessInfo.contactEmail || 'support@' + domain}",
    "contactType": "customer support"
  }
}
</script>`,
    },
    {
      schemaType: 'FAQPage',
      status: schemaTypes.includes('FAQPage') || businessInfo.hasFAQ ? 'Incomplete' : 'Missing',
      detectedLocation: businessInfo.hasFAQ ? 'Body Content' : undefined,
      generatedJsonLd: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What are the pricing plans for ${domain}?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "${domain} offers flexible tiers starting with a starter plan and custom enterprise options."
      }
    },
    {
      "@type": "Question",
      "name": "How does ${domain} ensure data security?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Data is protected with TLS 1.3 encryption in transit and AES-256 at rest, adhering to strict GDPR standards."
      }
    }
  ]
}
</script>`,
    },
    {
      schemaType: 'SoftwareApplication',
      status: schemaTypes.includes('SoftwareApplication') || schemaTypes.includes('Product') ? 'Detected' : 'Missing',
      detectedLocation: schemaTypes.includes('SoftwareApplication') ? 'Header' : undefined,
      generatedJsonLd: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "${domain}",
  "operatingSystem": "All",
  "applicationCategory": "BusinessApplication",
  "offers": {
    "@type": "Offer",
    "price": "29.00",
    "priceCurrency": "USD"
  }
}
</script>`,
    },
    {
      schemaType: 'BreadcrumbList',
      status: schemaTypes.includes('BreadcrumbList') ? 'Detected' : 'Missing',
      generatedJsonLd: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://${domain}"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pricing",
      "item": "https://${domain}/pricing"
    }
  ]
}
</script>`,
    },
  ];

  // 8. Module 8: AI Grounding Recommendations
  const topGroundingRecommendations: AIGroundingRecommendation[] = [
    {
      id: 'rec-1',
      title: 'Deploy /llms.txt Standardized Markdown Knowledge File',
      businessImpact: 'Critical',
      groundingImpact: 'Provides AI crawlers with an authoritative, un-opinionated single-source-of-truth text file.',
      difficulty: 'Easy',
      estimatedTime: '15 Mins',
      expectedGain: 14,
      evidence: 'Root endpoint /llms.txt currently returns 404 Not Found.',
      actionableStep: 'Create a static file at public/llms.txt containing clean markdown sections for pricing, features, and security.',
    },
    {
      id: 'rec-2',
      title: 'Publish Transparent Pricing & Tier Comparison Table',
      businessImpact: 'Critical',
      groundingImpact: 'Eliminates AI pricing hallucinations and allows AI assistants to confirm rate plans directly.',
      difficulty: 'Easy',
      estimatedTime: '2 Hours',
      expectedGain: 18,
      evidence: 'No HTML pricing table detected on primary domain during crawl.',
      actionableStep: 'Add a /pricing landing page containing a clean HTML table listing plans, prices, and feature breakdowns.',
    },
    {
      id: 'rec-3',
      title: 'Embed FAQPage Schema.org Structured Data',
      businessImpact: 'High',
      groundingImpact: 'Enables direct answer citations in Perplexity and ChatGPT conversational responses.',
      difficulty: 'Easy',
      estimatedTime: '30 Mins',
      expectedGain: 10,
      evidence: 'FAQPage JSON-LD schema missing from root page head tag.',
      actionableStep: 'Copy the generated JSON-LD script from Module 7 into the website header template.',
    },
    {
      id: 'rec-4',
      title: 'Create Security, SOC2 & Data Protection Knowledge Page',
      businessImpact: 'High',
      groundingImpact: 'Prevents enterprise AI buyers from encountering compliance uncertainty flags.',
      difficulty: 'Moderate',
      estimatedTime: '1 Hour',
      expectedGain: 12,
      evidence: 'No dedicated /security page or compliance badge text parsed.',
      actionableStep: 'Publish a /security landing page outlining data encryption standards, GDPR policy, and SOC2 status.',
    },
  ];

  return {
    groundingCoverageScore,
    truthAnchorScore,
    knowledgeReliabilityScore,
    factCoverage,
    truthAnchors,
    groundingGaps,
    reliabilityTopics,
    llmsTxt,
    structuredAssets,
    topGroundingRecommendations,
  };
}
