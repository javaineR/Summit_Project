import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import CustomTooltip from "../components/charts/CustomTooltip";
import { trendData, featureImportance } from "../data/mockData";

export default function AnalyticsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Analytics & Insights</h1>
        <p>HISTORICAL DELAY PATTERNS AND FEATURE IMPORTANCE ANALYSIS</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Monthly Delay Rate vs Volume</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="#3b82f6"
                    stopOpacity={0.15}
                  />
                  <stop
                    offset="95%"
                    stopColor="#3b82f6"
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
                yAxisId="left"
                tick={{
                  fill: "#2e4a72",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{
                  fill: "#2e4a72",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="volume"
                stroke="#3b82f6"
                strokeWidth={1.5}
                fill="url(#volGrad)"
                name="Volume"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="rate"
                stroke="#f59e0b"
                strokeWidth={2.5}
                dot={{ fill: "#f59e0b", r: 3 }}
                name="Delay %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-title">
            Global Feature Importance (Mean |SHAP|)
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#0d1828"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{
                  fill: "#2e4a72",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="feature"
                width={140}
                tick={{
                  fill: "#4a6a96",
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="shap" name="SHAP Value" radius={[0, 3, 3, 0]}>
                {featureImportance.map((_, i) => (
                  <Cell
                    key={i}
                    fill={`rgba(245,158,11,${1 - i * 0.1})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <div className="card-title">Delay by Route (Top 5)</div>
          {[
            ["MBJ → KIN", 31],
            ["KIN → OCJ", 27],
            ["OCJ → NGL", 24],
            ["NGL → MBJ", 19],
            ["KIN → MBJ", 14],
          ].map(([route, pct]) => (
            <div key={route} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  marginBottom: 4,
                }}
              >
                <span style={{ color: "#4a6a96" }}>{route}</span>
                <span style={{ color: "#f59e0b" }}>{pct}%</span>
              </div>
              <div
                style={{
                  height: 6,
                  background: "#0d1828",
                  borderRadius: 3,
                }}
              >
                <div
                  style={{
                    width: `${pct * 3}%`,
                    height: "100%",
                    background: `rgba(245,158,11,${
                      0.4 + pct / 100
                    })`,
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">Delay by Day of Week</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart
              data={[
                { day: "Mon", rate: 22 },
                { day: "Tue", rate: 18 },
                { day: "Wed", rate: 24 },
                { day: "Thu", rate: 19 },
                { day: "Fri", rate: 33 },
                { day: "Sat", rate: 28 },
                { day: "Sun", rate: 15 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#0d1828" />
              <XAxis
                dataKey="day"
                tick={{ fill: "#2e4a72", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#2e4a72", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="rate"
                name="Delay Rate %"
                radius={[3, 3, 0, 0]}
              >
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (_, i) => (
                    <Cell
                      key={i}
                      fill={i === 4 ? "#ef4444" : "#1e3a5f"}
                    />
                  )
                )}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div
            style={{
              fontSize: 10,
              color: "#2e4a72",
              marginTop: 8,
              textAlign: "center",
            }}
          >
            Friday shows highest delay rate (33%) — peak demand surge
          </div>
        </div>

        <div className="card">
          <div className="card-title">Cohort Benchmark</div>
          <div
            style={{
              fontSize: 11,
              color: "#2e4a72",
              marginBottom: 12,
            }}
          >
            MBJ→KIN, TRK-class, Heavy Traffic
          </div>
          {[
            ["This Shipment", 73, "#ef4444"],
            ["Route Average", 31, "#f59e0b"],
            ["Fleet Average", 27, "#3b82f6"],
            ["Best in Class", 14, "#10b981"],
          ].map(([label, val, color]) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 100,
                  fontSize: 10,
                  color: "#4a6a96",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 8,
                  background: "#0d1828",
                  borderRadius: 4,
                }}
              >
                <div
                  style={{
                    width: `${val}%`,
                    height: "100%",
                    background: color,
                    borderRadius: 4,
                    opacity: 0.8,
                  }}
                />
              </div>
              <div
                style={{
                  width: 35,
                  fontSize: 11,
                  color,
                  fontWeight: 700,
                }}
              >
                {val}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

