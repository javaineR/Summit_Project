import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import CustomTooltip from "../components/charts/CustomTooltip";
import { modelHistory } from "../data/mockData";

export default function ModelHealthPage() {
  const metrics = [
    { name: "Accuracy", value: 0.81, color: "#10b981" },
    { name: "AUC-ROC", value: 0.84, color: "#3b82f6" },
    { name: "Precision", value: 0.78, color: "#f59e0b" },
    { name: "Recall", value: 0.82, color: "#10b981" },
    { name: "F1 Score", value: 0.80, color: "#9b59b6" },
  ];

  const driftFeatures = [
    { name: "Waiting Time", drift: 0.04, status: "ok" },
    { name: "Traffic Status", drift: 0.11, status: "warn" },
    { name: "Asset Utilization", drift: 0.07, status: "ok" },
    { name: "Hub Congestion", drift: 0.19, status: "crit" },
    { name: "Weather Index", drift: 0.03, status: "ok" },
    { name: "Route Distance", drift: 0.02, status: "ok" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Model Health</h1>
        <p>PERFORMANCE MONITORING AND DATA DRIFT DETECTION</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        {metrics.map((m) => (
          <div className="kpi-card" key={m.name} style={{ borderTop: "none" }}>
            <div className="kpi-label">{m.name}</div>
            <div
              className="kpi-value"
              style={{
                color:
                  m.value >= 0.85
                    ? "#10b981"
                    : m.value >= 0.75
                    ? "#f59e0b"
                    : "#ef4444",
                fontSize: 28,
              }}
            >
              {(m.value * 100).toFixed(0)}%
            </div>
            <div
              style={{
                height: 4,
                background: "#0d1828",
                borderRadius: 2,
                marginTop: 10,
              }}
            >
              <div
                style={{
                  width: `${m.value * 100}%`,
                  height: "100%",
                  background: m.color,
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Performance Over Time (8 Weeks)</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={modelHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0d1828" />
              <XAxis
                dataKey="week"
                tick={{ fill: "#2e4a72", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0.7, 1]}
                tick={{ fill: "#2e4a72", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 3, fill: "#10b981" }}
                name="Accuracy"
              />
              <Line
                type="monotone"
                dataKey="auc"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ r: 3, fill: "#3b82f6" }}
                name="AUC"
              />
              <Line
                type="monotone"
                dataKey="precision"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ r: 3, fill: "#f59e0b" }}
                name="Precision"
              />
            </LineChart>
          </ResponsiveContainer>
          <div
            style={{
              fontSize: 10,
              color: "#ef4444",
              marginTop: 8,
            }}
          >
            ⚠ Downward trend detected over last 3 weeks — consider retraining
          </div>
        </div>

        <div className="card">
          <div className="card-title">Data Drift Monitor</div>
          <div
            style={{
              marginBottom: 16,
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span className="drift-badge drift-ok">● No Drift</span>
            <span className="drift-badge drift-warn">⚠ Minor Drift</span>
            <span className="drift-badge drift-crit">⛔ Critical Drift</span>
          </div>
          {driftFeatures.map((f) => (
            <div key={f.name} className="metric-row">
              <span className="metric-name">{f.name}</span>
              <div className="metric-bar-wrap">
                <div
                  className="metric-bar"
                  style={{
                    width: `${f.drift * 500}%`,
                    background:
                      f.status === "ok"
                        ? "#10b981"
                        : f.status === "warn"
                        ? "#f59e0b"
                        : "#ef4444",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 11,
                  width: 40,
                  textAlign: "right",
                  color:
                    f.status === "ok"
                      ? "#10b981"
                      : f.status === "warn"
                      ? "#f59e0b"
                      : "#ef4444",
                }}
              >
                {f.drift.toFixed(2)}
              </span>
              <span
                className={`drift-badge drift-${f.status}`}
                style={{ padding: "2px 8px", fontSize: 9, marginLeft: 8 }}
              >
                {f.status === "ok"
                  ? "OK"
                  : f.status === "warn"
                  ? "WARN"
                  : "CRIT"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div className="card-title" style={{ marginBottom: 4 }}>
              Retraining Recommendation
            </div>
            <div
              style={{ fontSize: 12, color: "#4a6a96" }}
            >
              Hub Congestion feature has drifted significantly (PSI = 0.19).
              Accuracy has dropped 7pp over 8 weeks. Model retraining advised.
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-danger">⛔ Trigger Retrain</button>
            <button className="btn btn-ghost">View Training Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
}

