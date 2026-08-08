import * as cheerio from 'cheerio';
import { isIP } from 'net';
import { WebsiteKnowledgeObject } from '../src/types/geo.js';

export class CrawlError extends Error {
  code: 'INVALID_URL' | 'SSRF_BLOCKED' | 'DNS_FAILURE' | 'CONNECTION_TIMEOUT' | 'HTTP_ERROR' | 'SPARSE_CONTENT' | 'BLOCKED_CRAWLER';
  reason: string;
  detail: string;
  canRetry: boolean;

  constructor(
    code: 'INVALID_URL' | 'SSRF_BLOCKED' | 'DNS_FAILURE' | 'CONNECTION_TIMEOUT' | 'HTTP_ERROR' | 'SPARSE_CONTENT' | 'BLOCKED_CRAWLER',
    reason: string,
    detail: string,
    canRetry = true
  ) {
    super(reason);
    this.name = 'CrawlError';
    this.code = code;
    this.reason = reason;
    this.detail = detail;
    this.canRetry = canRetry;
  }
}

export function isPrivateOrRestrictedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().trim();

  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.lan') ||
    host.endsWith('.home') ||
    host.endsWith('.corp') ||
    host === '0.0.0.0'
  ) {
    return true;
  }

  if (isIP(host)) {
    const parts = host.split('.').map(Number);
    if (parts.length === 4) {
      const [a, b] = parts;
      if (a === 127) return true; // 127.0.0.0/8
      if (a === 10) return true;  // 10.0.0.0/8
      if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
      if (a === 192 && b === 168) return true; // 192.168.0.0/16
      if (a === 169 && b === 254) return true; // 169.254.0.0/16 cloud metadata
      if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
      if (a === 0) return true;
    }

    if (host === '::1' || host === '::' || host.startsWith('fc00:') || host.startsWith('fd00:') || host.startsWith('fe80:')) {
      return true;
    }
  }

  return false;
}

