# Project Directory Structure

```
geo-insight/
├── README.md                  # Project overview and run instructions
├── package.json               # Dependencies and scripts
├── server.ts                  # Express server entry point & Vite dev middleware
├── vite.config.ts             # Vite build configuration
├── tsconfig.json              # TypeScript compilation settings
├── docs/                      # Complete documentation suite
│   ├── API.md
│   ├── Architecture.md
│   ├── DecisionLog.md
│   ├── ProjectStructure.md
│   ├── Research.md
│   ├── ScoringMethodology.md
│   └── USP.md
├── backend/                   # Core Backend Intelligence Engine
│   ├── crawler.ts             # Web scraper & HTML knowledge extractor
│   ├── geminiService.ts       # Gemini 3.6 Flash reasoning & Q&A analysis
│   ├── pdfGenerator.ts        # Management consulting report renderer
│   └── scoringEngine.ts       # Deterministic 5-pillar scoring algorithm
└── src/                       # Frontend React 19 Application
    ├── main.tsx               # Application entry point
    ├── App.tsx                # Main view router & state engine
    ├── index.css              # Tailwind CSS styles
    ├── types/
    │   └── geo.ts             # Shared domain TypeScript interfaces
    ├── services/
    │   └── api.ts             # Backend API client
    ├── utils/
    │   └── pdfExport.ts       # PDF export helper
    └── components/            # UI Components
        ├── AIContentGeneratorModal.tsx
        ├── AIRecommendationReasoningCard.tsx
        ├── AIRecommendationSimulator.tsx
        ├── AnalysisLoading.tsx
        ├── AnalyzeForm.tsx
        ├── CitationAndHallucinationCard.tsx
        ├── CompetitorGapMatrix.tsx
        ├── Dashboard.tsx
        ├── Footer.tsx
        ├── KnowledgeGapMap.tsx
        ├── MondayActionPlan.tsx
        ├── Navbar.tsx
        ├── QuestionCoverageView.tsx
        ├── ReportViewer.tsx
        ├── SampleReports.tsx
        ├── ScoreOverview.tsx
        └── VisibilityBlockersList.tsx
```
