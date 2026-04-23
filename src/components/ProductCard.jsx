import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { CURRENCY, LABELS } from "../data/texts";
import { Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

export default function ProductCard({ product, viewMode }) {
  const dispatch = useDispatch();
  const { state } = useSettings();
  const isDark = state.theme === "dark";
  const isList = viewMode === "list";

  return (
    <div style={{
      background: isDark ? "rgba(36, 76, 51, 0.6)" : "rgba(255, 255, 255, 0.7)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderRadius: "20px",
      padding: "24px",
      display: "flex",
      flexDirection: isList ? "row" : "column",
      gap: "20px",
      alignItems: isList ? "center" : "stretch",
      border: `1px solid ${isDark ? "rgba(108, 167, 130, 0.2)" : "rgba(255, 255, 255, 0.5)"}`,
      boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.08)",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
      e.currentTarget.style.boxShadow = isDark ? "0 20px 60px rgba(0,0,0,0.4)" : "0 20px 60px rgba(0,0,0,0.12)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0) scale(1)";
      e.currentTarget.style.boxShadow = isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.08)";
    }}
    >
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit", flex: 1, display: "flex", flexDirection: isList ? "row" : "column", alignItems: isList ? "center" : "stretch", gap: "20px" }}>
        <div style={{
          width: isList ? "140px" : "100%", height: isList ? "140px" : "240px",
          background: isDark ? "rgba(0,0,0,0.2)" : "rgba(36, 76, 51, 0.05)",
          borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"}`
        }}>
          <img src={product.image} alt={product.title} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <h3 style={{
            margin: "0 0 10px", fontSize: "17px",
            color: isDark ? "#fffeb3" : "#103b20",
            fontWeight: "600", lineHeight: "1.4",
            fontFamily: "'Playfair Display', serif", minHeight: isList ? "auto" : "48px", overflow: "hidden"
          }}>{product.title}</h3>
          
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", color: isDark ? "#fffeb3" : "#6ca782", fontSize: "14px" }}>
            <Star size={16} fill={isDark ? "#244c33" : "#fffeb3"} stroke={isDark ? "#fffeb3" : "#6ca782"} />
            <span style={{ fontWeight: "600" }}>{product.rating.rate}</span>
            <span style={{ color: isDark ? "#b0b8b0" : "#4d5053", fontSize: "13px" }}>({product.rating.count})</span>
          </div>

          <div style={{ marginTop: "auto" }}>
            <p style={{
              fontSize: "24px", fontWeight: "700",
              color: isDark ? "#fffeb3" : "#244c33", margin: "0",
              fontFamily: "'Playfair Display', serif"
            }}>{CURRENCY} {product.price.toFixed(2)}</p>
          </div>
        </div>
      </Link>

      <button
        onClick={() => dispatch(addToCart(product))}
        style={{
          width: "100%", padding: "14px",
          background: isDark ? "linear-gradient(135deg, #103b20, #145d5c)" : "linear-gradient(135deg, #244c33, #145d5c)",
          color: "#fffeb3", border: "none", borderRadius: "12px",
          cursor: "pointer", fontWeight: "600", fontSize: "14px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
          fontFamily: "'Inter', sans-serif", transition: "0.3s",
          boxShadow: "0 4px 15px rgba(36, 76, 51, 0.3)"
        }}
        onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; }}
        onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; }}
      >
        <ShoppingCart size={18} /> {LABELS.addToCart}
      </button>
    </div>
  );
}