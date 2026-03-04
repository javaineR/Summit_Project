import { useState, useEffect } from "react";
import Sidebar from "./src/components/layout/Sidebar";
import Topbar from "./src/components/layout/Topbar";
import DashboardHome from "./src/pages/DashboardHome";
import PredictionPage from "./src/pages/PredictionPage";
import BatchPage from "./src/pages/BatchPage";
import AnalyticsPage from "./src/pages/AnalyticsPage";
import SimulatorPage from "./src/pages/SimulatorPage";
import ModelHealthPage from "./src/pages/ModelHealthPage";

/* ─── Google Fonts ─────────────────────────────────────────────── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=IBM+Plex+Mono:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body { background: #060b18; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #0a0e1a; }
    ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 3px; }

    .dash-root {
      font-family: 'IBM Plex Mono', monospace;
      background: #060b18;
      color: #c8d8f0;
      min-height: 100vh;
      display: flex;
    }

    /* ── Sidebar ── */
    .sidebar {
      width: 220px;
      min-height: 100vh;
      background: #080d1c;
      border-right: 1px solid #1a2744;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; bottom: 0;
      z-index: 100;
    }
    .sidebar-logo {
      padding: 24px 20px 20px;
      border-bottom: 1px solid #1a2744;
    }
    .sidebar-logo .logo-tag {
      font-family: 'Syne', sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 3px;
      color: #f59e0b;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .sidebar-logo .logo-name {
      font-family: 'Syne', sans-serif;
      font-size: 18px;
      font-weight: 800;
      color: #e2f0ff;
      line-height: 1.1;
    }
    .sidebar-logo .logo-name span { color: #f59e0b; }
    .sidebar-nav { flex: 1; padding: 16px 0; }
    .nav-section-label {
      font-size: 9px;
      letter-spacing: 2.5px;
      color: #2e4a72;
      text-transform: uppercase;
      padding: 12px 20px 6px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 20px;
      cursor: pointer;
      transition: all 0.15s;
      border-left: 3px solid transparent;
      font-size: 12px;
      color: #4a6a96;
      letter-spacing: 0.5px;
    }
    .nav-item:hover { background: #0d1930; color: #9ab8e0; border-left-color: #1e3a5f; }
    .nav-item.active { background: #0d1930; color: #f59e0b; border-left-color: #f59e0b; }
    .nav-item .nav-icon { font-size: 14px; width: 18px; text-align: center; }
    .sidebar-footer {
      padding: 16px 20px;
      border-top: 1px solid #1a2744;
      font-size: 10px;
      color: #1e3a5f;
    }
    .status-dot {
      display: inline-block;
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #10b981;
      margin-right: 6px;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,100% { opacity: 1; }
      50% { opacity: 0.4; }
    }

    /* ── Main Content ── */
    .main-content {
      margin-left: 220px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .topbar {
      height: 56px;
      background: #080d1c;
      border-bottom: 1px solid #1a2744;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      position: sticky;
      top: 0;
      z-index: 50;
    }
    .topbar-title {
      font-family: 'Syne', sans-serif;
      font-size: 14px;
      font-weight: 700;
      color: #9ab8e0;
      letter-spacing: 1px;
    }
    .topbar-right { display: flex; align-items: center; gap: 20px; }
    .alert-ticker {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.3);
      border-radius: 4px;
      padding: 4px 12px;
      font-size: 11px;
      color: #ef4444;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .topbar-time {
      font-size: 11px;
      color: #2e4a72;
    }

    /* ── Page Content ── */
    .page { padding: 32px; animation: fadeIn 0.3s ease; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }

    .page-header { margin-bottom: 28px; }
    .page-header h1 {
      font-family: 'Syne', sans-serif;
      font-size: 26px;
      font-weight: 800;
      color: #e2f0ff;
      letter-spacing: -0.5px;
    }
    .page-header p { font-size: 12px; color: #3a5a84; margin-top: 4px; }

    /* ── Cards & Grids ── */
    .card {
      background: #080d1c;
      border: 1px solid #1a2744;
      border-radius: 8px;
      padding: 24px;
    }
    .card-sm { padding: 16px 20px; }
    .card-title {
      font-family: 'Syne', sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #2e4a72;
      margin-bottom: 16px;
    }

    .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 20px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; margin-bottom: 20px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
    .grid-2-3 { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 20px; }

    /* ── KPI Tiles ── */
    .kpi-card {
      background: #080d1c;
      border: 1px solid #1a2744;
      border-radius: 8px;
      padding: 20px;
      position: relative;
      overflow: hidden;
    }
    .kpi-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
    }
    .kpi-card.amber::before { background: linear-gradient(90deg, #f59e0b, transparent); }
    .kpi-card.red::before { background: linear-gradient(90deg, #ef4444, transparent); }
    .kpi-card.green::before { background: linear-gradient(90deg, #10b981, transparent); }
    .kpi-card.blue::before { background: linear-gradient(90deg, #3b82f6, transparent); }
    .kpi-label { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #2e4a72; margin-bottom: 10px; }
    .kpi-value {
      font-family: 'Syne', sans-serif;
      font-size: 34px;
      font-weight: 800;
      line-height: 1;
      color: #e2f0ff;
    }
    .kpi-sub { font-size: 11px; color: #3a5a84; margin-top: 6px; }
    .kpi-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 3px;
      font-size: 10px;
      font-weight: 600;
      margin-left: 6px;
    }
    .badge-up { background: rgba(239,68,68,0.15); color: #ef4444; }
    .badge-down { background: rgba(16,185,129,0.15); color: #10b981; }
    .badge-neutral { background: rgba(59,130,246,0.15); color: #3b82f6; }

    /* ── Risk Table ── */
    .risk-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .risk-table th {
      text-align: left;
      padding: 8px 12px;
      font-size: 9px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #2e4a72;
      border-bottom: 1px solid #1a2744;
    }
    .risk-table td {
      padding: 10px 12px;
      border-bottom: 1px solid #0d1828;
      color: #7a9abf;
    }
    .risk-table tr:hover td { background: #0a1020; color: #9ab8e0; }
    .risk-pill {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 10px;
      font-weight: 600;
    }
    .risk-high { background: rgba(239,68,68,0.15); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
    .risk-med { background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.2); }
    .risk-low { background: rgba(16,185,129,0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.2); }

    /* ── Prediction Form ── */
    .stepper { display: flex; gap: 0; margin-bottom: 32px; }
    .step-item {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: #080d1c;
      border: 1px solid #1a2744;
      font-size: 11px;
      color: #2e4a72;
      cursor: pointer;
      transition: all 0.2s;
    }
    .step-item:first-child { border-radius: 6px 0 0 6px; }
    .step-item:last-child { border-radius: 0 6px 6px 0; }
    .step-item.active { background: #0d1930; border-color: #f59e0b; color: #f59e0b; }
    .step-item.done { background: #0a1820; border-color: #10b981; color: #10b981; }
    .step-num {
      width: 22px; height: 22px;
      border-radius: 50%;
      background: #1a2744;
      display: flex; align-items: center; justify-content: center;
      font-size: 10px; font-weight: 700;
    }
    .step-item.active .step-num { background: #f59e0b; color: #060b18; }
    .step-item.done .step-num { background: #10b981; color: #060b18; }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-label { font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #2e4a72; }
    .form-input, .form-select {
      background: #060b18;
      border: 1px solid #1a2744;
      border-radius: 4px;
      padding: 10px 14px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      color: #9ab8e0;
      outline: none;
      transition: border-color 0.2s;
      width: 100%;
    }
    .form-input:focus, .form-select:focus { border-color: #f59e0b; }
    .form-select option { background: #080d1c; }

    /* ── Gauge ── */
    .gauge-container { text-align: center; padding: 20px 0; }
    .gauge-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #2e4a72; margin-bottom: 16px; }
    .gauge-value {
      font-family: 'Syne', sans-serif;
      font-size: 56px;
      font-weight: 800;
      line-height: 1;
    }
    .gauge-subtext { font-size: 12px; color: #3a5a84; margin-top: 8px; }

    /* ── SHAP ── */
    .shap-bar-container { display: flex; flex-direction: column; gap: 8px; }
    .shap-row { display: flex; align-items: center; gap: 10px; font-size: 11px; }
    .shap-feat { width: 160px; text-align: right; color: #4a6a96; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .shap-bar-wrap { flex: 1; height: 18px; background: #0d1828; border-radius: 2px; position: relative; display: flex; align-items: center; }
    .shap-bar { height: 14px; border-radius: 2px; transition: width 0.8s cubic-bezier(.4,0,.2,1); }
    .shap-positive { background: linear-gradient(90deg, #ef4444, #f87171); }
    .shap-negative { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
    .shap-val { width: 55px; font-size: 11px; color: #3a5a84; }

    /* ── Sliders ── */
    .slider-group { margin-bottom: 20px; }
    .slider-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .slider-label { font-size: 11px; color: #4a6a96; }
    .slider-val { font-size: 11px; color: #f59e0b; font-weight: 600; }
    input[type=range] {
      -webkit-appearance: none;
      width: 100%;
      height: 4px;
      background: #1a2744;
      border-radius: 2px;
      outline: none;
    }
    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 14px; height: 14px;
      border-radius: 50%;
      background: #f59e0b;
      cursor: pointer;
    }

    /* ── Buttons ── */
    .btn {
      padding: 10px 24px;
      border-radius: 4px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      cursor: pointer;
      border: none;
      transition: all 0.2s;
    }
    .btn-primary { background: #f59e0b; color: #060b18; }
    .btn-primary:hover { background: #fbbf24; transform: translateY(-1px); }
    .btn-ghost { background: transparent; color: #4a6a96; border: 1px solid #1a2744; }
    .btn-ghost:hover { border-color: #2e4a72; color: #9ab8e0; }
    .btn-danger { background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
    .btn-success { background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.2); }

    /* ── Upload Zone ── */
    .upload-zone {
      border: 2px dashed #1a2744;
      border-radius: 8px;
      padding: 48px 32px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s;
    }
    .upload-zone:hover, .upload-zone.dragover {
      border-color: #f59e0b;
      background: rgba(245,158,11,0.03);
    }
    .upload-icon { font-size: 36px; margin-bottom: 12px; }
    .upload-text { font-size: 13px; color: #4a6a96; }
    .upload-sub { font-size: 11px; color: #1e3a5f; margin-top: 6px; }

    /* ── Health Metrics ── */
    .metric-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #0d1828;
    }
    .metric-name { font-size: 12px; color: #4a6a96; }
    .metric-bar-wrap { width: 120px; height: 6px; background: #1a2744; border-radius: 3px; overflow: hidden; }
    .metric-bar { height: 100%; border-radius: 3px; transition: width 1s ease; }
    .metric-val { font-size: 13px; font-weight: 600; color: #e2f0ff; width: 50px; text-align: right; }

    /* ── Comparison Panel ── */
    .compare-panel {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 20px;
      align-items: center;
    }
    .compare-arrow { font-size: 20px; color: #2e4a72; text-align: center; }
    .compare-card {
      background: #060b18;
      border: 1px solid #1a2744;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
    }
    .compare-card.better { border-color: rgba(16,185,129,0.3); }
    .compare-card.worse { border-color: rgba(239,68,68,0.3); }
    .compare-label { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #2e4a72; margin-bottom: 12px; }
    .compare-val {
      font-family: 'Syne', sans-serif;
      font-size: 42px;
      font-weight: 800;
    }

    /* ── Drift Badge ── */
    .drift-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
    }
    .drift-ok { background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.2); }
    .drift-warn { background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.2); }
    .drift-crit { background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }

    /* ── Alert Toast ── */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #0d1930;
      border: 1px solid #f59e0b;
      border-radius: 6px;
      padding: 14px 20px;
      font-size: 12px;
      color: #f59e0b;
      z-index: 1000;
      animation: slideUp 0.3s ease;
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: none; opacity: 1; }
    }

    .divider { border: none; border-top: 1px solid #1a2744; margin: 20px 0; }

    .tag {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 3px;
      font-size: 10px;
      background: #0d1828;
      border: 1px solid #1a2744;
      color: #4a6a96;
      margin-right: 4px;
    }
  `}</style>
);

/* ─── ROOT APP ─────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  const pages = {
    dashboard: { label: "Operations Overview", icon: "◈" },
    prediction: { label: "Real-Time Prediction", icon: "⟳" },
    batch: { label: "Batch Prediction", icon: "≡" },
    analytics: { label: "Analytics & Insights", icon: "∷" },
    simulator: { label: "What-If Simulator", icon: "◎" },
    health: { label: "Model Health", icon: "♡" },
  };

  const navGroups = [
    { label: "Core", items: ["dashboard", "prediction", "batch"] },
    { label: "Analysis", items: ["analytics", "simulator"] },
    { label: "System", items: ["health"] },
  ];

  return (
    <>
      <FontLink />
      <div className="dash-root">
        <Sidebar page={page} pages={pages} navGroups={navGroups} onNavigate={setPage} />

        {/* Main */}
        <div className="main-content">
          <Topbar pageConfig={pages[page]} time={time} />

          <div style={{ flex: 1 }}>
            {page === "dashboard" && <DashboardHome onNavigate={setPage} />}
            {page === "prediction" && <PredictionPage />}
            {page === "batch" && <BatchPage />}
            {page === "analytics" && <AnalyticsPage />}
            {page === "simulator" && <SimulatorPage />}
            {page === "health" && <ModelHealthPage />}
          </div>
        </div>
      </div>
    </>
  );
}
