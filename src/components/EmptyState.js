function EmptyState({ title = "Nothing here", subtitle = "Try adjusting your filters or search." }) {
  const container = {
    padding: "40px",
    borderRadius: "20px",
    background: "#ffffff",
    boxShadow: "0 12px 40px rgba(15,23,42,0.06)",
    textAlign: "center",
    color: "#475569",
  };

  const titleStyle = { margin: 0, fontSize: "1.25rem", fontWeight: 800, color: "#0f172a" };

  return (
    <div style={container}>
      <p style={titleStyle}>{title}</p>
      <p style={{ marginTop: "8px" }}>{subtitle}</p>
    </div>
  );
}

export default EmptyState;