export function classifyCategory(
  domain: string,
  title: string = '',
  metaDescription: string = '',
  headingsText: string = '',
  bodyText: string = ''
): string {
  const d = domain.toLowerCase();
  const t = title.toLowerCase();
  const meta = metaDescription.toLowerCase();
  const h = headingsText.toLowerCase();
  const b = bodyText.toLowerCase();

  // Primary Domain Overrides for well-known tech/SaaS/CRM platforms
  if (
    d.includes('bitrix') ||
    d.includes('crm') ||
    d.includes('salesforce') ||
    d.includes('hubspot') ||
    d.includes('zoho') ||
    d.includes('pipedrive') ||
    d.includes('freshworks') ||
    d.includes('zendesk') ||
    d.includes('atlassian') ||
    d.includes('jira') ||
    d.includes('confluence') ||
    d.includes('notion') ||
    d.includes('clickup') ||
    d.includes('monday') ||
    d.includes('asana') ||
    d.includes('slack') ||
    d.includes('shopify') ||
    d.includes('stripe') ||
    d.includes('twilio') ||
    d.includes('vercel') ||
    d.includes('github') ||
    d.includes('gitlab') ||
    d.includes('saas')
  ) {
    return 'B2B Software & SaaS';
  }

  // Primary Domain Overrides for Higher Education
  if (
    d.endsWith('.edu') ||
    d.includes('.ac.in') ||
    d.includes('.edu.in') ||
    d.includes('.ac.uk') ||
    d.includes('university') ||
    d.includes('college') ||
    d.includes('campus') ||
    d.includes('institute')
  ) {
    return 'Higher Education & Universities';
  }

  // Define Category Scoring Rules
  const rules: Array<{
    category: string;
    domainMatches: string[];
    highPriorityTerms: string[];
    mediumPriorityTerms: string[];
  }> = [
    {
      category: 'B2B Software & SaaS',
      domainMatches: ['soft', 'app', 'cloud', 'tech', 'saas', 'dev', 'sys', 'io', 'ai', 'crm', 'erp', 'platform', 'work'],
      highPriorityTerms: [
        'crm', 'sales automation', 'lead management', 'task management', 'project management',
        'collaboration platform', 'b2b software', 'cloud software', 'workflow automation',
        'enterprise workspace', 'telephony', 'contact center', 'sales pipeline', 'business automation',
        'saas platform', 'erp software', 'document management', 'client portal', 'online workspace'
      ],
      mediumPriorityTerms: [
        'software', 'platform', 'automation', 'integration', 'dashboard', 'developer',
        'workspace', 'api', 'features', 'workflow', 'tasks', 'pipeline', 'business tools', 'cloud'
      ]
    },
    {
      category: 'Higher Education & Universities',
      domainMatches: ['edu', 'univ', 'college', 'academy', 'school', 'campus'],
      highPriorityTerms: [
        'university', 'college', 'academic program', 'undergraduate', 'postgraduate',
        'admissions', 'tuition fees', 'b.tech', 'mca', 'mba', 'degree program',
        'campus life', 'faculty', 'accreditation', 'nirf', 'nba accredited', 'alumni network'
      ],
      mediumPriorityTerms: [
        'course', 'curriculum', 'placement', 'scholarship', 'student', 'syllabus', 'degree', 'education', 'study'
      ]
    },
    {
      category: 'Food, Bakeries & Dining',
      domainMatches: ['bakery', 'bakeshop', 'customcake', 'pastry', 'patisserie', 'cupcake', 'pizzeria', 'bistro'],
      highPriorityTerms: [
        'custom cakes', 'bakery menu', 'pastry shop', 'artisan bakery', 'cake orders',
        'cupcakes', 'patisserie', 'restaurant reservation', 'dining menu', 'food catering',
        'gourmet chef', 'freshly baked', 'dessert menu', 'bakeshop'
      ],
      mediumPriorityTerms: [
        'bakery', 'pastry', 'cakes', 'confectionery', 'baking', 'desserts'
      ]
    },
    {
      category: 'Healthcare & Wellness',
      domainMatches: ['hospital', 'clinic', 'medical', 'dental', 'health', 'pharma', 'doctor'],
      highPriorityTerms: [
        'medical clinic', 'hospital', 'patient care', 'doctor appointment', 'healthcare services',
        'dental practice', 'surgery', 'specialty care', 'physician', 'diagnostics'
      ],
      mediumPriorityTerms: [
        'clinic', 'patient', 'health', 'medical', 'doctor', 'treatment', 'wellness', 'therapy', 'pharmacy'
      ]
    },
    {
      category: 'E-Commerce & Retail',
      domainMatches: ['store', 'shop', 'boutique', 'cart', 'apparel', 'fashion', 'mart'],
      highPriorityTerms: [
        'online store', 'shopping cart', 'add to cart', 'checkout', 'e-commerce platform',
        'retail store', 'free shipping on orders', 'buy online', 'apparel store'
      ],
      mediumPriorityTerms: [
        'store', 'shop', 'products', 'clothing', 'apparel', 'retail', 'cart', 'checkout', 'footwear'
      ]
    },
    {
      category: 'FinTech & Financial Services',
      domainMatches: ['bank', 'fintech', 'invest', 'loan', 'wealth', 'insur', 'capital', 'pay'],
      highPriorityTerms: [
        'financial services', 'banking', 'investment management', 'credit card', 'loans',
        'mortgage rates', 'wealth management', 'fintech platform', 'insurance policy', 'payment gateway'
      ],
      mediumPriorityTerms: [
        'finance', 'bank', 'invest', 'portfolio', 'credit', 'insurance', 'loans', 'trading', 'payment'
      ]
    },
    {
      category: 'Real Estate & Property',
      domainMatches: ['realty', 'realtor', 'estate', 'property', 'apartment'],
      highPriorityTerms: [
        'real estate', 'property listings', 'realtor', 'apartments for rent', 'commercial property',
        'residential property', 'real estate agent', 'property management'
      ],
      mediumPriorityTerms: [
        'realty', 'property', 'apartments', 'housing', 'mortgage', 'estate', 'homes for sale'
      ]
    },
    {
      category: 'Hospitality & Travel',
      domainMatches: ['hotel', 'resort', 'travel', 'vacation', 'tours'],
      highPriorityTerms: [
        'hotel booking', 'resort & spa', 'vacation rentals', 'flight booking', 'guided tours',
        'travel agency', 'luxury resort', 'hotel rooms'
      ],
      mediumPriorityTerms: [
        'hotel', 'resort', 'travel', 'vacation', 'booking', 'rooms', 'tourist', 'hospitality'
      ]
    },
    {
      category: 'Professional Services & Legal',
      domainMatches: ['lawfirm', 'attorney', 'legal', 'lawyer', 'consulting'],
      highPriorityTerms: [
        'law firm', 'attorney at law', 'legal services', 'management consulting',
        'accounting firm', 'tax advisory', 'legal counsel', 'audit services'
      ],
      mediumPriorityTerms: [
        'attorney', 'lawyer', 'legal', 'consulting', 'advisory', 'litigation', 'audit', 'tax'
      ]
    },
    {
      category: 'Local Services & Home Trades',
      domainMatches: ['plumbing', 'hvac', 'electrician', 'contractor', 'roofing'],
      highPriorityTerms: [
        'plumbing services', 'hvac repair', 'electrician', 'roofing contractor',
        'house cleaning', 'pest control', 'handyman services'
      ],
      mediumPriorityTerms: [
        'plumber', 'electrician', 'contractor', 'roofing', 'cleaning', 'repairs', 'maintenance'
      ]
    }
  ];

  let bestCategory = 'General Business & Organization';
  let highestScore = 0;

  for (const rule of rules) {
    let score = 0;

    if (rule.domainMatches.some((m) => d.includes(m))) {
      score += 25;
    }

    for (const term of rule.highPriorityTerms) {
      if (t.includes(term)) score += 20;
      if (meta.includes(term)) score += 15;
      if (h.includes(term)) score += 12;
      if (b.includes(term)) score += 8;
    }

    for (const term of rule.mediumPriorityTerms) {
      if (t.includes(term)) score += 8;
      if (meta.includes(term)) score += 5;
      if (h.includes(term)) score += 4;
      if (b.includes(term)) score += 2;
    }

    if (score > highestScore) {
      highestScore = score;
      bestCategory = rule.category;
    }
  }

  if (highestScore >= 10) {
    return bestCategory;
  }

  if (t.includes('software') || t.includes('platform') || t.includes('crm') || meta.includes('platform') || meta.includes('software')) {
    return 'B2B Software & SaaS';
  }

  return 'General Business & Organization';
}

