import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { CURRENCY, LABELS } from "../data/texts";
import { ArrowLeft, ShoppingCart, Star, Tag } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products, isLoading, error } = useProducts();
  const { state } = useSettings();
  const isDark = state.theme === "dark";

  if (isLoading) {
    return (
      <div style={{ padding: "100px 20px", textAlign: "center", color: isDark ? "#fffeb3" : "#103b20" }}>
        <div style={{ width: "60px", height: "60px", border: `4px solid ${isDark ? "rgba(255,254,179,0.2)" : "rgba(36, 76, 51, 0.2)"}`, borderTop: `4px solid ${isDark ? "#fffeb3" : "#244c33"}`, borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto" }}></div>
        <p style={{ marginTop: "20px", fontSize: "18px", fontFamily: "'Playfair Display', serif" }}>{LABELS.loading}</p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "100px 20px", textAlign: "center", color: isDark ? "#ff6b6b" : "#8B0000" }}>
        <p style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif" }}>{LABELS.error}</p>
      </div>
    );
  }

  const safeProducts = Array.isArray(products) ? products : [];
  const product = safeProducts.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ padding: "100px 20px", textAlign: "center", color: isDark ? "#fffeb3" : "#103b20" }}>
        <p style={{ fontSize: "18px", fontFamily: "'Playfair Display', serif" }}>Product not found</p>
        <button onClick={() => navigate("/")} style={{ marginTop: "20px", padding: "12px 30px", background: isDark ? "linear-gradient(135deg, #103b20, #145d5c)" : "linear-gradient(135deg, #244c33, #145d5c)", color: "#fffeb3", border: "none", borderRadius: "10px", cursor: "pointer", fontSize: "15px", fontWeight: "600" }}>{LABELS.home}</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "50px auto", padding: "0 40px", animation: "fadeIn 0.6s ease" }}>
      <button onClick={() => navigate("/")} style={{ 
        background: isDark ? "rgba(255,255,255,0.1)" : "rgba(36, 76, 51, 0.1)", 
        border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(36, 76, 51, 0.2)"}`, 
        color: isDark ? "#fffeb3" : "#244c33", 
        cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", marginBottom: "30px", fontSize: "15px", fontWeight: "500",
        padding: "10px 20px", borderRadius: "10px", transition: "0.3s", fontFamily: "'Inter', sans-serif"
      }}>
        <ArrowLeft size={18} /> Back to Products
      </button>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px", padding: "40px", borderRadius: "24px",
        background: isDark ? "rgba(36, 76, 51, 0.6)" : "rgba(255, 255, 255, 0.75)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${isDark ? "rgba(108, 167, 130, 0.25)" : "rgba(255, 255, 255, 0.5)"}`,
        boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.08)"
      }}>
        <div style={{ 
          background: isDark ? "rgba(0,0,0,0.3)" : "rgba(36, 76, 51, 0.05)", 
          padding: "40px", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"}`
        }}>
          <img src={product.image} alt={product.title} style={{ maxWidth: "100%", maxHeight: "400px", objectFit: "contain" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
            <Tag size={18} color={isDark ? "#fffeb3" : "#6ca782"} />
            <span style={{
              color: isDark ? "#fffeb3" : "#6ca782", textTransform: "capitalize", fontSize: "14px", fontWeight: "600",
              fontFamily: "'Inter', sans-serif", background: isDark ? "rgba(255,255,255,0.1)" : "rgba(108, 167, 130, 0.15)",
              padding: "5px 12px", borderRadius: "20px"
            }}>{product.category}</span>
          </div>

          <h1 style={{ 
            margin: "0 0 15px", fontSize: "28px", color: isDark ? "#fffeb3" : "#103b20", lineHeight: "1.3",
            fontFamily: "'Playfair Display', serif", fontWeight: "700", letterSpacing: "0.5px"
          }}>{product.title}</h1>
          
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: isDark ? "#fffeb3" : "#6ca782", fontSize: "15px" }}>
            <Star size={20} fill={isDark ? "#244c33" : "#fffeb3"} stroke={isDark ? "#fffeb3" : "#6ca782"} />
            <span style={{ fontWeight: "700", fontSize: "16px" }}>{product.rating.rate}</span>
            <span style={{ color: isDark ? "#b0b8b0" : "#4d5053", fontSize: "14px" }}>({product.rating.count} reviews)</span>
          </div>

          <p style={{ 
            fontSize: "32px", fontWeight: "700", color: isDark ? "#fffeb3" : "#244c33", margin: "25px 0",
            fontFamily: "'Playfair Display', serif"
          }}>
            {CURRENCY} {product.price.toFixed(2)}
          </p>

          <p style={{ 
            color: isDark ? "#b0b8b0" : "#4d5053", lineHeight: "1.8", marginBottom: "30px", fontSize: "16px",
            fontFamily: "'Inter', sans-serif"
          }}>
            {product.description}
          </p>

          <button
            onClick={() => { dispatch(addToCart(product)); alert("Added to cart!"); }}
            style={{
              width: "100%", padding: "18px",
              background: isDark ? "linear-gradient(135deg, #103b20, #145d5c)" : "linear-gradient(135deg, #244c33, #145d5c)",
              color: "#fffeb3", border: "none", borderRadius: "14px", cursor: "pointer", fontWeight: "600", fontSize: "16px",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "12px",
              fontFamily: "'Inter', sans-serif", letterSpacing: "0.5px", marginTop: "auto"
            }}
          >
            <ShoppingCart size={22} /> {LABELS.addToCart}
          </button>
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}