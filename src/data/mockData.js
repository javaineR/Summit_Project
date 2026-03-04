export const trendData = [
  { month: "Aug", rate: 18, volume: 320 },
  { month: "Sep", rate: 22, volume: 380 },
  { month: "Oct", rate: 19, volume: 410 },
  { month: "Nov", rate: 25, volume: 390 },
  { month: "Dec", rate: 30, volume: 450 },
  { month: "Jan", rate: 26, volume: 420 },
  { month: "Feb", rate: 21, volume: 395 },
  { month: "Mar", rate: 18, volume: 370 },
];

export const featureImportance = [
  { feature: "Waiting Time (hrs)", shap: 0.38 },
  { feature: "Traffic Status", shap: 0.27 },
  { feature: "Asset Utilization %", shap: 0.21 },
  { feature: "Demand Forecast", shap: 0.16 },
  { feature: "Route Distance", shap: 0.13 },
  { feature: "Driver Experience", shap: 0.09 },
  { feature: "Weather Index", shap: 0.07 },
  { feature: "Hub Congestion", shap: 0.05 },
];

export const recentShipments = [
  { id: "SHP-8821", route: "MBJ → KIN", asset: "TRK-04", risk: 84, status: "HIGH", eta: "Today 18:30" },
  { id: "SHP-8820", route: "KIN → OCJ", asset: "VAN-11", risk: 67, status: "HIGH", eta: "Today 20:15" },
  { id: "SHP-8819", route: "MBJ → NGL", asset: "TRK-07", risk: 42, status: "MED", eta: "Tomorrow 08:00" },
  { id: "SHP-8818", route: "KIN → MBJ", asset: "TRK-02", risk: 28, status: "MED", eta: "Tomorrow 10:30" },
  { id: "SHP-8817", route: "OCJ → KIN", asset: "VAN-09", risk: 11, status: "LOW", eta: "Tomorrow 14:00" },
  { id: "SHP-8816", route: "NGL → MBJ", asset: "TRK-01", risk: 8, status: "LOW", eta: "Mar 05 09:00" },
];

export const modelHistory = [
  { week: "W1", accuracy: 0.88, auc: 0.91, precision: 0.85 },
  { week: "W2", accuracy: 0.87, auc: 0.90, precision: 0.84 },
  { week: "W3", accuracy: 0.89, auc: 0.92, precision: 0.86 },
  { week: "W4", accuracy: 0.86, auc: 0.89, precision: 0.83 },
  { week: "W5", accuracy: 0.88, auc: 0.91, precision: 0.85 },
  { week: "W6", accuracy: 0.85, auc: 0.88, precision: 0.82 },
  { week: "W7", accuracy: 0.83, auc: 0.86, precision: 0.80 },
  { week: "W8", accuracy: 0.81, auc: 0.84, precision: 0.78 },
];

export const batchResults = [
  { id: "SHP-9001", origin: "MBJ", dest: "KIN", prob: 0.78, label: "HIGH", waitTime: 5.2, traffic: "Heavy" },
  { id: "SHP-9002", origin: "KIN", dest: "OCJ", prob: 0.34, label: "LOW", waitTime: 1.1, traffic: "Moderate" },
  { id: "SHP-9003", origin: "OCJ", dest: "NGL", prob: 0.61, label: "MED", waitTime: 3.8, traffic: "Moderate" },
  { id: "SHP-9004", origin: "NGL", dest: "MBJ", prob: 0.89, label: "HIGH", waitTime: 6.5, traffic: "Heavy" },
  { id: "SHP-9005", origin: "MBJ", dest: "OCJ", prob: 0.12, label: "LOW", waitTime: 0.8, traffic: "Clear" },
  { id: "SHP-9006", origin: "KIN", dest: "MBJ", prob: 0.55, label: "MED", waitTime: 3.1, traffic: "Moderate" },
];

// SHAP data for prediction result
export const shapData = [
  { feature: "Waiting Time", value: 0.32, dir: "pos" },
  { feature: "Traffic Status", value: 0.24, dir: "pos" },
  { feature: "Asset Utilization", value: 0.18, dir: "pos" },
  { feature: "Route Distance", value: -0.11, dir: "neg" },
  { feature: "Driver Experience", value: -0.08, dir: "neg" },
  { feature: "Hub Congestion", value: 0.06, dir: "pos" },
  { feature: "Weather Index", value: -0.04, dir: "neg" },
  { feature: "Demand Forecast", value: 0.03, dir: "pos" },
];

