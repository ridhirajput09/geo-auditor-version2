# API Reference Documentation

## Base URL
`http://localhost:3000/api/v1`

---

### 1. Health Check
`GET /health`
- **Response**:
  ```json
  {
    "status": "ok",
    "timestamp": "2026-08-06T03:16:00.000Z",
    "service": "GEO Insight API",
    "geminiConfigured": true
  }
  ```

---

### 2. Analyze Website
`POST /analyze`
- **Request Body**:
  ```json
  {
    "url": "https://example.com",
    "competitorUrls": ["https://competitor.com"]
  }
  ```
- **Response**: Returns full `AnalysisReport` object containing scores, signals, blockers, reasoning chains, question coverage, action plan, and content suggestions.

---

### 3. Get Report
`GET /report/:id`
- **Response**: Retrieves `AnalysisReport` by ID.

---

### 4. Export PDF HTML
`POST /export/pdf`
- **Request Body**: `{ "reportId": "rep_123..." }`
- **Response**: Raw HTML report document formatted for printing/PDF.

---

### 5. Generate AI Content
`POST /generate-content`
- **Request Body**:
  ```json
  {
    "domain": "example.com",
    "contentType": "Pricing Page"
  }
  ```
- **Response**: `{ "contentMarkdown": "# Pricing & Plans..." }`
