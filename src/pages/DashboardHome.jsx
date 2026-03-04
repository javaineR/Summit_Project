import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import CustomTooltip from "../components/charts/CustomTooltip";
import { trendData, recentShipments } from "../data/mockData";

export default function DashboardHome({ onNavigate }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const alerts = [
    "SHP-8821 flagged HIGH RISK — MBJ→KIN",
    "SHP-8820 elevated risk — KIN→OCJ",
    "Model drift alert: 3 features out of range",
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Operations Overview</h1>
        <p>
          REAL-TIME LOGISTICS INTELLIGENCE —{" "}
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* KPI tiles */}
      <div className="grid-4">
        <div className="kpi-card amber">
          <div className="kpi-label">Active Shipments</div>
          <div className="kpi-value">247</div>
          <div className="kpi-sub">+12 since yesterday</div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-label">At-Risk Shipments</div>
          <div className="kpi-value" style={{ color: "#ef4444" }}>
            38
            <span style={{ fontSize: 18, color: "#4a6a96" }}>/247</span>
          </div>
          <div className="kpi-sub">
            <span className="kpi-badge badge-up">▲ 4 new</span> last 2 hrs
          </div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-label">On-Time Rate (30d)</div>
          <div className="kpi-value" style={{ color: "#10b981" }}>
            82<span style={{ fontSize: 20 }}>%</span>
          </div>
          <div className="kpi-sub">
            <span className="kpi-badge badge-down">▼ 3% vs last month</span>
          </div>
        </div>
        <div className="kpi-card blue">
          <div className="kpi-label">Avg Delay Probability</div>
          <div className="kpi-value" style={{ color: "#3b82f6" }}>
            27<span style={{ fontSize: 20 }}>%</span>
          </div>
          <div className="kpi-sub">
            Across active fleet{" "}
            <span className="kpi-badge badge-neutral">Model v2.4</span>
          </div>
        </div>
      </div>

      {/* Live alert bar */}
      <div
        style={{
          background: "rgba(239,68,68,0.05)",
          border: "1px solid rgba(239,68,68,0.15)",
          borderRadius: 6,
          padding: "10px 20px",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 12,
        }}
      >
        <span
          style={{
            color: "#ef4444",
            fontWeight: 700,
            letterSpacing: 1,
            fontSize: 10,
          }}
        >
          ⚠ LIVE ALERT
        </span>
        <span style={{ color: "#7a9abf", flex: 1 }}>
          {alerts[tick % alerts.length]}
        </span>
        <button
          className="btn btn-danger"
          style={{ padding: "4px 12px", fontSize: 10 }}
          onClick={() => onNavigate("prediction")}
        >
          REVIEW →
        </button>
      </div>

      <div className="grid-2-3">
        {/* Trend chart */}
        <div className="card">
          <div className="card-title">Delay Rate Trend — 8 Months</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="#f59e0b"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="95%"
                    stopColor="#f59e0b"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#0d1828" />
              <XAxis
                dataKey="month"
                tick={{
                  fill: "#2e4a72",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{
                  fill: "#2e4a72",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#rateGrad)"
                name="Delay Rate %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent shipments */}
        <div className="card">
          <div className="card-title">Recent High-Risk Shipments</div>
          <table className="risk-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Route</th>
                <th>Risk</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>
              {recentShipments.map((s) => (
                <tr key={s.id}>
                  <td style={{ color: "#9ab8e0" }}>{s.id}</td>
                  <td>{s.route}</td>
                  <td>
                    <span
                      className={`risk-pill ${
                        s.status === "HIGH"
                          ? "risk-high"
                          : s.status === "MED"
                          ? "risk-med"
                          : "risk-low"
                      }`}
                    >
                      {s.risk}%
                    </span>
                  </td>
                  <td style={{ fontSize: 10, color: "#2e4a72" }}>{s.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid-3">
        <div className="card card-sm">
          <div className="card-title">Top Delay Reasons</div>
          {[
            ["Waiting Time Overrun", 34],
            ["Heavy Traffic", 28],
            ["Asset Breakdown", 18],
            ["Hub Congestion", 12],
            ["Weather Events", 8],
          ].map(([reason, pct]) => (
            <div key={reason} style={{ marginBottom: 10 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  marginBottom: 4,
                }}
              >
                <span style={{ color: "#4a6a96" }}>{reason}</span>
                <span style={{ color: "#f59e0b" }}>{pct}%</span>
              </div>
              <div
                style={{
                  height: 4,
                  background: "#0d1828",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    background: "#f59e0b",
                    borderRadius: 2,
                    opacity: 0.7,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="card card-sm">
          <div className="card-title">Fleet Status</div>
          {[
            ["Active", 247, "#10b981"],
            ["Delayed", 38, "#ef4444"],
            ["In Maintenance", 14, "#f59e0b"],
            ["Idle", 21, "#3b82f6"],
          ].map(([label, n, color]) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #0d1828",
                fontSize: 12,
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#4a6a96",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: color,
                    display: "inline-block",
                  }}
                />
                {label}
              </span>
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  color,
                }}
              >
                {n}
              </span>
            </div>
          ))}
        </div>

        <div className="card card-sm">
          <div className="card-title">Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={() => onNavigate("prediction")}
            >
              + New Prediction
            </button>
            <button
              className="btn btn-ghost"
              style={{ width: "100%" }}
              onClick={() => onNavigate("batch")}
            >
              ↑ Batch Upload
            </button>
            <button
              className="btn btn-ghost"
              style={{ width: "100%" }}
              onClick={() => onNavigate("simulator")}
            >
              ⟳ Run Simulation
            </button>
            <button
              className="btn btn-success"
              style={{ width: "100%" }}
              onClick={() => onNavigate("health")}
            >
              ◉ Model Health
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

