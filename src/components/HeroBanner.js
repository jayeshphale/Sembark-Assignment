import { motion } from "framer-motion";
import { memo } from "react";

function HeroBanner({ title, subtitle, highlights = [] }) {
  const container = {
    padding: "30px 24px",
    maxWidth: "1180px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "18px",
    marginTop: "24px",
  };

  const card = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "30px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    boxShadow: "0 24px 70px rgba(15, 23, 42, 0.08)",
  };

  const titleStyle = {
    margin: 0,
    fontSize: "clamp(2rem, 3vw, 3rem)",
    lineHeight: 1.05,
    fontWeight: 800,
    color: "#0f172a",
  };

  const subtitleStyle = {
    margin: 0,
    color: "#475569",
    maxWidth: "720px",
    fontSize: "1rem",
  };

  const chip = {
    color: "#0b2340",
    fontWeight: 700,
    background: "#fef3c7",
    padding: "10px 16px",
    borderRadius: "999px",
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      style={container}
    >
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
          <div>
            <h1 style={titleStyle}>{title}</h1>
            <p style={subtitleStyle}>{subtitle}</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {highlights.map((h, i) => (
              <span key={i} style={chip}>{h}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default memo(HeroBanner);
