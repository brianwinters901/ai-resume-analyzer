# ResumeMatch AI — AI Resume Analyzer

A full-stack web application that analyzes how well a resume matches a job description. Paste your resume and a target job posting to receive a match score, skill gap analysis, keyword insights, ATS formatting recommendations, rewritten bullet points, and a prioritized action plan.

Built as a portfolio project demonstrating modern frontend design, REST API architecture, and optional OpenAI integration.

![ResumeMatch AI](https://via.placeholder.com/800x400?text=ResumeMatch+AI+Screenshot)

## Features

- **Match Score** — Visual score ring (0–100) with match label (Strong / Moderate / Needs Improvement)
- **Skill Analysis** — Side-by-side matched and missing skills extracted from the job description
- **Keyword Analysis** — Present vs. missing keywords with frequency counts and importance ratings
- **ATS Recommendations** — Formatting, section headers, keyword alignment, length, and contact info checks
- **Rewritten Bullet Points** — AI-suggested improvements to experience bullets tailored to the role
- **Action Plan** — Prioritized high/medium/low steps to improve your application
- **Demo Mode** — Works out of the box with heuristic analysis (no API key required)
- **AI Mode** — Enhanced results via OpenAI GPT-4o-mini when an API key is configured

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 6 |
| Backend | Node.js, Express 4 |
| AI | OpenAI API (gpt-4o-mini) with heuristic fallback |
| Styling | Custom CSS (DM Sans + Instrument Serif) |
| Dev Tools | concurrently, Vite dev proxy |

## Project Structure

```
ai-resume-analyzer/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── hooks/          # useAnalysis hook
│   │   └── styles/         # Global CSS
│   └── vite.config.js      # Dev proxy to backend
├── server/                 # Express API
│   └── src/
│       ├── index.js        # Server entry + routes
│       ├── analyzer.js     # Heuristic analysis engine
│       └── aiAnalyzer.js   # OpenAI integration
├── package.json            # Root scripts
└── README.md
```

## Setup

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone or navigate to the project
cd ai-resume-analyzer

# Install all dependencies (root, client, server)
npm run install:all
```

### Configuration (Optional — for AI mode)

```bash
cp server/.env.example server/.env
```

Edit `server/.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-actual-key-here
PORT=3001
```

Without an API key, the app runs in **demo mode** using built-in heuristic analysis.

### Development

```bash
npm run dev
```

This starts both servers concurrently:

- **Frontend:** http://localhost:5173 (proxies `/api` to backend)
- **Backend:** http://localhost:3001

Click **Load sample data** to try the analyzer immediately.

### Production Build

```bash
npm run build    # Build React app to client/dist
npm start        # Serve static files + API from Express
```

The production server serves the built frontend and API from a single port (default 3001).

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check; returns `{ aiEnabled: boolean }` |
| POST | `/api/analyze` | Analyze resume against job description |

**Request body:**

```json
{
  "resume": "Your resume text…",
  "jobDescription": "Job posting text…"
}
```

**Response:** JSON object with `matchScore`, `missingSkills`, `keywordAnalysis`, `atsRecommendations`, `rewrittenBullets`, `actionPlan`, and more.

## Future AWS Deployment Plan

This section outlines a production deployment strategy on AWS, suitable for scaling beyond a local portfolio demo.

### Architecture Overview

```
User → CloudFront (CDN) → S3 (Static Frontend)
                        ↘ API Gateway → Lambda (Analyze Function) → OpenAI API
                                              ↘ Secrets Manager (API Key)
```

### Step-by-Step Plan

1. **Frontend — S3 + CloudFront**
   - Run `npm run build` to produce static assets in `client/dist`
   - Upload to an S3 bucket configured for static website hosting
   - Place CloudFront in front for HTTPS, caching, and custom domain support
   - Set error pages to redirect to `index.html` for client-side routing

2. **Backend — AWS Lambda + API Gateway**
   - Refactor the Express `/api/analyze` handler into a Lambda function (or use `@vendia/serverless-express` to wrap the existing app)
   - Create a REST API in API Gateway with `POST /analyze` and `GET /health` routes
   - Configure CORS to allow requests from the CloudFront domain

3. **Secrets — AWS Secrets Manager**
   - Store the OpenAI API key in Secrets Manager instead of environment variables in source code
   - Grant the Lambda execution role `secretsmanager:GetSecretValue` permission
   - Rotate keys on a schedule without redeploying code

4. **Infrastructure as Code — AWS CDK or Terraform**
   - Define S3, CloudFront, Lambda, API Gateway, IAM roles, and Secrets Manager in CDK/Terraform
   - Enable repeatable deployments across dev/staging/prod environments

5. **CI/CD — GitHub Actions**
   - On push to `main`: lint, build frontend, deploy to S3, invalidate CloudFront cache
   - Package and deploy Lambda via `aws lambda update-function-code`
   - Use OIDC for keyless AWS authentication from GitHub

6. **Monitoring & Observability**
   - CloudWatch Logs for Lambda execution logs
   - CloudWatch Alarms on Lambda errors and API Gateway 5xx rates
   - Optional: AWS X-Ray for request tracing

7. **Cost Optimization**
   - Lambda free tier covers moderate portfolio traffic
   - S3 + CloudFront costs are minimal for static assets
   - Consider API Gateway caching for repeated identical analyses

### Estimated Monthly Cost (Low Traffic)

| Service | Estimated Cost |
|---------|---------------|
| S3 + CloudFront | ~$1–5 |
| Lambda + API Gateway | ~$0–5 (free tier) |
| Secrets Manager | ~$0.40/secret |
| OpenAI API | Usage-based |

## License

MIT — free to use and modify for portfolio and learning purposes.
