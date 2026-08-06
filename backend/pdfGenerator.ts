import { AnalysisReport } from '../src/types/geo.js';

export function generateReportHtml(report: AnalysisReport): string {
  const {
    url,
    domain,
    id: reportId,
    createdAt,
    scores,
    blockers = [],
    reasoningChains = [],
    questionCoverage = [],
    knowledgeGapMap = [],
    competitorGap,
    confidenceLoss = [],
    citationReadiness,
    hallucinationRisk,
    actionPlan = [],
    executiveSummary,
    citationHeatmap = [],
    crawledEvidence = [],
  } = report;

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>GEO Insight - Complete AI Recommendation Intelligence Report for ${domain}</title>
  <style>
    @page {
      size: A4;
      margin: 15mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background-color: #ffffff;
      margin: 0;
      padding: 0;
      line-height: 1.5;
      font-size: 13px;
    }
    .print-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0284c7;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    .brand-title {
      font-size: 24px;
      font-weight: 800;
      color: #0284c7;
      margin: 0 0 4px 0;
      letter-spacing: -0.5px;
    }
    .report-subtitle {
      font-size: 12px;
      color: #64748b;
    }
    .report-meta {
      text-align: right;
      font-size: 11px;
      color: #64748b;
      font-family: monospace;
    }
    
    .section-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 24px;
      page-break-inside: avoid;
    }
    
    .section-title {
      font-size: 16px;
      font-weight: 800;
      color: #0f172a;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 8px;
      margin-top: 0;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .pill-tag {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 9999px;
      background: #e0f2fe;
      color: #0369a1;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 12px;
    }
    .grid-5 {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 10px;
    }

    .score-badge-large {
      text-align: center;
      padding: 16px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
    }
    .score-number {
      font-size: 32px;
      font-weight: 800;
      color: #0f172a;
      font-family: monospace;
      line-height: 1;
    }
    .score-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      color: #64748b;
      margin-top: 6px;
    }

    .pillar-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px;
    }
    .pillar-name {
      font-size: 11px;
      font-weight: 700;
      color: #334155;
    }
    .pillar-score {
      font-size: 14px;
      font-weight: 800;
      font-family: monospace;
      color: #0284c7;
    }
    .progress-bg {
      background: #e2e8f0;
      height: 6px;
      border-radius: 9999px;
      overflow: hidden;
      margin-top: 4px;
    }
    .progress-fill {
      background: #0284c7;
      height: 100%;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 8px 10px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background-color: #f1f5f9;
      font-weight: 700;
      color: #334155;
      font-size: 11px;
      text-transform: uppercase;
    }

    .badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .badge-critical { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
    .badge-high { background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; }
    .badge-medium { background: #fefce8; color: #854d0e; border: 1px solid #fef08a; }
    .badge-low { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }
    .badge-pass { background: #dcfce7; color: #15803d; }
    .badge-fail { background: #fee2e2; color: #b91c1c; }

    .reasoning-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 12px;
    }
    .reasoning-title {
      font-weight: 700;
      font-size: 13px;
      color: #0f172a;
      margin-bottom: 6px;
    }

    .quote-box {
      font-family: monospace;
      font-size: 11px;
      background: #f1f5f9;
      padding: 8px 12px;
      border-left: 3px solid #0284c7;
      margin-top: 6px;
      color: #334155;
    }

    .footer {
      text-align: center;
      font-size: 10px;
      color: #94a3b8;
      margin-top: 30px;
      border-top: 1px solid #e2e8f0;
      padding-top: 12px;
    }

    @media print {
      body {
        padding: 0;
        background: #ffffff;
      }
      .section-card {
        box-shadow: none;
        border: 1px solid #cbd5e1;
      }
    }
  </style>
</head>
<body>

  <!-- Report Header -->
  <div class="print-header">
    <div>
      <h1 class="brand-title">GEO Insight — AI Recommendation Intelligence Executive Report</h1>
      <div class="report-subtitle">
        Domain Benchmark: <strong>${domain}</strong> (${url})
      </div>
    </div>
    <div class="report-meta">
      <div>Report ID: ${reportId}</div>
      <div>Date: ${formatDate(createdAt)}</div>
      <div>Engine: GEO v2.4 Enterprise Audit</div>
    </div>
  </div>

  <!-- Section 1: Executive Strategic Brief -->
  <div class="section-card">
    <h2 class="section-title">
      <span>1. Executive Strategic Brief</span>
      <span class="pill-tag">Strategic Summary</span>
    </h2>
    <p style="white-space: pre-line; color: #334155; margin: 0;">${executiveSummary}</p>
  </div>

  <!-- Section 2: 100-Point Score Model & Pillars -->
  <div class="section-card">
    <h2 class="section-title">
      <span>2. Overall GEO Score & Intelligence Pillars</span>
      <span class="pill-tag">100-Point Model</span>
    </h2>

    <div class="grid-2" style="margin-bottom: 16px;">
      <div class="score-badge-large">
        <div class="score-number">${scores.totalScore} <span style="font-size:14px; font-weight:normal; color:#64748b;">/ 100</span></div>
        <div class="score-label">Overall GEO Score</div>
      </div>
      <div class="score-badge-large" style="background: #f0f9ff; border-color: #bae6fd;">
        <div class="score-number" style="color: #0284c7;">${scores.recommendationProbability}%</div>
        <div class="score-label" style="color: #0369a1;">AI Recommendation Win Rate</div>
      </div>
    </div>

    <div class="grid-5">
      <div class="pillar-box">
        <div class="pillar-name">Discoverability</div>
        <div class="pillar-score">${scores.discoverability.score}/${scores.discoverability.maxScore}</div>
        <div class="progress-bg">
          <div class="progress-fill" style="width: ${(scores.discoverability.score / scores.discoverability.maxScore) * 100}%;"></div>
        </div>
      </div>

      <div class="pillar-box">
        <div class="pillar-name">Answerability</div>
        <div class="pillar-score">${scores.answerability.score}/${scores.answerability.maxScore}</div>
        <div class="progress-bg">
          <div class="progress-fill" style="width: ${(scores.answerability.score / scores.answerability.maxScore) * 100}%;"></div>
        </div>
      </div>

      <div class="pillar-box">
        <div class="pillar-name">Trust & E-E-A-T</div>
        <div class="pillar-score">${scores.trust.score}/${scores.trust.maxScore}</div>
        <div class="progress-bg">
          <div class="progress-fill" style="width: ${(scores.trust.score / scores.trust.maxScore) * 100}%;"></div>
        </div>
      </div>

      <div class="pillar-box">
        <div class="pillar-name">Rec Intelligence</div>
        <div class="pillar-score">${scores.recommendationIntelligence.score}/${scores.recommendationIntelligence.maxScore}</div>
        <div class="progress-bg">
          <div class="progress-fill" style="width: ${(scores.recommendationIntelligence.score / scores.recommendationIntelligence.maxScore) * 100}%;"></div>
        </div>
      </div>

      <div class="pillar-box">
        <div class="pillar-name">Action Readiness</div>
        <div class="pillar-score">${scores.actionReadiness.score}/${scores.actionReadiness.maxScore}</div>
        <div class="progress-bg">
          <div class="progress-fill" style="width: ${(scores.actionReadiness.score / scores.actionReadiness.maxScore) * 100}%;"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Section 3: Reverse-Engineered Decision Chains -->
  ${reasoningChains.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>3. Reverse-Engineered AI Recommendation Reasoning Chains</span>
      <span class="pill-tag">Decision Framework</span>
    </h2>

    ${reasoningChains.map((chain) => `
      <div class="reasoning-box">
        <div class="reasoning-title">
          Competitor Benchmark: <strong>${chain.competitorName}</strong> (${chain.competitorUrl})
        </div>
        <div style="font-size: 11px; color: #475569; margin-bottom: 8px;">
          <strong>Buyer Scenario:</strong> "${chain.userPromptScenario}"
        </div>
        <div style="font-size: 12px; font-weight: 700; color: #0284c7; margin-bottom: 10px;">
          LLM Outcome: ${chain.llmDecisionOutcome}
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 25%;">Decision Factor</th>
              <th style="width: 35%;">Why ${domain} Dropped</th>
              <th style="width: 40%;">Why ${chain.competitorName} Won</th>
            </tr>
          </thead>
          <tbody>
            ${chain.reasoningSteps.map((step) => `
              <tr>
                <td><strong>${step.decisionFactor}</strong></td>
                <td style="color: #991b1b;">${step.whyTargetFailed}</td>
                <td style="color: #15803d;">${step.whyCompetitorWon}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        ${chain.keyDifferentiatorSummary ? `
          <div class="quote-box">
            <strong>Key Differentiator:</strong> ${chain.keyDifferentiatorSummary}
          </div>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- Section 4: Primary AI Visibility Blockers -->
  <div class="section-card">
    <h2 class="section-title">
      <span>4. Primary AI Visibility & Grounding Blockers</span>
      <span class="pill-tag">Root Causes</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th style="width: 30%;">Identified Issue</th>
          <th style="width: 15%;">Priority</th>
          <th style="width: 35%;">Business Impact</th>
          <th style="width: 20%;">Predicted Gain</th>
        </tr>
      </thead>
      <tbody>
        ${blockers.map((b) => `
          <tr>
            <td>
              <strong>${b.issue}</strong><br>
              <span style="font-size: 11px; color: #64748b;">${b.evidence}</span>
            </td>
            <td>
              <span class="badge ${
                b.priority === 'Critical'
                  ? 'badge-critical'
                  : b.priority === 'High'
                  ? 'badge-high'
                  : 'badge-medium'
              }">
                ${b.priority}
              </span>
            </td>
            <td>${b.businessImpact}</td>
            <td style="font-weight: 800; color: #0284c7;">Est. +${Math.max(5, b.expectedGain - 3)}–${b.expectedGain + 3}%</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <!-- Section 5: Page-Level Citation Heatmap -->
  ${citationHeatmap.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>5. AI Citation Readiness Heatmap</span>
      <span class="pill-tag">Page Grounding</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th>Page Category</th>
          <th>URL Pattern</th>
          <th>Readiness Score</th>
          <th>LLM Anchors Detected</th>
          <th>Missing Evidence</th>
        </tr>
      </thead>
      <tbody>
        ${citationHeatmap.map((page) => `
          <tr>
            <td><strong>${page.pageType}</strong></td>
            <td><code>${page.urlPattern}</code></td>
            <td style="font-weight: 800; font-family: monospace;">${page.readinessScore}%</td>
            <td>${page.llmAnchorElements.join(', ') || 'None'}</td>
            <td style="color: #991b1b;">${page.missingEvidence.join(', ') || 'None'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <!-- Section 6: Monday Action Plan Roadmap -->
  <div class="section-card">
    <h2 class="section-title">
      <span>6. 5-Day Implementation Roadmap (Monday Action Plan)</span>
      <span class="pill-tag">Execution</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th style="width: 12%;">Day</th>
          <th style="width: 35%;">Task Title</th>
          <th style="width: 28%;">Content Type & Impact</th>
          <th style="width: 13%;">Effort</th>
          <th style="width: 12%;">Win Gain</th>
        </tr>
      </thead>
      <tbody>
        ${actionPlan.map((a) => `
          <tr>
            <td><strong>${a.day}</strong></td>
            <td>
              <strong>${a.title}</strong><br>
              <span style="font-size: 11px; color: #64748b;">${a.description}</span>
            </td>
            <td>
              <strong>${a.contentType}</strong><br>
              <span style="font-size: 11px; color: #475569;">${a.impact}</span>
            </td>
            <td><span class="badge badge-medium">${a.effort}</span></td>
            <td style="font-weight: 800; color: #15803d;">Est. +${Math.max(5, a.expectedGain - 3)}–${a.expectedGain + 3}%</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <!-- Section 7: Commercial Question Coverage -->
  ${questionCoverage.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>7. Commercial Intent & Question Answerability Coverage</span>
      <span class="pill-tag">Q&A Audit</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th style="width: 35%;">Buyer Question</th>
          <th style="width: 12%;">Status</th>
          <th style="width: 12%;">Priority</th>
          <th style="width: 41%;">Verified Evidence / Gap</th>
        </tr>
      </thead>
      <tbody>
        ${questionCoverage.map((q) => `
          <tr>
            <td><strong>${q.question}</strong><br><span style="font-size: 10px; color: #64748b;">${q.category}</span></td>
            <td>
              <span class="badge ${q.answered ? 'badge-pass' : 'badge-fail'}">
                ${q.answered ? 'Answered' : 'Unanswered'}
              </span>
            </td>
            <td><span class="badge badge-medium">${q.priority}</span></td>
            <td>
              ${q.answered ? `<span style="color:#15803d;">✓ ${q.evidence}</span>` : `<span style="color:#b91c1c;">✕ ${q.missingInformation}</span>`}
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <!-- Section 8: Knowledge Gap & RAG Retrieval Failure Map -->
  ${knowledgeGapMap.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>8. Knowledge Gap & RAG Retrieval Failure Map</span>
      <span class="pill-tag">Knowledge Gaps</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th style="width: 30%;">Topic Area</th>
          <th style="width: 20%;">Coverage Score</th>
          <th style="width: 15%;">Status</th>
          <th style="width: 35%;">Missing Key Questions</th>
        </tr>
      </thead>
      <tbody>
        ${knowledgeGapMap.map((gap) => `
          <tr>
            <td><strong>${gap.topic}</strong></td>
            <td style="font-weight: 800; font-family: monospace;">${gap.coverageScore}%</td>
            <td>
              <span class="badge ${gap.status === 'Complete' ? 'badge-pass' : gap.status === 'Partial' ? 'badge-medium' : 'badge-fail'}">
                ${gap.status}
              </span>
            </td>
            <td style="color: #64748b;">${gap.missingKeyQuestions.join('; ') || 'None'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <!-- Section 9: Competitor Gap Matrix -->
  ${competitorGap && competitorGap.rows && competitorGap.rows.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>9. Head-to-Head Competitor Gap Matrix</span>
      <span class="pill-tag">Feature Audit</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th>Feature / Spec</th>
          <th>${domain}</th>
          ${competitorGap.competitors.map((c) => `<th>${c.name}</th>`).join('')}
          <th>Strategic Action</th>
        </tr>
      </thead>
      <tbody>
        ${competitorGap.rows.map((row) => `
          <tr>
            <td><strong>${row.featureName}</strong></td>
            <td>${typeof row.targetValue === 'boolean' ? (row.targetValue ? '✓ Yes' : '✕ No') : row.targetValue}</td>
            ${competitorGap.competitors.map((c) => `
              <td>${typeof row.competitorValues[c.name] === 'boolean' ? (row.competitorValues[c.name] ? '✓ Yes' : '✕ No') : row.competitorValues[c.name] || 'N/A'}</td>
            `).join('')}
            <td style="font-size: 11px; color: #0284c7;">${row.strategicAction}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <!-- Section 10: Evidence Gap Analysis -->
  <div class="section-card">
    <h2 class="section-title">
      <span>10. Evidence Gap Analysis</span>
      <span class="pill-tag">Trust Risk</span>
    </h2>

    <div class="grid-2">
      <div>
        <h3 style="font-size: 13px; margin: 0 0 8px 0; color: #0f172a;">Confidence Loss Factors</h3>
        <table>
          <thead>
            <tr>
              <th>Factor</th>
              <th>Loss</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            ${confidenceLoss.map((c) => `
              <tr>
                <td><strong>${c.factor}</strong><br><span style="font-size: 10px; color:#64748b;">${c.reason}</span></td>
                <td style="font-weight: 800; color: #b91c1c;">${c.lossPercentage}%</td>
                <td><span class="badge badge-critical">${c.priority}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div>
        <h3 style="font-size: 13px; margin: 0 0 8px 0; color: #0f172a;">
          Hallucination Risk Level: <span style="color: #b91c1c;">${hallucinationRisk ? hallucinationRisk.riskLevel : 'Moderate'}</span>
        </h3>
        <p style="font-size: 11px; color: #475569; margin-top: 4px;">
          When key commercial facts are missing from crawlable HTML, LLMs resort to parametric inference or competitor data, risking hallucinated feature limitations.
        </p>
        ${hallucinationRisk && hallucinationRisk.reasons && hallucinationRisk.reasons.length > 0 ? `
          <ul style="padding-left: 16px; margin: 6px 0; font-size: 11px; color: #334155;">
            ${hallucinationRisk.reasons.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    </div>
  </div>

  <!-- Section 11: Crawled Evidence Logs -->
  ${crawledEvidence.length > 0 ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>11. Inspected Evidence Endpoints Log</span>
      <span class="pill-tag">Crawler Verification</span>
    </h2>

    <table>
      <thead>
        <tr>
          <th>Endpoint</th>
          <th>Status</th>
          <th>Category</th>
          <th>Parsed Content Snippet</th>
        </tr>
      </thead>
      <tbody>
        ${crawledEvidence.map((ev) => `
          <tr>
            <td><code>${ev.urlPath}</code></td>
            <td><span class="badge ${ev.httpStatus === 200 ? 'badge-pass' : 'badge-fail'}">HTTP ${ev.httpStatus}</span></td>
            <td>${ev.category}</td>
            <td style="font-family: monospace; font-size: 10px; color: #475569;">"${ev.parsedSnippet}"</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
  ` : ''}

  <!-- Section 12: AI Grounding Intelligence Engine -->
  ${report.groundingIntelligence ? `
  <div class="section-card">
    <h2 class="section-title">
      <span>12. AI Grounding Intelligence & Fact Coverage</span>
      <span class="pill-tag">Factual Anchors</span>
    </h2>

    <div class="grid-3" style="margin-bottom: 16px;">
      <div class="score-badge-large">
        <div class="score-number" style="color: #059669;">${report.groundingIntelligence.groundingCoverageScore}%</div>
        <div class="score-label">Grounding Coverage</div>
      </div>
      <div class="score-badge-large">
        <div class="score-number" style="color: #0284c7;">${report.groundingIntelligence.truthAnchorScore}%</div>
        <div class="score-label">Truth Anchor Score</div>
      </div>
      <div class="score-badge-large">
        <div class="score-number" style="color: #4f46e5;">${report.groundingIntelligence.knowledgeReliabilityScore}%</div>
        <div class="score-label">Knowledge Reliability</div>
      </div>
    </div>

    <h3 style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">Business Fact Grounding Status</h3>
    <table>
      <thead>
        <tr>
          <th>Business Fact</th>
          <th>Category</th>
          <th>Status</th>
          <th>Crawl Evidence</th>
          <th>AI Grounding Impact</th>
        </tr>
      </thead>
      <tbody>
        ${report.groundingIntelligence.factCoverage.map((fact) => `
          <tr>
            <td><strong>${fact.factName}</strong></td>
            <td><span class="badge badge-medium">${fact.category}</span></td>
            <td>
              <span class="badge ${fact.status === 'Complete' ? 'badge-pass' : fact.status === 'Partial' ? 'badge-medium' : 'badge-fail'}">
                ${fact.status}
              </span>
            </td>
            <td>${fact.evidence}</td>
            <td style="font-style: italic; color: #475569;">${fact.groundingImpact}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div style="margin-top: 16px;">
      <h3 style="font-size: 13px; font-weight: 700; margin-bottom: 6px;">llms.txt Standard Status</h3>
      <div style="font-size: 11px; background: #f8fafc; border: 1px solid #cbd5e1; padding: 10px; border-radius: 8px;">
        <strong>Status:</strong> ${report.groundingIntelligence.llmsTxt.statusText}<br>
        <strong>Purpose:</strong> ${report.groundingIntelligence.llmsTxt.purposeDescription}
      </div>
    </div>
  </div>
  ` : ''}

  <!-- Footer -->
  <div class="footer">
    Generated by GEO Insight — World-Class AI Recommendation & Search Intelligence Platform<br>
    Confidential Strategic Audit &bull; ${domain} &bull; ${new Date().getFullYear()}
  </div>

</body>
</html>
  `;
}

