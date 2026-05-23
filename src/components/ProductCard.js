import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { memo, useState, useMemo } from "react";
import { formatCurrency, getDiscountPercent, getFakeRating } from "../utils/format";

function ProductCard({ product, onAdd }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [focused, setFocused] = useState(false);
  const discount = useMemo(() => getDiscountPercent(product.id), [product.id]);
  const fake = useMemo(() => getFakeRating(product.id), [product.id]);
  const priceWithDiscount = useMemo(() => product.price * (1 - discount / 100), [product.price, discount]);
  const inStock = product?.stock !== 0 && (product?.stock ?? (product.id % 7 !== 0));
  const freeDelivery = product.price >= 500 || product.id % 2 === 0;
  const stars = Array.from({ length: 5 }, (_, i) => (i < Math.round(fake.rate) ? "★" : "☆"));

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "16px",
    minHeight: "auto",
    padding: "20px",
    borderRadius: "24px",
    background: "#ffffff",
    boxShadow: focused ? "0 30px 90px rgba(15, 23, 42, 0.18)" : "0 22px 50px rgba(15, 23, 42, 0.12)",
    border: "1px solid rgba(148, 163, 184, 0.16)",
  };

  const imageStyle = {
    width: "100%",
    borderRadius: "20px",
    objectFit: "cover",
    minHeight: "260px",
    filter: imgLoaded ? 'none' : 'blur(8px)',
    transition: 'filter 300ms ease',
  };

  const titleStyle = {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#0f172a",
    lineHeight: 1.3,
    minHeight: "72px",
  };

  const priceStyle = {
    fontSize: "1.15rem",
    fontWeight: 800,
    color: "#0b2340",
  };

  const ratingStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    color: "#eab308",
    fontWeight: 700,
    fontSize: "0.92rem",
  };

  const buttonStyle = {
    width: "100%",
    border: "none",
    borderRadius: "999px",
    background: "#1e40af",
    color: "white",
    cursor: "pointer",
    padding: "14px",
    fontWeight: 700,
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const badgeStyle = {
    borderRadius: "999px",
    background: "#fef08a",
    color: "#0f172a",
    display: "inline-block",
    padding: "6px 12px",
    fontSize: "0.78rem",
    fontWeight: 700,
  };

  const discountStyle = {
    color: '#dc2626',
    fontWeight: 800,
    marginLeft: 8,
  };

  return (
    <motion.article
      role="article"
      tabIndex={0}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      whileHover={{ y: -10, boxShadow: "0 30px 80px rgba(15, 23, 42, 0.18)", scale: 1.01 }}
      transition={{ duration: 0.28 }}
      style={cardStyle}
    >
      <div style={{ overflow: 'hidden', borderRadius: 20 }}>
        <motion.img
          src={product.images?.[0]}
          alt={product.title || 'Product image'}
          style={imageStyle}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          whileHover={{ scale: 1.06 }}
        />
      </div>

      <div style={{ marginTop: "10px", display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: "#64748b", fontWeight: 700 }}>{product.category?.name}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={badgeStyle}>{product.id % 3 === 0 ? 'Trending' : 'Best Seller'}</span>
          {discount > 7 && <span style={discountStyle}>-{discount}%</span>}
        </div>
      </div>

      <h3 style={titleStyle}>{product.title}</h3>

      <div style={ratingStyle} aria-label={`${fake.rate} out of 5 stars, ${fake.reviews} reviews`}>
        <span aria-hidden>{stars.join("")}</span>
        <span style={{ marginLeft: 8 }}>{fake.rate.toFixed(1)}</span>
        <span style={{ color: '#94a3b8', marginLeft: 8 }}>({fake.reviews})</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <div>
          <div style={priceStyle}>{formatCurrency(priceWithDiscount)}</div>
          <div style={{ color: '#94a3b8', textDecoration: discount ? 'line-through' : 'none' }}>{discount ? formatCurrency(product.price) : ''}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          {freeDelivery && <div style={{ color: '#065f46', fontWeight: 700 }}>Free Delivery</div>}
        </div>
      </div>

      {!inStock ? (
        <div style={{ marginTop: 12, color: '#b91c1c', fontWeight: 800 }}>Out of Stock</div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginTop: 12 }}>
            <Link to={`/product/${product.id}/details`} style={{ textDecoration: "none", color: "#2563eb", fontWeight: 700 }}>
              View details
            </Link>
          </div>
          <motion.button
            onClick={() => onAdd(product)}
            style={buttonStyle}
            whileTap={{ scale: 0.97 }}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </motion.button>
        </>
      )}
    </motion.article>
  );
}

export default memo(ProductCard);

