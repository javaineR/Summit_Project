import { useState } from "react";
import { shapData } from "../data/mockData";

export default function PredictionPage() {
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [toast, setToast] = useState(false);
  const [formData, setFormData] = useState({
    shipmentId: "SHP-8830",
    assetId: "TRK-04",
    origin: "MBJ",
    destination: "KIN",
    waitTime: "4.5",
    traffic: "Heavy",
    assetUtil: "87",
    distance: "185",
    driverExp: "3",
    weather: "Moderate",
    hubCongestion: "High",
    demandForecast: "High",
  });

  const handlePredict = () => {
    setShowResult(true);
    setStep(2);
  };

  const riskPct = 73;
  const riskColor =
    riskPct > 65 ? "#ef4444" : riskPct > 40 ? "#f59e0b" : "#10b981";
  const riskLabel =
    riskPct > 65 ? "HIGH RISK" : riskPct > 40 ? "MODERATE" : "LOW RISK";

  return (
    <div className="page">
      <div className="page-header">
        <h1>Real-Time Prediction</h1>
        <p>INPUT SHIPMENT DETAILS TO GENERATE DELAY PROBABILITY</p>
      </div>

      <div className="stepper">
        {["Shipment Details", "Conditions", "Result"].map((label, i) => (
          <div
            key={i}
            className={`step-item ${
              i === step ? "active" : i < step ? "done" : ""
            }`}
            onClick={() => i <= step && setStep(i)}
          >
            <div className="step-num">{i < step ? "✓" : i + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="card">
          <div className="card-title">Shipment Details</div>
          <div className="form-grid">
            {[
              ["Shipment ID", "shipmentId", "text"],
              ["Asset ID", "assetId", "text"],
              ["Origin Hub", "origin", "text"],
              ["Destination Hub", "destination", "text"],
              ["Route Distance (km)", "distance", "number"],
              ["Driver Experience (yrs)", "driverExp", "number"],
            ].map(([label, key, type]) => (
              <div className="form-group" key={key}>
                <label className="form-label">{label}</label>
                <input
                  className="form-input"
                  type={type}
                  value={formData[key]}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, [key]: e.target.value }))
                  }
                />
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 24,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <button
              className="btn btn-primary"
              onClick={() => setStep(1)}
            >
              Next: Conditions →
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="card">
          <div className="card-title">Operational Conditions</div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Traffic Status</label>
              <select
                className="form-select"
                value={formData.traffic}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, traffic: e.target.value }))
                }
              >
                <option>Clear</option>
                <option>Moderate</option>
                <option>Heavy</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Hub Congestion</label>
              <select
                className="form-select"
                value={formData.hubCongestion}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    hubCongestion: e.target.value,
                  }))
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Weather Index</label>
              <select
                className="form-select"
                value={formData.weather}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, weather: e.target.value }))
                }
              >
                <option>Clear</option>
                <option>Moderate</option>
                <option>Severe</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Demand Forecast</label>
              <select
                className="form-select"
                value={formData.demandForecast}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    demandForecast: e.target.value,
                  }))
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">
                Waiting Time at Hub (hrs)
              </label>
              <input
                className="form-input"
                type="number"
                step="0.1"
                value={formData.waitTime}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, waitTime: e.target.value }))
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Asset Utilization (%)</label>
              <input
                className="form-input"
                type="number"
                value={formData.assetUtil}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, assetUtil: e.target.value }))
                }
              />
            </div>
          </div>
          <div
            style={{
              marginTop: 24,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <button
              className="btn btn-ghost"
              onClick={() => setStep(0)}
            >
              ← Back
            </button>
            <button
              className="btn btn-primary"
              onClick={handlePredict}
            >
              Run Prediction →
            </button>
          </div>
        </div>
      )}

      {step === 2 && showResult && (
        <div className="grid-2">
          <div className="card">
            <div className="card-title">Delay Probability</div>
            <div className="gauge-container">
              <div className="gauge-label">
                Shipment {formData.shipmentId}
              </div>
              <div
                style={{
                  position: "relative",
                  display: "inline-block",
                }}
              >
                <svg width={200} height={120} viewBox="0 0 200 120">
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#1a2744"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke={riskColor}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={`${(riskPct / 100) * 251.2} 251.2`}
                  />
                  <text
                    x="100"
                    y="88"
                    textAnchor="middle"
                    fill={riskColor}
                    fontSize="28"
                    fontFamily="Syne, sans-serif"
                    fontWeight="800"
                  >
                    {riskPct}%
                  </text>
                  <text
                    x="100"
                    y="108"
                    textAnchor="middle"
                    fill="#2e4a72"
                    fontSize="9"
                    fontFamily="IBM Plex Mono"
                    letterSpacing="2"
                  >
                    {riskLabel}
                  </text>
                </svg>
              </div>
              <div className="gauge-subtext">
                Confidence interval: {riskPct - 7}% — {riskPct + 7}%
              </div>
              <div
                style={{
                  marginTop: 16,
                  padding: "10px 16px",
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  borderRadius: 4,
                  fontSize: 12,
                  color: "#ef4444",
                }}
              >
                ⚠ Exceeds 65% risk threshold. Rerouting recommended.
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  gap: 10,
                  justifyContent: "center",
                }}
              >
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    setToast(true);
                    setTimeout(() => setToast(false), 3000);
                  }}
                >
                  📣 Send Alert to Driver
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setStep(0);
                    setShowResult(false);
                  }}
                >
                  New Prediction
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">SHAP Feature Contributions</div>
            <div
              style={{
                fontSize: 10,
                color: "#2e4a72",
                marginBottom: 14,
                letterSpacing: 1,
              }}
            >
              <span style={{ color: "#ef4444" }}>■</span> Increases Risk
              &nbsp;&nbsp;
              <span style={{ color: "#3b82f6" }}>■</span> Decreases Risk
            </div>
            <div className="shap-bar-container">
              {shapData.map((d) => {
                const maxVal = 0.35;
                const barW = (Math.abs(d.value) / maxVal) * 120;
                return (
                  <div className="shap-row" key={d.feature}>
                    <div className="shap-feat" title={d.feature}>
                      {d.feature}
                    </div>
                    <div className="shap-bar-wrap">
                      <div
                        className={`shap-bar ${
                          d.dir === "pos" ? "shap-positive" : "shap-negative"
                        }`}
                        style={{
                          width: barW,
                          marginLeft: d.dir === "pos" ? 0 : undefined,
                        }}
                      />
                    </div>
                    <div
                      className="shap-val"
                      style={{
                        color: d.dir === "pos" ? "#ef4444" : "#3b82f6",
                      }}
                    >
                      {d.dir === "pos" ? "+" : ""}
                      {d.value.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              style={{
                marginTop: 16,
                padding: "10px 12px",
                background: "#060b18",
                borderRadius: 4,
                fontSize: 11,
                color: "#4a6a96",
                border: "1px solid #1a2744",
              }}
            >
              💡 Waiting time of 4.5 hrs is the largest risk driver, contributing
              +32% to delay probability.
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          📣 Alert dispatched to TRK-04 driver and operations team.
        </div>
      )}
    </div>
  );
}

