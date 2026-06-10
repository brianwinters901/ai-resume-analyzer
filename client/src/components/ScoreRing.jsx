export default function ScoreRing({ score, label }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80 ? 'var(--color-success)' :
    score >= 60 ? 'var(--color-warning)' :
    'var(--color-danger)';

  return (
    <div className="score-ring" style={{ '--ring-color': color }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ring-bg" cx="60" cy="60" r={radius} />
        <circle
          className="ring-fill"
          cx="60"
          cy="60"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-value">
        <span className="score-number">{score}</span>
        <span className="score-label">{label}</span>
      </div>
    </div>
  );
}
