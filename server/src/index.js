import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeResumeHeuristic } from './analyzer.js';
import { analyzeResumeAI } from './aiAnalyzer.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiEnabled: Boolean(process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.startsWith('sk-your')),
  });
});

app.post('/api/analyze', async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    if (!resume?.trim() || !jobDescription?.trim()) {
      return res.status(400).json({
        error: 'Both resume and job description are required.',
      });
    }

    if (resume.length > 50000 || jobDescription.length > 50000) {
      return res.status(400).json({
        error: 'Input exceeds maximum length of 50,000 characters.',
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const useAI = apiKey && !apiKey.startsWith('sk-your');

    let result;
    if (useAI) {
      try {
        result = await analyzeResumeAI(resume, jobDescription, apiKey);
      } catch (aiError) {
        console.error('AI analysis failed, falling back to heuristic:', aiError.message);
        result = analyzeResumeHeuristic(resume, jobDescription);
        result.analysisMode = 'heuristic-fallback';
      }
    } else {
      result = analyzeResumeHeuristic(resume, jobDescription);
    }

    res.json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed. Please try again.' });
  }
});

const clientDist = path.join(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) res.status(404).json({ error: 'Not found' });
  });
});

app.listen(PORT, () => {
  console.log(`ResumeMatch AI server running on http://localhost:${PORT}`);
  console.log(
    process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.startsWith('sk-your')
      ? 'AI analysis enabled (OpenAI)'
      : 'Running in demo mode (heuristic analysis) — set OPENAI_API_KEY for AI-powered results'
  );
});
