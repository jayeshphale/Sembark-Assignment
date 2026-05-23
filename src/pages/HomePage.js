import { useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";
import {
  getCategories,
  getProducts,
  getProductsByCategoryIds,
} from "../services/api";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import CartSidebar from "../components/CartSidebar";
import CategoryFilter from "../components/CategoryFilter";
import Footer from "../components/Footer";
// HeroBanner not used directly here (banner inlined)
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { motion } from "framer-motion";

function HomePage() {
  const cart = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchProductsList();
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 720);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (selectedCategories.length === 0) {
      fetchProductsList();
    } else {
      const fetchProductsForSelectedCategories = async () => {
        try {
          setLoading(true);
          setError("");
          const data = await getProductsByCategoryIds(selectedCategories);
          setProducts(data);
        } catch (loadError) {
          setError(loadError.message);
          setProducts([]);
        } finally {
          setLoading(false);
        }
      };

      fetchProductsForSelectedCategories();
    }
  }, [selectedCategories]);

  const fetchCategories = async () => {
    try {
      setError("");
      const data = await getCategories();
      setCategories(data);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  const fetchProductsList = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (loadError) {
      setError(loadError.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId]
    );
    setStatusMessage("");
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setStatusMessage("");
  };

  const handleAddToCart = (product) => {
    const added = cart.addProduct(product);
    if (!added) {
      setStatusMessage(cart.error);
      return;
    }
    setStatusMessage("Product added to cart.");
  };

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const text = `${product.title} ${product.description}`.toLowerCase();
      return text.includes(searchTerm.toLowerCase());
    });
  }, [products, searchTerm]);

  const pageStyle = {
    minHeight: "100vh",
    background: "#f8fafc",
    color: "#0f172a",
  };

  const bannerStyle = {
    padding: "30px 24px",
    maxWidth: "1180px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "18px",
    marginTop: "24px",
  };

  const bannerCard = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "30px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    boxShadow: "0 24px 70px rgba(15, 23, 42, 0.08)",
  };

  const bannerTop = {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    alignItems: "center",
  };

  const bannerTitle = {
    margin: 0,
    fontSize: "clamp(2rem, 3vw, 3rem)",
    lineHeight: 1.05,
    fontWeight: 800,
  };

  const bannerText = {
    margin: 0,
    color: "#475569",
    maxWidth: "640px",
    fontSize: "1rem",
  };

  const layout = {
    display: "grid",
    gap: "24px",
    maxWidth: "1180px",
    margin: "0 auto 48px",
    padding: "0 24px 24px",
    gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 300px) minmax(0, 1fr)",
  };

  const overlayCard = {
    display: "grid",
    gap: "20px",
  };

  const productsGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "22px",
  };

  const messageStyle = {
    padding: "18px",
    borderRadius: "20px",
    background: "#ffffff",
    color: "#0b2340",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
  };

  return (
    <div style={pageStyle}>
      <Navbar
        totalItems={cart.totalItems}
        onToggleCart={() => setShowCart(true)}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />
      <CartSidebar show={showCart} onClose={() => setShowCart(false)} />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        style={bannerStyle}
      >
        <div style={bannerCard}>
          <div style={bannerTop}>
            <div>
              <h1 style={bannerTitle}>Your one-stop shopping destination</h1>
              <p style={{ ...bannerText, fontWeight: 700, marginBottom: "10px" }}>
                Browse the latest products and discover premium deals every day.
              </p>
              <p style={bannerText}>
                Explore hand-picked products, live category filters, and a sleek cart experience built for modern ecommerce.
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ color: "#0b2340", fontWeight: 700, background: "#e0f2fe", padding: "10px 16px", borderRadius: "999px" }}>
                Free shipping on orders over 999
              </span>
              <span style={{ color: "#0b2340", fontWeight: 700, background: "#fef3c7", padding: "10px 16px", borderRadius: "999px" }}>
                Trusted by thousands every day
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      <div style={layout}>
        <CategoryFilter
          categories={categories}
          selectedCategories={selectedCategories}
          onToggleCategory={handleCategoryToggle}
          onClear={handleClearFilters}
          loading={loading}
        />

        <div style={overlayCard}>
          {statusMessage && <div style={messageStyle}>{statusMessage}</div>}
          {error && <div style={{ ...messageStyle, color: "#b91c1c" }}>{error}</div>}

          {loading ? (
            <Loader />
          ) : visibleProducts.length > 0 ? (
            <div style={productsGrid}>
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
              ))}
            </div>
          ) : (
            <EmptyState title={"No products found"} subtitle={"Try a different search or clear filters."} />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default observer(HomePage);
