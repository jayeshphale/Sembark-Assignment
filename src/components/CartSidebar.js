import { AnimatePresence, motion } from "framer-motion";
import { observer } from "mobx-react-lite";
import { useEffect, useState, useMemo } from "react";
import { useCart } from "../context/CartContext";
import { formatCurrency, getDiscountPercent } from "../utils/format";

function CartSidebar({ show, onClose }) {
  const cart = useCart();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 520);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const backdropStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.42)",
    zIndex: 50,
  };

  const sidebarStyle = {
    position: "fixed",
    top: 0,
    right: 0,
    height: "100%",
    width: isMobile ? "100%" : "min(420px, 100%)",
    background: "#ffffff",
    padding: "24px",
    boxShadow: "-18px 0 56px rgba(15, 23, 42, 0.16)",
    zIndex: 60,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "22px",
  };

  const closeButton = {
    background: "transparent",
    border: "1px solid #cbd5e1",
    borderRadius: "999px",
    cursor: "pointer",
    padding: "10px 14px",
  };

  const itemStyle = {
    display: "grid",
    gridTemplateColumns: "90px 1fr",
    gap: "16px",
    alignItems: "start",
    padding: "18px",
    borderRadius: "18px",
    background: "#f8fafc",
    marginBottom: "16px",
  };

  const imageStyle = {
    width: "100%",
    borderRadius: "18px",
    objectFit: "cover",
    height: "100px",
  };

  const quantityStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "12px",
  };

  const quantityButton = {
    width: "32px",
    height: "32px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    background: "white",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 700,
  };

  const checkoutStyle = {
    marginTop: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };

  const buttonStyle = {
    border: "none",
    borderRadius: "999px",
    background: "#f59e0b",
    color: "#0f172a",
    cursor: "pointer",
    padding: "14px 16px",
    fontWeight: 700,
    boxShadow: "0 16px 32px rgba(245, 158, 11, 0.2)",
  };

  const subtotal = useMemo(() => cart.cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0), [cart.cartItems]);
  const totalSavings = useMemo(() => cart.cartItems.reduce((s, item) => {
    const pct = getDiscountPercent(item.id);
    return s + (item.price * (pct / 100)) * (item.quantity || 1);
  }, 0), [cart.cartItems]);

  const deliveryCharge = subtotal > 499 ? 0 : (subtotal > 0 ? 49 : 0);

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            style={backdropStyle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            style={sidebarStyle}
            initial={{ x: 500, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 500, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div style={headerStyle}>
              <div>
                <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
                  Your cart
                </p>
                <h2 style={{ margin: "8px 0 0" }}>Order summary</h2>
              </div>
              <button style={closeButton} onClick={onClose} aria-label="Close cart">
                Close
              </button>
            </div>

            {cart.cartItems.length === 0 ? (
              <p style={{ color: "#64748b" }}>Your cart is empty. Add some products to continue.</p>
            ) : (
              cart.cartItems.map((product) => (
                <div key={product.id} style={itemStyle}>
                  <img
                    src={product.images?.[0]}
                    alt={product.title}
                    style={imageStyle}
                  />
                  <div>
                    <h4 style={{ margin: 0, fontSize: "1rem", color: "#0f172a" }}>
                      {product.title}
                    </h4>
                    <p style={{ margin: "10px 0 0", fontWeight: 700, color: "#0b2340" }}>
                      ₹{product.price.toFixed(2)}
                    </p>
                    <div style={quantityStyle}>
                      <button
                        style={quantityButton}
                        onClick={() => cart.decrementQuantity(product.id)}
                      >
                        -
                      </button>
                      <span>{product.quantity}</span>
                      <button
                        style={quantityButton}
                        onClick={() => cart.incrementQuantity(product.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      style={{
                        marginTop: "14px",
                        border: "none",
                        background: "transparent",
                        color: "#1e40af",
                        cursor: "pointer",
                        padding: 0,
                        fontWeight: 700,
                      }}
                      onClick={() => cart.removeProduct(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}

            <div style={checkoutStyle}>
              <div aria-live="polite" style={{ width: '100%' }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#475569" }}>
                <span>Items</span>
                <span>{cart.totalItems}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#475569" }}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#475569" }}>
                <span>Delivery</span>
                <span>{deliveryCharge === 0 ? 'Free' : formatCurrency(deliveryCharge)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#10b981", fontWeight: 700 }}>
                <span>Total savings</span>
                <span>{formatCurrency(totalSavings)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.125rem" }}>
                <span>Total</span>
                <span>{formatCurrency(subtotal - totalSavings + deliveryCharge)}</span>
              </div>
              {cart.cartItems.length > 0 ? (
                <button style={buttonStyle} aria-label="Proceed to checkout">Proceed to Checkout</button>
              ) : (
                <button
                  style={{
                    ...buttonStyle,
                    background: "#e2e8f0",
                    color: "#475569",
                    cursor: "default",
                  }}
                  disabled
                >
                  Checkout
                </button>
              )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default observer(CartSidebar);
