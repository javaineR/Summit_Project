const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: "#080d1c",
        border: "1px solid #1a2744",
        borderRadius: 4,
        padding: "10px 14px",
        fontSize: 11,
      }}
    >
      <div
        style={{
          color: "#4a6a96",
          marginBottom: 4,
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || "#f59e0b" }}>
          {p.name}: {p.value}
          {typeof p.value === "number" && p.value < 2 ? "" : ""}
        </div>
      ))}
    </div>
  );
};

export default CustomTooltip;

