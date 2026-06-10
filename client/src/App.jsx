import { useState, useCallback } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import { useAnalysis } from './hooks/useAnalysis';

const SAMPLE_RESUME = `Jane Doe
Software Engineer | jane.doe@email.com | (555) 123-4567 | linkedin.com/in/janedoe

SUMMARY
Full-stack software engineer with 4 years of experience building web applications using JavaScript and React.

EXPERIENCE
Senior Software Engineer — TechCorp Inc. | 2022 – Present
• Built and maintained customer-facing React applications serving 50K+ monthly users
• Reduced API response times by 35% through query optimization and caching strategies
• Led migration from monolith to microservices architecture using Node.js and Docker
• Mentored 2 junior developers and conducted code reviews

Software Engineer — StartupXYZ | 2020 – 2022
• Developed REST APIs with Express.js and PostgreSQL for e-commerce platform
• Implemented CI/CD pipelines with GitHub Actions, reducing deployment time by 60%
• Collaborated with product and design teams in agile sprints

EDUCATION
B.S. Computer Science — State University | 2020

SKILLS
JavaScript, TypeScript, React, Node.js, PostgreSQL, Git, Docker, REST APIs, Agile`;

const SAMPLE_JOB = `Senior Full-Stack Engineer — CloudScale Technologies

We are looking for a Senior Full-Stack Engineer to join our platform team.

Requirements:
• 5+ years of experience with JavaScript/TypeScript and React
• Strong experience with Node.js, AWS, and microservices
• Experience with Kubernetes, Terraform, and CI/CD pipelines
• Knowledge of PostgreSQL and Redis
• Excellent communication and leadership skills
• Experience with GraphQL and serverless architectures (AWS Lambda)
• Bachelor's degree in Computer Science or related field

Nice to have:
• Machine learning experience
• Experience with Kafka and event-driven systems`;

export default function App() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const { analyze, result, loading, error, aiEnabled } = useAnalysis();

  const handleAnalyze = useCallback(() => {
    analyze(resume, jobDescription);
  }, [analyze, resume, jobDescription]);

  const loadSamples = () => {
    setResume(SAMPLE_RESUME);
    setJobDescription(SAMPLE_JOB);
  };

  return (
    <div className="app">
      <Header aiEnabled={aiEnabled} />
      <main className="main">
        <section className="hero">
          <div className="hero-content">
            <h1>
              Match your resume to any <em>job description</em>
            </h1>
            <p>
              Get an instant match score, ATS recommendations, keyword gaps, and
              actionable improvements — powered by AI.
            </p>
          </div>
        </section>

        <div className="workspace">
          <InputPanel
            resume={resume}
            jobDescription={jobDescription}
            onResumeChange={setResume}
            onJobChange={setJobDescription}
            onAnalyze={handleAnalyze}
            onLoadSamples={loadSamples}
            loading={loading}
          />

          {(result || error || loading) && (
            <ResultsPanel result={result} loading={loading} error={error} />
          )}
        </div>
      </main>

      <footer className="footer">
        <p>ResumeMatch AI — Portfolio Project</p>
        <p className="footer-note">Your data is processed in-session and never stored.</p>
      </footer>
    </div>
  );
}
