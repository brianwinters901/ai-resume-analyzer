const TECH_SKILLS = [
  'javascript', 'typescript', 'python', 'java', 'react', 'node', 'nodejs', 'aws',
  'docker', 'kubernetes', 'sql', 'postgresql', 'mongodb', 'graphql', 'rest', 'api',
  'git', 'ci/cd', 'agile', 'scrum', 'machine learning', 'ml', 'ai', 'data analysis',
  'excel', 'tableau', 'power bi', 'figma', 'html', 'css', 'vue', 'angular', 'next.js',
  'express', 'fastapi', 'django', 'flask', 'spring', 'terraform', 'linux', 'azure',
  'gcp', 'redis', 'kafka', 'spark', 'hadoop', 'nlp', 'deep learning', 'tensorflow',
  'pytorch', 'selenium', 'jest', 'cypress', 'leadership', 'communication', 'project management',
  'product management', 'stakeholder', 'cross-functional', 'analytics', 'seo', 'marketing',
  'salesforce', 'jira', 'confluence', 'microservices', 'serverless', 'lambda', 's3',
  'ec2', 'rds', 'cloudformation', 'devops', 'security', 'compliance', 'hipaa', 'soc2',
];

const SOFT_SKILLS = [
  'leadership', 'communication', 'teamwork', 'collaboration', 'problem solving',
  'analytical', 'detail-oriented', 'time management', 'adaptability', 'creativity',
  'mentoring', 'presentation', 'negotiation', 'critical thinking', 'initiative',
];

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s+#/.-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function extractSkills(text) {
  const lower = text.toLowerCase();
  const found = new Set();

  for (const skill of TECH_SKILLS) {
    if (lower.includes(skill)) {
      found.add(skill);
    }
  }

  for (const skill of SOFT_SKILLS) {
    if (lower.includes(skill)) {
      found.add(skill);
    }
  }

  return [...found];
}

function extractBullets(resume) {
  return resume
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^[-•*●▪]/.test(line) || /^\d+\./.test(line))
    .map((line) => line.replace(/^[-•*●▪]\s*/, '').replace(/^\d+\.\s*/, ''))
    .filter((line) => line.length > 20)
    .slice(0, 5);
}

function computeMatchScore(resumeSkills, jobSkills) {
  if (jobSkills.length === 0) return 50;
  const matched = jobSkills.filter((s) => resumeSkills.includes(s));
  const ratio = matched.length / jobSkills.length;
  return Math.min(100, Math.round(ratio * 85 + (resumeSkills.length > 5 ? 10 : 0) + 5));
}

function generateRewrittenBullets(bullets, missingSkills) {
  const skill = missingSkills[0] || 'relevant technologies';
  return bullets.map((bullet, i) => {
    const verbs = ['Led', 'Delivered', 'Optimized', 'Implemented', 'Drove'];
    const verb = verbs[i % verbs.length];
    const trimmed = bullet.replace(/^[A-Z][a-z]+\s+/i, '');
    return `${verb} ${trimmed.charAt(0).toLowerCase()}${trimmed.slice(1)}, leveraging ${skill} to improve measurable outcomes.`;
  });
}

function generateActionPlan(missingSkills, matchScore) {
  const steps = [];

  if (missingSkills.length > 0) {
    steps.push({
      priority: 'high',
      title: 'Add missing keywords',
      description: `Incorporate these job-relevant terms naturally into your experience section: ${missingSkills.slice(0, 5).join(', ')}.`,
    });
  }

  if (matchScore < 70) {
    steps.push({
      priority: 'high',
      title: 'Tailor your summary',
      description: 'Rewrite your professional summary to mirror the job title and top 3 requirements from the posting.',
    });
  }

  steps.push({
    priority: 'medium',
    title: 'Quantify achievements',
    description: 'Add metrics (%, $, time saved) to at least 3 bullet points to stand out to recruiters and ATS parsers.',
  });

  steps.push({
    priority: 'medium',
    title: 'Optimize formatting',
    description: 'Use standard section headers (Experience, Education, Skills) and avoid tables, columns, or graphics.',
  });

  steps.push({
    priority: 'low',
    title: 'Validate with a plain-text export',
    description: 'Copy your resume into a plain .txt file and confirm all content parses correctly before submitting.',
  });

  return steps;
}

export function analyzeResumeHeuristic(resume, jobDescription) {
  const resumeSkills = extractSkills(resume);
  const jobSkills = extractSkills(jobDescription);
  const missingSkills = jobSkills.filter((s) => !resumeSkills.includes(s));
  const matchedKeywords = jobSkills.filter((s) => resumeSkills.includes(s));
  const matchScore = computeMatchScore(resumeSkills, jobSkills);
  const bullets = extractBullets(resume);

  const keywordAnalysis = {
    matched: matchedKeywords.map((kw) => ({
      keyword: kw,
      status: 'present',
      count: (resume.match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')) || []).length,
    })),
    missing: missingSkills.map((kw) => ({
      keyword: kw,
      status: 'missing',
      importance: jobDescription.toLowerCase().split(kw).length - 1 > 1 ? 'high' : 'medium',
    })),
    density: matchedKeywords.length / Math.max(jobSkills.length, 1),
  };

  const atsRecommendations = [
    {
      type: 'format',
      severity: resume.includes('\t') || resume.includes('|') ? 'warning' : 'success',
      title: 'Use ATS-friendly formatting',
      detail: resume.includes('\t') || resume.includes('|')
        ? 'Detected tables or tab characters — replace with simple bullet lists.'
        : 'No obvious table/tab formatting detected. Keep using standard bullet points.',
    },
    {
      type: 'sections',
      severity: /experience|work history/i.test(resume) ? 'success' : 'warning',
      title: 'Standard section headers',
      detail: /experience|work history/i.test(resume)
        ? 'Experience section detected with recognizable header.'
        : 'Add a clearly labeled "Experience" or "Work History" section.',
    },
    {
      type: 'keywords',
      severity: missingSkills.length > 5 ? 'warning' : missingSkills.length > 0 ? 'info' : 'success',
      title: 'Keyword alignment',
      detail: missingSkills.length === 0
        ? 'Strong keyword overlap with the job description.'
        : `${missingSkills.length} job-relevant keyword(s) not found on your resume.`,
    },
    {
      type: 'length',
      severity: resume.length > 8000 ? 'warning' : 'success',
      title: 'Resume length',
      detail: resume.length > 8000
        ? 'Resume is quite long — consider trimming to 1–2 pages for most roles.'
        : 'Resume length is within a reasonable range for ATS parsing.',
    },
    {
      type: 'contact',
      severity: /@/.test(resume) ? 'success' : 'warning',
      title: 'Contact information',
      detail: /@/.test(resume)
        ? 'Email address detected — ensure phone and LinkedIn are also present.'
        : 'No email detected — include email, phone, and LinkedIn URL in the header.',
    },
  ];

  return {
    matchScore,
    matchLabel: matchScore >= 80 ? 'Strong Match' : matchScore >= 60 ? 'Moderate Match' : 'Needs Improvement',
    missingSkills: missingSkills.slice(0, 12),
    matchedSkills: matchedKeywords.slice(0, 12),
    keywordAnalysis,
    atsRecommendations,
    rewrittenBullets: generateRewrittenBullets(
      bullets.length > 0 ? bullets : ['Collaborated with cross-functional teams to deliver project milestones on schedule.'],
      missingSkills
    ),
    actionPlan: generateActionPlan(missingSkills, matchScore),
    analysisMode: 'heuristic',
  };
}
