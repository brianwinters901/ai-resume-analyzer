export default function KeywordAnalysis({ data }) {
  if (!data) return null;

  const densityPercent = Math.round((data.density || 0) * 100);

  return (
    <div className="keyword-analysis card">
      <div className="section-header">
        <h3>Keyword Analysis</h3>
        <span className="density-badge">{densityPercent}% keyword density</span>
      </div>

      <div className="keyword-columns">
        <div className="keyword-col">
          <h4>Present ({data.matched?.length || 0})</h4>
          <ul className="keyword-list">
            {(data.matched || []).map((item) => (
              <li key={item.keyword} className="keyword-item present">
                <span className="kw-name">{item.keyword}</span>
                <span className="kw-meta">×{item.count || 1}</span>
              </li>
            ))}
            {(data.matched || []).length === 0 && (
              <li className="empty-note">No matching keywords found.</li>
            )}
          </ul>
        </div>

        <div className="keyword-col">
          <h4>Missing ({data.missing?.length || 0})</h4>
          <ul className="keyword-list">
            {(data.missing || []).map((item) => (
              <li key={item.keyword} className={`keyword-item missing importance-${item.importance}`}>
                <span className="kw-name">{item.keyword}</span>
                <span className="kw-meta">{item.importance}</span>
              </li>
            ))}
            {(data.missing || []).length === 0 && (
              <li className="empty-note">All key terms are covered.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
