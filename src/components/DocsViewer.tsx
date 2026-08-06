import React, { useState } from 'react';
import { BookOpen, FileText, ArrowLeft, Shield, Sparkles } from 'lucide-react';

export const DocsViewer: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'methodology' | 'usp' | 'api'>('architecture');

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center space-x-1.5 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Analyzer</span>
        </button>

        <div className="flex items-center space-x-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
          <BookOpen className="w-4 h-4" />
          <span>GEO Insight System Documentation</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'architecture'
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Technical Architecture
        </button>

        <button
          onClick={() => setActiveTab('methodology')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'methodology'
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Scoring Methodology
        </button>

        <button
          onClick={() => setActiveTab('usp')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'usp'
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Unique Value Proposition (USP)
        </button>

        <button
          onClick={() => setActiveTab('api')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'api'
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          API Reference
        </button>
      </div>

      {/* Content Panels */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        
        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              System Architecture & Full-Stack Integration
            </h3>
            <p>
              GEO Insight operates on a modern full-stack TypeScript architecture built with Express.js backend API routes and React 19 frontend.
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li><strong>Crawler Engine (`backend/crawler.ts`)</strong>: Fast cheerio-based DOM scraping, parsing JSON-LD schema, headings, tables, links, robots.txt, and sitemaps.</li>
              <li><strong>Deterministic Scoring Engine (`backend/scoringEngine.ts`)</strong>: 100-point transparent scoring model without black-box metrics.</li>
              <li><strong>Gemini 3.6 Flash Intelligence (`backend/geminiService.ts`)</strong>: High-speed server-side RAG evaluation, competitor decision chains, and 1-click Markdown copy generation.</li>
              <li><strong>Consulting PDF Generator (`backend/pdfGenerator.ts`)</strong>: Management-consulting grade HTML template rendering.</li>
            </ul>
          </div>
        )}

        {activeTab === 'methodology' && (
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              100-Point Transparent Scoring Model
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="font-bold text-sky-600 dark:text-sky-400 block mb-1">Discoverability (20 Points)</span>
                Robots.txt AI crawlers (+5), Sitemap.xml (+4), JSON-LD Schema (+5), Meta tags (+6).
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">Answerability (25 Points)</span>
                Pricing table (+7), FAQ section (+6), Comparison pages (+5), HTML tables (+4), Hierarchy (+3).
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="font-bold text-purple-600 dark:text-purple-400 block mb-1">Trust & E-E-A-T (20 Points)</span>
                Leadership (+4), Contact info (+4), SOC2/GDPR (+4), Case studies (+4), Legal (+4).
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">Rec Intelligence (25 Points)</span>
                Pricing+FAQ (+7), Competitor positioning (+6), Schema entity (+6), RAG density (+6).
              </div>
            </div>
          </div>
        )}

        {activeTab === 'usp' && (
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Core Differentiators vs Traditional Tools
            </h3>
            <p>
              Traditional SEO tools track Google search rankings. Traditional GEO tools display raw brand visibility percentages. GEO Insight is the only platform that reverse engineers <strong>why Large Language Models recommend competitors</strong> and provides a <strong>5-day execution plan</strong> to win buyer recommendation prompts.
            </p>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              REST API Endpoints v1
            </h3>
            <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 text-xs font-mono whitespace-pre-wrap">
{`POST /api/v1/analyze
Body: { "url": "https://example.com", "competitorUrls": ["https://comp.com"] }

GET /api/v1/report/:id

POST /api/v1/export/pdf
Body: { "reportId": "rep_123" }

POST /api/v1/generate-content
Body: { "domain": "example.com", "contentType": "Pricing Page" }`}
            </pre>
          </div>
        )}

      </div>

    </div>
  );
};
