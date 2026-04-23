import { useProducts } from "../hooks/useProducts";
import { useSettings } from "../context/SettingsContext";
import ProductCard from "../components/ProductCard";
import { LABELS } from "../data/texts";
import { AlertCircle, ShoppingBag } from "lucide-react";

export default function HomePage() {
  const { products, isLoading, error } = useProducts();
  const { state } = useSettings();
  const isGrid = state.viewMode === "grid";
  const isDark = state.theme === "dark";

  if (isLoading) {
    return (
      <div style={{ 
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
        minHeight: "60vh", padding: "40px" 
      }}>
        <div style={{
          width: "80px", height: "80px", border: `4px solid ${isDark ? "rgba(255,254,179,0.2)" : "rgba(36, 76, 51, 0.2)"}`,
          borderTop: `4px solid ${isDark ? "#fffeb3" : "#244c33"}`,
          borderRadius: "50%", animation: "spin 1s linear infinite"
        }}></div>
        <p style={{ marginTop: "24px", fontSize: "20px", fontWeight: "500", color: isDark ? "#fffeb3" : "#103b20", fontFamily: "'Playfair Display', serif" }}>{LABELS.loading}</p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
        minHeight: "60vh", padding: "40px", textAlign: "center" 
      }}>
        <div style={{
          width: "80px", height: "80px", background: isDark ? "rgba(255,0,0,0.2)" : "rgba(139, 0, 0, 0.1)",
          borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px"
        }}>
          <AlertCircle size={40} color={isDark ? "#fffeb3" : "#8B0000"} />
        </div>
        <p style={{ fontSize: "20px", fontWeight: "500", color: isDark ? "#fffeb3" : "#8B0000", fontFamily: "'Playfair Display', serif" }}>{LABELS.error}</p>
      </div>
    );
  }

  const safeProducts = Array.isArray(products) ? products : [];

  return (
    <div style={{ padding: "50px 40px", maxWidth: "1400px", margin: "0 auto", animation: "fadeIn 0.6s ease" }}>
      <div style={{
        marginBottom: "40px", paddingBottom: "20px",
        borderBottom: `2px solid ${isDark ? "rgba(108, 167, 130, 0.3)" : "rgba(36, 76, 51, 0.15)"}`
      }}>
        <h2 style={{ 
          color: isDark ? "#fffeb3" : "#103b20", fontSize: "36px", fontWeight: "700",
          fontFamily: "'Playfair Display', serif", letterSpacing: "1px", margin: "0 0 10px"
        }}>
          🛍️ Featured Products
        </h2>
        <p style={{ color: isDark ? "#b0b8b0" : "#4d5053", fontSize: "16px", fontFamily: "'Inter', sans-serif" }}>
          Discover our curated collection of premium items
        </p>
      </div>
      
      <div style={{
        display: isGrid ? "grid" : "flex",
        gridTemplateColumns: isGrid ? "repeat(auto-fill, minmax(300px, 1fr))" : "none",
        flexDirection: isGrid ? "row" : "column",
        gap: "30px"
      }}>
        {safeProducts.map((product, index) => (
          <div key={product.id} style={{ animation: `slideUp 0.5s ease ${index * 0.1}s both` }}>
            <ProductCard product={product} viewMode={state.viewMode} />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}