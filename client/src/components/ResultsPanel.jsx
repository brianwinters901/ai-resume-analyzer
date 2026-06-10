import ScoreRing from './ScoreRing';
import KeywordAnalysis from './KeywordAnalysis';
import AtsRecommendations from './AtsRecommendations';
import RewrittenBullets from './RewrittenBullets';
import ActionPlan from './ActionPlan';
import SkillsList from './SkillsList';

export default function ResultsPanel({ result, loading, error }) {
  if (loading) {
    return (
      <div className="results-panel card">
        <div className="loading-state">
          <div className="loading-pulse" />
          <p>Analyzing your resume against the job description…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-panel card">
        <div className="error-state">
          <span className="error-icon" aria-hidden="true">!</span>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="results-panel">
      <div className="results-header card">
        <div className="score-section">
          <ScoreRing score={result.matchScore} label={result.matchLabel} />
          <div className="score-meta">
            <h2>Match Analysis</h2>
            <p className="analysis-mode">
              {result.analysisMode === 'ai'
                ? 'Generated with OpenAI'
                : result.analysisMode === 'heuristic-fallback'
                  ? 'Heuristic analysis (AI unavailable)'
                  : 'Heuristic analysis (demo mode)'}
            </p>
          </div>
        </div>
      </div>

      <div className="results-grid">
        <SkillsList
          title="Matched Skills"
          skills={result.matchedSkills}
          variant="matched"
        />
        <SkillsList
          title="Missing Skills"
          skills={result.missingSkills}
          variant="missing"
        />
      </div>

      <KeywordAnalysis data={result.keywordAnalysis} />
      <AtsRecommendations items={result.atsRecommendations} />
      <RewrittenBullets bullets={result.rewrittenBullets} />
      <ActionPlan steps={result.actionPlan} />
    </div>
  );
}
