export default function Header({ aiEnabled }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">◈</span>
          <span className="brand-name">ResumeMatch AI</span>
        </div>
        <div className="header-meta">
          <span className={`mode-badge ${aiEnabled ? 'mode-ai' : 'mode-demo'}`}>
            {aiEnabled ? 'AI Powered' : 'Demo Mode'}
          </span>
        </div>
      </div>
    </header>
  );
}
