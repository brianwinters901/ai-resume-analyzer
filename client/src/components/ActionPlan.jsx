export default function ActionPlan({ steps }) {
  return (
    <div className="action-plan card">
      <h3>Action Plan</h3>
      <p className="section-desc">Prioritized steps to improve your match score.</p>
      <ol className="action-list">
        {(steps || []).map((step, i) => (
          <li key={i} className={`action-item priority-${step.priority}`}>
            <span className="action-number">{i + 1}</span>
            <div className="action-content">
              <div className="action-header">
                <strong>{step.title}</strong>
                <span className={`priority-badge priority-${step.priority}`}>
                  {step.priority}
                </span>
              </div>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
