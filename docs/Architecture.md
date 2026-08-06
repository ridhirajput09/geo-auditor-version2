# Technical Architecture & System Design

## Overview

GEO Insight is architected as a modular full-stack application. It converts raw web content into a structured **Website Knowledge Object**, applies deterministic signal scoring across 5 intelligence pillars, and leverages Gemini 3.6 Flash for deep reasoning and recommendation chain synthesis.

```
[User Input URL]
       │
       ▼
[FastAPI / Express API Router]
       │
       ▼
[Crawler Engine] ─── (HTML / Robots / Sitemap)
       │
       ▼
[Website Knowledge Object]
       │
       ├──► [Deterministic Scoring Engine] ──► (Scores 0-100 & Signals)
       │
       ├──► [Gemini Reasoning Service] ───► (LLM Decision Chains & Blockers)
       │
       ▼
[Unified Analysis Report Object]
       │
       ├──► [Interactive Dashboard UI]
       └──► [Consulting PDF Report Generator]
```

## Component Single Responsibility

1. **Crawler Engine (`backend/crawler.ts`)**:
   - Fetches target HTML, robots.txt, and sitemap.xml.
   - Extracts meta tags, heading hierarchies, schema JSON-LD, tables, links, and contact details.

2. **Scoring Engine (`backend/scoringEngine.ts`)**:
   - Calculates transparent, evidence-based scores across Discoverability, Answerability, Trust, Recommendation Intelligence, and Action Readiness.
   - Computes Confidence Loss, Citation Readiness, and Hallucination Risk.

3. **Gemini Service (`backend/geminiService.ts`)**:
   - Prompts Gemini 3.6 Flash for structured JSON outputs.
   - Generates competitor decision chains, question coverage evaluations, and 1-click Markdown copy.

4. **PDF Generator (`backend/pdfGenerator.ts`)**:
   - Generates management-consulting grade HTML representations for export.
