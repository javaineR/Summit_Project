import { useState } from "react";

export default function SimulatorPage() {
  const [waitTime, setWaitTime] = useState(4.5);
  const [traffic, setTraffic] = useState(2);
  const [assetUtil, setAssetUtil] = useState(87);
  const [hubCong, setHubCong] = useState(3);

  const baseRisk = 73;
  const calcRisk = Math.max(
    5,
    Math.min(
      97,
      Math.round(
        (waitTime / 6) * 35 +
          (traffic / 3) * 25 +
          (assetUtil / 100) * 15 +
          (hubCong / 5) * 10 +
          8
      )
    )
  );

  const improved = calcRisk < baseRisk;
  const delta = calcRisk - baseRisk;

  const trafficLabels = ["", "Clear", "Moderate", "Heavy"];

  return (
    <div className="page">
      <div className="page-header">
        <h1>What-If Simulator</h1>
        <p>ADJUST OPERATIONAL PARAMETERS AND SEE REAL-TIME IMPACT ON DELAY RISK</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Adjust Parameters</div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Waiting Time at Hub</span>
              <span className="slider-val">{waitTime.toFixed(1)} hrs</span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="0.1"
              value={waitTime}
              onChange={(e) => setWaitTime(+e.target.value)}
            />
            <div style={{ fontSize: 10, color: "#1e3a5f", marginTop: 4 }}>
              0 = no wait · 8 = maximum hub delay
            </div>
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Traffic Severity</span>
              <span className="slider-val">{trafficLabels[traffic]}</span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={traffic}
              onChange={(e) => setTraffic(+e.target.value)}
            />
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Asset Utilization</span>
              <span className="slider-val">{assetUtil}%</span>
            </div>
            <input
              type="range"
              min="40"
              max="100"
              step="1"
              value={assetUtil}
              onChange={(e) => setAssetUtil(+e.target.value)}
            />
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Hub Congestion Level</span>
              <span className="slider-val">{hubCong}/5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={hubCong}
              onChange={(e) => setHubCong(+e.target.value)}
            />
          </div>

          <button
            className="btn btn-ghost"
            style={{ width: "100%", marginTop: 8 }}
            onClick={() => {
              setWaitTime(4.5);
              setTraffic(2);
              setAssetUtil(87);
              setHubCong(3);
            }}
          >
            ↺ Reset to Baseline
          </button>
        </div>

        <div className="card">
          <div className="card-title">Impact Comparison</div>
          <div className="compare-panel">
            <div className={`compare-card ${improved ? "" : "worse"}`}>
              <div className="compare-label">Baseline</div>
              <div className="compare-val" style={{ color: "#ef4444" }}>
                {baseRisk}%
              </div>
              <div
                style={{ fontSize: 10, color: "#2e4a72", marginTop: 6 }}
              >
                Current conditions
              </div>
            </div>
            <div className="compare-arrow">
              <div style={{ fontSize: 28 }}>{improved ? "→" : "→"}</div>
              <div
                style={{
                  fontSize: 12,
                  color: improved ? "#10b981" : "#ef4444",
                  fontWeight: 700,
                  marginTop: 4,
                }}
              >
                {delta > 0 ? `+${delta}%` : `${delta}%`}
              </div>
            </div>
            <div className={`compare-card ${improved ? "better" : "worse"}`}>
              <div className="compare-label">Simulated</div>
              <div
                className="compare-val"
                style={{ color: improved ? "#10b981" : "#ef4444" }}
              >
                {calcRisk}%
              </div>
              <div
                style={{ fontSize: 10, color: "#2e4a72", marginTop: 6 }}
              >
                Adjusted scenario
              </div>
            </div>
          </div>

          <hr className="divider" />

          <div style={{ marginBottom: 12 }}>
            <div className="card-title" style={{ marginBottom: 12 }}>
              Risk Change Breakdown
            </div>
            {[
              ["Wait Time", ((waitTime - 4.5) / 6) * 35, "Waiting Time reduction"],
              ["Traffic", ((traffic - 2) / 3) * 25, "Route optimization"],
              ["Asset Util.", ((assetUtil - 87) / 100) * 15, "Fleet management"],
              ["Hub Cong.", ((hubCong - 3) / 5) * 10, "Hub scheduling"],
            ].map(([label, impact]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                  fontSize: 11,
                }}
              >
                <div style={{ width: 80, color: "#4a6a96" }}>{label}</div>
                <div
                  style={{
                    flex: 1,
                    height: 4,
                    background: "#0d1828",
                    borderRadius: 2,
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 2,
                      background: impact > 0 ? "#ef4444" : "#10b981",
                      width: `${Math.min(100, Math.abs(impact) * 3)}%`,
                      opacity: 0.7,
                    }}
                  />
                </div>
                <div
                  style={{
                    width: 50,
                    textAlign: "right",
                    color: impact > 0 ? "#ef4444" : "#10b981",
                  }}
                >
                  {impact > 0 ? "+" : ""}
                  {impact.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>

          {improved && calcRisk < 65 && (
            <div
              style={{
                padding: "10px 14px",
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: 4,
                fontSize: 11,
                color: "#10b981",
              }}
            >
              ✓ Scenario moves shipment below 65% risk threshold. These conditions
              are safe to proceed.
            </div>
          )}

          <div style={{ marginTop: 16 }}>
            <button className="btn btn-primary" style={{ width: "100%" }}>
              Apply Scenario as Recommendation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

