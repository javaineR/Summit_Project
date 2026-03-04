import { useState } from "react";
import { batchResults } from "../data/mockData";

export default function BatchPage() {
  const [uploaded, setUploaded] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [filter, setFilter] = useState("ALL");

  const filtered =
    filter === "ALL"
      ? batchResults
      : batchResults.filter((r) => r.label === filter);
  const highCount = batchResults.filter((r) => r.label === "HIGH").length;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Batch Prediction</h1>
        <p>UPLOAD CSV TO SCORE MULTIPLE SHIPMENTS SIMULTANEOUSLY</p>
      </div>

      {!uploaded ? (
        <div className="card" style={{ maxWidth: 600, margin: "0 auto" }}>
          <div
            className={`upload-zone ${dragOver ? "dragover" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              setUploaded(true);
            }}
            onClick={() => setUploaded(true)}
          >
            <div className="upload-icon">📂</div>
            <div className="upload-text">
              Drop your shipments CSV here or click to browse
            </div>
            <div className="upload-sub">
              Supports .csv files up to 10MB — max 10,000 rows
            </div>
            <div style={{ marginTop: 20 }}>
              <span className="tag">asset_id</span>
              <span className="tag">origin</span>
              <span className="tag">destination</span>
              <span className="tag">wait_time</span>
              <span className="tag">traffic</span>
            </div>
          </div>
          <div style={{ marginTop: 16, textAlign: "center" }}>
            <button className="btn btn-ghost" style={{ fontSize: 11 }}>
              ↓ Download Template CSV
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid-4" style={{ marginBottom: 20 }}>
            <div className="kpi-card blue">
              <div className="kpi-label">Total Shipments</div>
              <div className="kpi-value">{batchResults.length}</div>
            </div>
            <div className="kpi-card red">
              <div className="kpi-label">High Risk</div>
              <div
                className="kpi-value"
                style={{ color: "#ef4444" }}
              >
                {highCount}
              </div>
              <div className="kpi-sub">
                {Math.round((highCount / batchResults.length) * 100)}% of
                batch
              </div>
            </div>
            <div className="kpi-card amber">
              <div className="kpi-label">Medium Risk</div>
              <div
                className="kpi-value"
                style={{ color: "#f59e0b" }}
              >
                {batchResults.filter((r) => r.label === "MED").length}
              </div>
            </div>
            <div className="kpi-card green">
              <div className="kpi-label">Low Risk</div>
              <div
                className="kpi-value"
                style={{ color: "#10b981" }}
              >
                {batchResults.filter((r) => r.label === "LOW").length}
              </div>
            </div>
          </div>

          <div className="card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <div className="card-title" style={{ margin: 0 }}>
                Prediction Results
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["ALL", "HIGH", "MED", "LOW"].map((f) => (
                  <button
                    key={f}
                    className={`btn ${
                      filter === f ? "btn-primary" : "btn-ghost"
                    }`}
                    style={{ padding: "4px 14px", fontSize: 10 }}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
                <button
                  className="btn btn-success"
                  style={{ marginLeft: 8 }}
                >
                  ↓ Export CSV
                </button>
              </div>
            </div>
            <table className="risk-table">
              <thead>
                <tr>
                  <th>Shipment ID</th>
                  <th>Route</th>
                  <th>Wait Time</th>
                  <th>Traffic</th>
                  <th>Delay Prob.</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td style={{ color: "#9ab8e0" }}>{r.id}</td>
                    <td>
                      {r.origin} → {r.dest}
                    </td>
                    <td>{r.waitTime} hrs</td>
                    <td>{r.traffic}</td>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 60,
                            height: 4,
                            background: "#1a2744",
                            borderRadius: 2,
                          }}
                        >
                          <div
                            style={{
                              width: `${r.prob * 100}%`,
                              height: "100%",
                              borderRadius: 2,
                              background:
                                r.label === "HIGH"
                                  ? "#ef4444"
                                  : r.label === "MED"
                                  ? "#f59e0b"
                                  : "#10b981",
                            }}
                          />
                        </div>
                        <span>{Math.round(r.prob * 100)}%</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`risk-pill ${
                          r.label === "HIGH"
                            ? "risk-high"
                            : r.label === "MED"
                            ? "risk-med"
                            : "risk-low"
                        }`}
                      >
                        {r.label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 16 }}>
            <button
              className="btn btn-ghost"
              onClick={() => setUploaded(false)}
            >
              ↑ Upload New File
            </button>
          </div>
        </>
      )}
    </div>
  );
}