export async function crawlWebsite(urlInput: string): Promise<WebsiteKnowledgeObject> {
  const cleanedInput = urlInput.trim();
  const rawDomain = cleanedInput.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/^www\./i, '');
  const hasWww = rawDomain.startsWith('www.');
  const baseDomain = hasWww ? rawDomain.slice(4) : rawDomain;

  // Domain format validation
  const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(:\d+)?$/;
  if (!domainRegex.test(rawDomain) && !domainRegex.test(baseDomain)) {
    throw new CrawlError(
      'INVALID_URL',
      `Invalid website domain "${urlInput}".`,
      'Please enter a valid, active website URL (e.g. stripe.com, notion.so, bitrix24.in).',
      false
    );
  }

  // SSRF Protection check
  if (isPrivateOrRestrictedHost(rawDomain) || isPrivateOrRestrictedHost(baseDomain)) {
    throw new CrawlError(
      'SSRF_BLOCKED',
      'Security restriction: Access forbidden.',
      'Crawling private network endpoints, loopback addresses, or cloud metadata services is strictly prohibited.',
      false
    );
  }

  const candidates = [
    cleanedInput.startsWith('http') ? cleanedInput : `https://${cleanedInput}`,
    `https://${rawDomain}`,
    `http://${rawDomain}`,
    `https://www.${baseDomain}`,
    `http://www.${baseDomain}`,
  ];
  const uniqueCandidates = Array.from(new Set(candidates));

  let html = '';
  let responseUrl = `https://${rawDomain}`;
  let lastErrorMsg = '';

  for (const candUrl of uniqueCandidates) {
    try {
      const parsedCand = new URL(candUrl);
      if (!['http:', 'https:'].includes(parsedCand.protocol)) {
        continue;
      }
      if (isPrivateOrRestrictedHost(parsedCand.hostname)) {
        continue;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const res = await fetch(candUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 (GEOInsightBot/1.0)',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        redirect: 'follow',
      });

      clearTimeout(timeout);

      if (res.ok || res.status === 301 || res.status === 302) {
        const text = await res.text();
        if (text && text.trim().length > 50) {
          html = text;
          responseUrl = res.url || candUrl;
          break;
        }
      } else if (res.status === 403 || res.status === 401) {
        lastErrorMsg = `HTTP ${res.status} Access Denied by target firewall/WAF.`;
      } else if (res.status === 404) {
        lastErrorMsg = `HTTP 404 Page Not Found.`;
      } else {
        lastErrorMsg = `HTTP ${res.status} error from target server.`;
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        lastErrorMsg = 'Connection timed out after 8 seconds.';
      } else {
        lastErrorMsg = err?.message || 'Network connection failed.';
      }
    }
  }

  if (!html || html.trim().length < 50) {
    throw new CrawlError(
      'CONNECTION_TIMEOUT',
      `Website Unreachable: Unable to access domain "${rawDomain}".`,
      `Could not establish a connection to ${rawDomain} (${lastErrorMsg || 'Host unreachable'}). No real crawl evidence could be gathered. An objective GEO audit requires accessible website evidence.`,
      true
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(responseUrl);
  } catch (_) {
    parsedUrl = new URL(`https://${rawDomain}`);
  }

  const domain = parsedUrl.hostname || baseDomain;
  const origin = parsedUrl.origin || `https://${domain}`;

  // Fetch robots.txt
  let robotsTxt: { exists: boolean; allowsAI: boolean; raw?: string } = { exists: false, allowsAI: true };
  try {
    const robotsRes = await fetch(`${origin}/robots.txt`, {
      headers: { 'User-Agent': 'GEOInsightBot/1.0' },
    });
    if (robotsRes.ok) {
      const robotsText = await robotsRes.text();
      const disallowsAll = /Disallow:\s*\/\s*$/i.test(robotsText);
      const disallowsGPT = /User-agent:\ (GPTBot|ChatGPT-User|Google-Extended|PerplexityBot|CCBot)[\s\S]*?Disallow:\ \//i.test(robotsText);
      robotsTxt = {
        exists: true,
        allowsAI: !disallowsAll && !disallowsGPT,
        raw: robotsText.slice(0, 1000),
      };
    }
  } catch (_) {
    // optional robots.txt fetch
  }

  // Fetch sitemap.xml
  let sitemap: { exists: boolean; urlCount: number; raw?: string } = { exists: false, urlCount: 0 };
  try {
    const sitemapRes = await fetch(`${origin}/sitemap.xml`, {
      headers: { 'User-Agent': 'GEOInsightBot/1.0' },
    });
    if (sitemapRes.ok) {
      const sitemapText = await sitemapRes.text();
      const matches = sitemapText.match(/<loc>/gi);
      sitemap = {
        exists: true,
        urlCount: matches ? matches.length : 1,
        raw: sitemapText.slice(0, 1000),
      };
    }
  } catch (_) {
    // optional sitemap
  }

  // Parse HTML
  const $ = cheerio.load(html);

  const title = $('title').text().trim() || $('h1').first().text().trim() || domain;
  const metaDescription =
    $('meta[name="description"]').attr('content')?.trim() ||
    $('meta[property="og:description"]').attr('content')?.trim() ||
    '';

  const headings: { level: string; text: string }[] = [];
  $('h1, h2, h3, h4').each((_, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text.length > 2) {
      headings.push({ level: el.tagName.toLowerCase(), text: text.slice(0, 150) });
    }
  });

  const paragraphsSample: string[] = [];
  $('p').each((_, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text.length > 30 && paragraphsSample.length < 10) {
      paragraphsSample.push(text.slice(0, 250));
    }
  });

  // Extract tables
  const tablesSample: { headers: string[]; rows: string[][] }[] = [];
  $('table').each((_, tableEl) => {
    if (tablesSample.length >= 3) return;
    const headers: string[] = [];
    $(tableEl).find('th').each((_, th) => {
      headers.push($(th).text().trim());
    });
    const rows: string[][] = [];
    $(tableEl).find('tr').each((_, tr) => {
      const row: string[] = [];
      $(tr).find('td').each((_, td) => {
        row.push($(td).text().trim());
      });
      if (row.length > 0) rows.push(row);
    });
    if (headers.length > 0 || rows.length > 0) {
      tablesSample.push({ headers, rows: rows.slice(0, 5) });
    }
  });

  // Images & Alts
  let imagesCount = 0;
  let imagesWithAltCount = 0;
  $('img').each((_, el) => {
    imagesCount++;
    if ($(el).attr('alt')?.trim()) {
      imagesWithAltCount++;
    }
  });

  // Links
  let internalLinksCount = 0;
  let externalLinksCount = 0;
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href') || '';
    if (href.startsWith('http') && !href.includes(domain)) {
      externalLinksCount++;
    } else if (href.startsWith('/') || href.includes(domain)) {
      internalLinksCount++;
    }
  });

  // Extract clean body text for active content validation
  const $content = cheerio.load(html);
  $content('script, style, noscript, iframe, svg').remove();
  const cleanBodyText = $content('body').text().replace(/\s+/g, ' ').trim();
  const lowerHtml = html.toLowerCase();
  const lowerBody = cleanBodyText.toLowerCase();

  // Active website validation check
  const isParkedOrLander =
    lowerHtml.includes('window.location.href="/lander"') ||
    lowerHtml.includes("window.location.href='/lander'") ||
    lowerHtml.includes('location.href="/lander"') ||
    lowerHtml.includes("location.href='/lander'") ||
    lowerBody.includes('domain is for sale') ||
    lowerBody.includes('this domain is for sale') ||
    lowerBody.includes('buy this domain') ||
    lowerBody.includes('domain parking') ||
    lowerBody.includes('parked domain') ||
    lowerBody.includes('is available for purchase') ||
    lowerBody.includes('hugedomains') ||
    lowerBody.includes('sedo.com') ||
    lowerBody.includes('dan.com') ||
    lowerBody.includes('godaddy parking') ||
    lowerBody.includes('namecheap.com/domains');

  const isSparseOrEmpty =
    cleanBodyText.length < 50 ||
    (headings.length === 0 && paragraphsSample.length === 0 && metaDescription.length === 0 && internalLinksCount === 0);

  if (isParkedOrLander || isSparseOrEmpty) {
    throw new CrawlError(
      'SPARSE_CONTENT',
      `Website Inaccessible: Insufficient crawlable evidence on "${domain}".`,
      `The website returned empty, sparse, or parked domain lander content that lacks sufficient evidence to construct an objective GEO report.`,
      true
    );
  }

  // Canonical
  const canonicalUrl = $('link[rel="canonical"]').attr('href')?.trim() || responseUrl;

  // OpenGraph
  const openGraphTags: Record<string, string> = {};
  $('meta[property^="og:"]').each((_, el) => {
    const prop = $(el).attr('property');
    const content = $(el).attr('content');
    if (prop && content) {
      openGraphTags[prop] = content;
    }
  });

  // Schema / JSON-LD
  const schemaTypes: string[] = [];
  const jsonLdRaw: any[] = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const parsed = JSON.parse($(el).html() || '{}');
      jsonLdRaw.push(parsed);
      if (parsed['@type']) {
        if (Array.isArray(parsed['@type'])) {
          schemaTypes.push(...parsed['@type']);
        } else {
          schemaTypes.push(parsed['@type']);
        }
      }
    } catch (_) {}
  });

  // Body text scan for key business signals
  const bodyText = $('body').text().toLowerCase();

  const hasPricing =
    bodyText.includes('pricing') ||
    bodyText.includes('per month') ||
    bodyText.includes('plan') ||
    bodyText.includes('tier') ||
    bodyText.includes('$') ||
    bodyText.includes('free trial');

  const hasSecurity =
    bodyText.includes('security') ||
    bodyText.includes('soc2') ||
    bodyText.includes('gdpr') ||
    bodyText.includes('compliance') ||
    bodyText.includes('encryption') ||
    bodyText.includes('iso 27001');

  const hasFAQ =
    bodyText.includes('faq') ||
    bodyText.includes('frequently asked questions') ||
    $('h2:contains("FAQ"), h2:contains("Questions")').length > 0;

  const hasAbout = bodyText.includes('about us') || bodyText.includes('our mission') || bodyText.includes('our team');
  const hasContact = bodyText.includes('contact') || bodyText.includes('support@') || bodyText.includes('sales@');
  const hasTermsPrivacy = bodyText.includes('privacy policy') || bodyText.includes('terms of service');
  const hasTestimonials = bodyText.includes('testimonial') || bodyText.includes('customer stories') || bodyText.includes('reviews');
  const hasCaseStudies = bodyText.includes('case study') || bodyText.includes('case studies') || bodyText.includes('customer success');
  const hasComparisonPages = bodyText.includes('vs ') || bodyText.includes('alternative') || bodyText.includes('compared to');

  // Contact info matches
  const emailMatch = html.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/i);
  const phoneMatch = html.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

  // Business Category Classification
  const headingsText = headings.map((h) => h.text).join(' ');
  const category = classifyCategory(domain, title, metaDescription, headingsText, bodyText);

  return {
    url: responseUrl,
    domain,
    title,
    metaDescription,
    headings,
    paragraphsSample,
    tablesCount: tablesSample.length,
    tablesSample,
    imagesCount,
    imagesWithAltCount,
    internalLinksCount,
    externalLinksCount,
    canonicalUrl,
    openGraphTags,
    schemaTypes: Array.from(new Set(schemaTypes)),
    jsonLdRaw,
    robotsTxt,
    sitemap,
    businessInfo: {
      category,
      hasPricing,
      hasSecurity,
      hasFAQ,
      hasAbout,
      hasContact,
      hasTermsPrivacy,
      hasTestimonials,
      hasCaseStudies,
      hasComparisonPages,
      contactEmail: emailMatch ? emailMatch[0] : undefined,
      contactPhone: phoneMatch ? phoneMatch[0] : undefined,
    },
  };
}

