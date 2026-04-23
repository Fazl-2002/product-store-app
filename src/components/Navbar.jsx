import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import { useSelector } from "react-redux";
import { STORE_NAME } from "../data/texts";
import { ShoppingCart, Sun, Moon, Grid, List } from "lucide-react";

export default function Navbar() {
  const { state, dispatch } = useSettings();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isDark = state.theme === "dark";

  return (
    <nav style={{
      background: isDark ? "rgba(16, 59, 32, 0.75)" : "rgba(255, 255, 255, 0.75)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: `1px solid ${isDark ? "rgba(108, 167, 130, 0.3)" : "rgba(36, 76, 51, 0.15)"}`,
      padding: "18px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      boxShadow: isDark ? "0 4px 30px rgba(0,0,0,0.3)" : "0 4px 30px rgba(0,0,0,0.05)"
    }}>
      <Link to="/" style={{ 
        color: isDark ? "#fffeb3" : "#244c33", 
        textDecoration: "none", 
        fontSize: "28px", 
        fontWeight: "700",
        fontFamily: "'Playfair Display', serif",
        letterSpacing: "1px",
        textShadow: isDark ? "0 0 10px rgba(255, 254, 179, 0.2)" : "none",
        display: "flex", alignItems: "center", gap: "12px"
      }}>
        <span style={{ fontSize: "32px" }}>🛍️</span>
        {STORE_NAME}
      </Link>

      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        <Link to="/" style={{ 
          color: isDark ? "#fffeb3" : "#244c33", 
          textDecoration: "none", fontWeight: "500", fontSize: "15px",
          padding: "8px 16px", borderRadius: "8px",
          background: isDark ? "rgba(255,255,255,0.1)" : "rgba(36, 76, 51, 0.08)",
          transition: "0.3s"
        }}>
          Home
        </Link>
        
        <Link to="/cart" style={{ 
          color: isDark ? "#fffeb3" : "#244c33", 
          textDecoration: "none", position: "relative",
          padding: "8px 16px", borderRadius: "8px",
          background: isDark ? "rgba(255,255,255,0.1)" : "rgba(36, 76, 51, 0.08)",
          transition: "0.3s"
        }}>
          <ShoppingCart size={22} />
          {totalItems > 0 && (
            <span style={{
              position: "absolute", top: "-6px", right: "-8px",
              background: "linear-gradient(135deg, #fffeb3, #6ca782)", 
              color: "#103b20", borderRadius: "50%", padding: "2px 7px", 
              fontSize: "11px", fontWeight: "700"
            }}>{totalItems}</span>
          )}
        </Link>

        <button 
          onClick={() => dispatch({ type: "TOGGLE_THEME" })} 
          style={{ 
            background: isDark ? "rgba(255,255,255,0.15)" : "rgba(36, 76, 51, 0.1)", 
            border: `1px solid ${isDark ? "rgba(255,254,179,0.3)" : "rgba(36, 76, 51, 0.2)"}`, 
            color: isDark ? "#fffeb3" : "#244c33", 
            padding: "10px", borderRadius: "10px", cursor: "pointer", 
            display: "flex", alignItems: "center", transition: "0.3s"
          }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button 
          onClick={() => dispatch({ type: "SET_VIEW_MODE", payload: state.viewMode === "grid" ? "list" : "grid" })} 
          style={{ 
            background: isDark ? "rgba(255,255,255,0.15)" : "rgba(36, 76, 51, 0.1)", 
            border: `1px solid ${isDark ? "rgba(255,254,179,0.3)" : "rgba(36, 76, 51, 0.2)"}`, 
            color: isDark ? "#fffeb3" : "#244c33", 
            padding: "10px", borderRadius: "10px", cursor: "pointer", 
            display: "flex", alignItems: "center", transition: "0.3s"
          }}
        >
          {state.viewMode === "grid" ? <List size={20} /> : <Grid size={20} />}
        </button>
      </div>
    </nav>
  );
}