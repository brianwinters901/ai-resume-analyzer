import OpenAI from 'openai';

const SYSTEM_PROMPT = `You are an expert career coach and ATS (Applicant Tracking System) specialist.
Analyze the provided resume against the job description and return a JSON object with this exact structure:
{
  "matchScore": <number 0-100>,
  "matchLabel": "<Strong Match|Moderate Match|Needs Improvement>",
  "missingSkills": ["skill1", "skill2"],
  "matchedSkills": ["skill1", "skill2"],
  "keywordAnalysis": {
    "matched": [{"keyword": "string", "status": "present", "count": 1}],
    "missing": [{"keyword": "string", "status": "missing", "importance": "high|medium|low"}],
    "density": <number 0-1>
  },
  "atsRecommendations": [
    {"type": "format|sections|keywords|length|contact", "severity": "success|info|warning", "title": "string", "detail": "string"}
  ],
  "rewrittenBullets": ["improved bullet 1", "improved bullet 2"],
  "actionPlan": [
    {"priority": "high|medium|low", "title": "string", "description": "string"}
  ]
}
Be specific, actionable, and professional. Rewritten bullets should use strong action verbs and quantifiable impact where possible.
Return ONLY valid JSON, no markdown fences.`;

export async function analyzeResumeAI(resume, jobDescription, apiKey) {
  const openai = new OpenAI({ apiKey });

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `RESUME:\n${resume}\n\n---\n\nJOB DESCRIPTION:\n${jobDescription}`,
      },
    ],
    temperature: 0.4,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('Empty response from AI model');
  }

  const parsed = JSON.parse(content);
  return { ...parsed, analysisMode: 'ai' };
}
