export default function Sidebar({ page, pages, navGroups, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-tag">LOGISTICS AI</div>
        <div className="logo-name">
          DELAY<span>GUARD</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="nav-section-label">{group.label}</div>
            {group.items.map((key) => (
              <div
                key={key}
                className={`nav-item ${page === key ? "active" : ""}`}
                onClick={() => onNavigate(key)}
              >
                <span className="nav-icon">{pages[key].icon}</span>
                <span>{pages[key].label}</span>
              </div>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div>
          <span className="status-dot" />
          Model v2.4 — Active
        </div>
        <div style={{ marginTop: 4 }}>XGBoost · 18k samples</div>
      </div>
    </aside>
  );
}

