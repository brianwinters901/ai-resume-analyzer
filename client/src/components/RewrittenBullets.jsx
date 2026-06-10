export default function RewrittenBullets({ bullets }) {
  return (
    <div className="rewritten-bullets card">
      <h3>Suggested Bullet Rewrites</h3>
      <p className="section-desc">
        Stronger versions of your experience bullets, tailored to the job description.
      </p>
      <ol className="bullet-list">
        {(bullets || []).map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
      </ol>
    </div>
  );
}
