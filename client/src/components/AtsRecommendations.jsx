const SEVERITY_ICONS = {
  success: '✓',
  info: 'i',
  warning: '!',
};

export default function AtsRecommendations({ items }) {
  return (
    <div className="ats-recommendations card">
      <h3>ATS Recommendations</h3>
      <ul className="ats-list">
        {(items || []).map((item, i) => (
          <li key={i} className={`ats-item severity-${item.severity}`}>
            <span className="ats-icon" aria-hidden="true">
              {SEVERITY_ICONS[item.severity] || 'i'}
            </span>
            <div className="ats-content">
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
