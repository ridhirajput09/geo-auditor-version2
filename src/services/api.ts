import { AnalysisReport, SearchQueryRankingAnalysis } from '../types/geo.js';

export async function analyzeWebsite(
  url: string,
  competitorUrls: string[] = [],
  searchQuery?: string
): Promise<AnalysisReport> {
  const response = await fetch('/api/v1/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, competitorUrls, searchQuery }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || 'Failed to complete website analysis.');
  }

  return await response.json();
}

export async function analyzeQueryApi(
  query: string,
  url?: string,
  reportId?: string,
  competitorUrls: string[] = []
): Promise<SearchQueryRankingAnalysis> {
  const response = await fetch('/api/v1/analyze-query', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, query, reportId, competitorUrls }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || 'Failed to analyze query ranking.');
  }

  return await response.json();
}

export async function generateContentApi(
  domain: string,
  contentType: string,
  targetKeywords?: string
): Promise<string> {
  const response = await fetch('/api/v1/generate-content', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ domain, contentType, targetKeywords }),
  });

  if (!response.ok) {
    throw new Error('Failed to generate AI content.');
  }

  const data = await response.json();
  return data.contentMarkdown;
}

export async function exportPdfApi(report: AnalysisReport): Promise<void> {
  const response = await fetch('/api/v1/export/pdf', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ report }),
  });

  if (!response.ok) {
    throw new Error('Failed to generate PDF report.');
  }

  const htmlText = await response.text();
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlText);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  }
}
