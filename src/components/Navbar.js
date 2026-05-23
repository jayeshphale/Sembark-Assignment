import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Navbar({ totalItems, onToggleCart, searchTerm, onSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 720) setMobileOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const container = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    padding: "18px 24px",
    background: "#0b2340",
    color: "#fff",
    boxShadow: scrolled ? "0 18px 44px rgba(15, 23, 42, 0.28)" : "0 8px 20px rgba(15, 23, 42, 0.08)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  };

  const logo = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
    color: "#fff",
    fontWeight: 700,
    fontSize: "1.35rem",
  };

  const badge = {
    background: "#ffd500",
    borderRadius: "999px",
    color: "#0b2340",
    padding: "4px 10px",
    fontSize: "0.8rem",
    fontWeight: 700,
  };

  const searchWrapper = {
    flex: "1 1 420px",
    maxWidth: "640px",
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: "999px",
    padding: "6px 12px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
  };

  const searchInput = {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "14px 12px",
    fontSize: "0.98rem",
    borderRadius: "999px",
  };

  const cartButton = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 18px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.22)",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
  };

  const iconStyle = {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.18)",
  };

  return (
    <nav style={container}>
      <Link to="/" style={logo}>
        <span role="img" aria-label="shop">🛍️</span>
        FlipShop
        <span style={badge}>India</span>
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div role="search" style={searchWrapper}>
          <span style={{ color: "#718096", marginRight: "10px" }}>🔎</span>
          <input
            aria-label="Search products"
            style={searchInput}
            placeholder="Search for products, brands and more"
            value={searchTerm}
            onChange={(event) => onSearch(event.target.value)}
          />
        </div>
        <button onClick={onToggleCart} style={cartButton} aria-label="Open cart">
          <span style={iconStyle}>🛒</span>
          <span style={{ marginLeft: 6 }}>Cart ({totalItems})</span>
        </button>
        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((s) => !s)}
          style={{ marginLeft: 8, background: "transparent", border: "none", color: "white", cursor: "pointer" }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        style={{ overflow: 'hidden', width: '100%' }}
      >
        <div style={{ padding: 12, display: mobileOpen ? 'block' : 'none' }}>
          <Link to="/" onClick={() => setMobileOpen(false)} style={{ color: 'white', display: 'block', padding: 8, textDecoration: 'none' }}>Home</Link>
          <button onClick={() => { setMobileOpen(false); onToggleCart(); }} style={{ color: 'white', background: 'transparent', border: 'none', padding: 8, cursor: 'pointer' }}>Cart ({totalItems})</button>
        </div>
      </motion.div>
    </nav>
  );
}

export default Navbar;
