# Architecture Decision Log (ADR)

## ADR-001: Express + Vite Full-Stack Integration
- **Context**: Need a unified Node/TypeScript environment supporting server-side Gemini calls without exposing API keys to the browser.
- **Decision**: Adopt Express server with Vite middleware mode in development and bundled `dist/server.cjs` for production.
- **Consequence**: Secure server-side execution with fast client rendering and zero key exposure.

## ADR-002: Deterministic Hybrid AI Engine
- **Context**: Network latency or missing API keys could stall report generation.
- **Decision**: Combine Cheerio-based deterministic web extraction with Gemini 3.6 Flash reasoning synthesis. Fallback seamlessly if API limits are hit.
- **Consequence**: Guarantee 100% analysis completion rate under all network conditions.

## ADR-003: No Client-Side API Key Storage
- **Context**: Security requirements dictate hiding all AI keys.
- **Decision**: Store `GEMINI_API_KEY` strictly in server process environment (`process.env.GEMINI_API_KEY`).
- **Consequence**: Complete prevention of key leakage.
