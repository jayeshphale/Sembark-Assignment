import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import CartSidebar from "../components/CartSidebar";
import Footer from "../components/Footer";
import { getProducts } from "../services/api";
import { formatCurrency, getFakeRating } from "../utils/format";

function ProductDetails() {
  const { id } = useParams();
  const cart = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [similar, setSimilar] = useState([]);
  useEffect(() => {
    const onKey = (e) => {
      if (!product || !product.images) return;
      if (e.key === 'ArrowRight') setSelectedImageIndex((i) => Math.min(product.images.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setSelectedImageIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setMessage("");
        const data = await getProductById(id);
        setProduct(data);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    // fetch some similar products for suggestions
    (async () => {
      try {
        const all = await getProducts();
        setSimilar(all.slice(0, 6));
      } catch (e) {
        // ignore
      }
    })();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const added = cart.addProduct(product);
    setMessage(added ? "Product added to cart." : cart.error);
  };

  const handleBuyNow = () => {
    if (!product) return;
    const added = cart.addProduct(product);
    setMessage(added ? "Ready for checkout." : cart.error);
  };

  const container = {
    minHeight: "100vh",
    padding: "24px",
    background: "#f8fafc",
    color: "#0f172a",
  };

  const content = {
    maxWidth: "1140px",
    margin: "0 auto",
    display: "grid",
    gap: "28px",
  };

  const card = {
    display: "grid",
    gap: "24px",
    padding: "30px",
    borderRadius: "28px",
    background: "#ffffff",
    boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)",
  };

  const topBar = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  };

  const imageSection = {
    width: "100%",
    borderRadius: "30px",
    overflow: "hidden",
    minHeight: "420px",
    background: "#f1f5f9",
  };

  const img = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const detailGrid = {
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: "32px",
  };

  const titleStyle = {
    margin: "0 0 14px",
    fontSize: "clamp(2rem, 2.5vw, 2.5rem)",
    lineHeight: 1.05,
    fontWeight: 800,
  };

  const priceStyle = {
    margin: "0 0 16px",
    color: "#1e3a8a",
    fontSize: "2rem",
    fontWeight: 800,
  };

  const buttonRow = {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  };

  const buttonPrimary = {
    border: "none",
    borderRadius: "999px",
    background: "#f59e0b",
    color: "#0f172a",
    cursor: "pointer",
    padding: "16px 24px",
    fontWeight: 800,
    minWidth: "140px",
  };

  const buttonSecondary = {
    border: "1px solid #1e40af",
    borderRadius: "999px",
    background: "white",
    color: "#1e40af",
    cursor: "pointer",
    padding: "16px 24px",
    fontWeight: 700,
    minWidth: "140px",
  };

  return (
    <div style={container}>
      <Navbar
        totalItems={cart.totalItems}
        onToggleCart={() => setShowCart(true)}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />
      <CartSidebar show={showCart} onClose={() => setShowCart(false)} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        style={content}
      >
        <div style={topBar}>
          <Link to="/" style={{ textDecoration: "none", color: "#1e40af", fontWeight: 700 }}>
            ← Back to Home
          </Link>
          {message && <span style={{ color: "#0f766e", fontWeight: 700 }}>{message}</span>}
        </div>

        <div style={card}>
          {loading ? (
            <p>Loading product details...</p>
          ) : error ? (
            <p style={{ color: "#dc2626" }}>{error}</p>
          ) : product ? (
            <div style={detailGrid}>
              <div style={imageSection}>
                <div style={{ overflow: 'hidden', borderRadius: 12 }}>
                  <AnimatePresence initial={false} mode="wait">
                    <motion.img
                      key={product.images?.[selectedImageIndex] || product.images?.[0]}
                      src={product.images?.[selectedImageIndex] || product.images?.[0]}
                      alt={product.title}
                      style={img}
                      loading="lazy"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.32 }}
                      whileHover={{ scale: 1.04 }}
                    />
                  </AnimatePresence>
                </div>
                {product.images && product.images.length > 1 && (
                  <div style={{ display: "flex", gap: "10px", marginTop: "12px", overflowX: "auto" }}>
                    {product.images.map((src, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        aria-label={`View image ${idx + 1}`}
                        aria-pressed={selectedImageIndex === idx}
                        tabIndex={0}
                        style={{
                          border: selectedImageIndex === idx ? "2px solid #1e40af" : "1px solid #e2e8f0",
                          padding: 0,
                          borderRadius: 12,
                          overflow: "hidden",
                          width: 84,
                          height: 64,
                          background: "white",
                          cursor: "pointer",
                        }}
                      >
                        <img src={src} alt={`thumb-${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <p style={{ margin: 0, color: "#64748b", fontWeight: 700 }}>
                  {product.category?.name}
                </p>
                <h1 style={titleStyle}>{product.title}</h1>
                <p style={priceStyle}> {product.price.toFixed(2)}</p>
                <p style={{ lineHeight: 1.8, color: "#475569", marginBottom: "24px" }}>
                  {product.description}
                </p>
                <div style={buttonRow}>
                  <button style={buttonPrimary} onClick={handleBuyNow}>
                    Buy Now
                  </button>
                  <button style={buttonSecondary} onClick={handleAddToCart}>
                    Add to Cart
                  </button>
                </div>
                <div style={{ marginTop: "32px", padding: "22px", borderRadius: "24px", background: "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                    <span style={{ color: "#475569" }}>Availability</span>
                    <strong>{product.id % 7 === 0 ? 'Limited stock' : 'In stock'}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#475569" }}>Delivery</span>
                    <strong>Fast delivery • Free over ₹499</strong>
                  </div>
                </div>
                <div style={{ marginTop: 24, padding: 20, borderRadius: 16, background: '#fff' }}>
                  <h3 style={{ margin: '0 0 12px' }}>Product specifications</h3>
                  <ul style={{ margin: 0, paddingLeft: 16, color: '#475569' }}>
                    <li>Brand: {product.category?.name || 'Generic'}</li>
                    <li>Model: {product.title.slice(0, 20)}</li>
                    <li>Weight: {(product.weight || 0.5) + ' kg'}</li>
                    <li>Dimensions: 10 x 8 x 4 cm</li>
                  </ul>
                </div>

                <div style={{ marginTop: 24 }}>
                  <h3>Customer reviews</h3>
                  {[1,2,3].map((i) => (
                    <div key={i} style={{ padding: 12, borderRadius: 12, background: '#fff', marginTop: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong>User {i}</strong>
                        <span style={{ color: '#f59e0b' }}>{getFakeRating(i).rate} ★</span>
                      </div>
                      <p style={{ margin: '8px 0 0', color: '#475569' }}>This is a sample review. The product is great and performs as expected.</p>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 24 }}>
                  <h3>Similar products</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginTop: 12 }}>
                    {similar.map((p) => (
                      <div key={p.id} style={{ padding: 12, borderRadius: 12, background: '#fff' }}>
                        <img src={p.images?.[0]} alt={p.title} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} loading="lazy" />
                        <div style={{ fontSize: 14, fontWeight: 700, marginTop: 8 }}>{p.title.slice(0, 40)}</div>
                        <div style={{ color: '#475569', marginTop: 6 }}>{formatCurrency(p.price)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </motion.div>
      <Footer />
    </div>
  );
}

export default ProductDetails;
