export default function InputPanel({
  resume,
  jobDescription,
  onResumeChange,
  onJobChange,
  onAnalyze,
  onLoadSamples,
  loading,
}) {
  const canSubmit = resume.trim() && jobDescription.trim() && !loading;

  return (
    <div className="input-panel card">
      <div className="panel-header">
        <h2>Input</h2>
        <button type="button" className="btn-ghost" onClick={onLoadSamples}>
          Load sample data
        </button>
      </div>

      <div className="input-grid">
        <div className="input-group">
          <label htmlFor="resume">
            Resume
            <span className="char-count">{resume.length.toLocaleString()} chars</span>
          </label>
          <textarea
            id="resume"
            placeholder="Paste your resume text here…"
            value={resume}
            onChange={(e) => onResumeChange(e.target.value)}
            rows={14}
          />
        </div>

        <div className="input-group">
          <label htmlFor="job">
            Job Description
            <span className="char-count">{jobDescription.length.toLocaleString()} chars</span>
          </label>
          <textarea
            id="job"
            placeholder="Paste the job description here…"
            value={jobDescription}
            onChange={(e) => onJobChange(e.target.value)}
            rows={14}
          />
        </div>
      </div>

      <div className="panel-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={onAnalyze}
          disabled={!canSubmit}
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Analyzing…
            </>
          ) : (
            'Analyze Match'
          )}
        </button>
      </div>
    </div>
  );
}
