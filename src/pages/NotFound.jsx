import { Link } from "react-router-dom";

function NotFound() {
  const container = {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: "24px",
    background: "#f8fafc",
    color: "#0f172a",
  };

  const card = {
    maxWidth: "600px",
    textAlign: "center",
    padding: "42px 30px",
    borderRadius: "28px",
    background: "#ffffff",
    boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)",
  };

  const title = {
    margin: "0 0 18px",
    fontSize: "clamp(2rem, 3vw, 3rem)",
    fontWeight: 800,
  };

  const button = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "24px",
    padding: "14px 24px",
    borderRadius: "999px",
    background: "#1e40af",
    color: "white",
    textDecoration: "none",
    fontWeight: 700,
  };

  return (
    <div style={container}>
      <div style={card}>
        <p style={{ margin: 0, color: "#f59e0b", fontWeight: 700 }}>404</p>
        <h1 style={title}>Page not found</h1>
        <p style={{ color: "#475569", lineHeight: 1.85 }}>
          The page you’re looking for does not exist, or it may have moved. Return to the storefront to continue shopping.
        </p>
        <Link to="/" style={button}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
