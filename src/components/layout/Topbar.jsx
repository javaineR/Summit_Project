export default function Topbar({ pageConfig, time }) {
  return (
    <header className="topbar">
      <div className="topbar-title">{pageConfig.label.toUpperCase()}</div>
      <div className="topbar-right">
        <div className="alert-ticker">
          <span>⚠</span>
          <span>2 HIGH RISK SHIPMENTS ACTIVE</span>
        </div>
        <div className="topbar-time">
          {time.toLocaleTimeString("en-US", { hour12: false })}
        </div>
      </div>
    </header>
  );
}

