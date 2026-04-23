import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../store/cartSlice";
import { CURRENCY, LABELS } from "../data/texts";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const { state } = useSettings();
  const isDark = state.theme === "dark";

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "120px 20px", color: isDark ? "#fffeb3" : "#103b20", animation: "fadeIn 0.6s ease" }}>
        <div style={{
          width: "120px", height: "120px",
          background: isDark ? "rgba(255,255,255,0.1)" : "rgba(36, 76, 51, 0.1)",
          borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 30px",
          border: `2px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(36, 76, 51, 0.2)"}`
        }}>
          <ShoppingBag size={60} color={isDark ? "#fffeb3" : "#6ca782"} />
        </div>
        <h2 style={{ marginBottom: "16px", fontSize: "28px", fontWeight: "600", fontFamily: "'Playfair Display', serif", color: isDark ? "#fffeb3" : "#103b20" }}>{LABELS.emptyCart}</h2>
        <p style={{ color: isDark ? "#b0b8b0" : "#4d5053", marginBottom: "30px", fontSize: "16px" }}>Start shopping to fill your basket</p>
        <button onClick={() => navigate("/")} style={{ 
          background: isDark ? "linear-gradient(135deg, #103b20, #145d5c)" : "linear-gradient(135deg, #244c33, #145d5c)", 
          color: "#fffeb3", border: "none", padding: "16px 40px", borderRadius: "12px", cursor: "pointer", fontSize: "16px", fontWeight: "600" 
        }}>
          {LABELS.home}
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "50px auto", padding: "0 40px", animation: "fadeIn 0.6s ease" }}>
      <h2 style={{ 
        color: isDark ? "#fffeb3" : "#103b20", paddingBottom: "15px", marginBottom: "35px", fontSize: "32px", fontWeight: "700",
        fontFamily: "'Playfair Display', serif", borderBottom: `2px solid ${isDark ? "rgba(108, 167, 130, 0.3)" : "rgba(36, 76, 51, 0.15)"}`
      }}>
        🛒 {LABELS.cart}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {cartItems.map((item) => (
          <div key={item.id} style={{
            display: "flex", alignItems: "center", gap: "24px", padding: "24px", borderRadius: "16px",
            background: isDark ? "rgba(36, 76, 51, 0.6)" : "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${isDark ? "rgba(108, 167, 130, 0.2)" : "rgba(0,0,0,0.05)"}`,
            boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.05)"
          }}>
            <div style={{ 
              width: "110px", height: "110px", 
              background: isDark ? "rgba(0,0,0,0.3)" : "rgba(36, 76, 51, 0.05)",
              borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", padding: "15px"
            }}>
              <img src={item.image} alt={item.title} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            </div>
            
            <div style={{ flex: 1, minWidth: "200px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "17px", color: isDark ? "#fffeb3" : "#103b20", lineHeight: "1.4", fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
              <p style={{ margin: 0, fontWeight: "700", color: isDark ? "#fffeb3" : "#244c33", fontSize: "20px", fontFamily: "'Playfair Display', serif" }}>{CURRENCY} {(item.price * item.quantity).toFixed(2)}</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", background: isDark ? "rgba(0,0,0,0.3)" : "rgba(36, 76, 51, 0.1)", padding: "8px", borderRadius: "10px" }}>
              <button onClick={() => dispatch(decreaseQuantity(item.id))} style={{ 
                background: isDark ? "rgba(255,255,255,0.1)" : "#fff", border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "#6ca782"}`, borderRadius: "8px", padding: "8px 12px", cursor: "pointer", color: isDark ? "#fffeb3" : "#244c33"
              }}><Minus size={16} /></button>
              <span style={{ fontWeight: "700", minWidth: "32px", textAlign: "center", color: isDark ? "#fffeb3" : "#103b20", fontSize: "17px", fontFamily: "'Playfair Display', serif" }}>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQuantity(item.id))} style={{ 
                background: isDark ? "rgba(255,255,255,0.1)" : "#fff", border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "#6ca782"}`, borderRadius: "8px", padding: "8px 12px", cursor: "pointer", color: isDark ? "#fffeb3" : "#244c33"
              }}><Plus size={16} /></button>
            </div>

            <button onClick={() => dispatch(removeFromCart(item.id))} style={{ 
              background: isDark ? "rgba(255,0,0,0.2)" : "rgba(139, 0, 0, 0.1)", border: "none", color: isDark ? "#ff6b6b" : "#8B0000", cursor: "pointer", padding: "12px", borderRadius: "10px"
            }}><Trash2 size={20} /></button>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: "40px", padding: "32px", borderRadius: "20px",
        background: isDark ? "rgba(36, 76, 51, 0.6)" : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        border: `2px solid ${isDark ? "rgba(108, 167, 130, 0.3)" : "rgba(36, 76, 51, 0.15)"}`,
        boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.05)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", color: isDark ? "#b0b8b0" : "#103b20", fontSize: "17px", fontFamily: "'Inter', sans-serif" }}>
          <span>Total Items:</span>
          <span style={{ fontWeight: "700", fontSize: "18px", color: isDark ? "#fffeb3" : "#103b20" }}>{totalItems}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px", color: isDark ? "#b0b8b0" : "#103b20", fontSize: "24px", fontFamily: "'Playfair Display', serif" }}>
          <span style={{ fontWeight: "600" }}>{LABELS.total} Price:</span>
          <span style={{ fontWeight: "700", color: isDark ? "#fffeb3" : "#244c33" }}>{CURRENCY} {totalPrice.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button onClick={() => dispatch(clearCart())} style={{ 
            flex: 1, padding: "16px", background: "transparent", border: `2px solid ${isDark ? "#ff6b6b" : "#8B0000"}`, color: isDark ? "#ff6b6b" : "#8B0000", borderRadius: "12px", cursor: "pointer", fontWeight: "600", fontSize: "15px"
          }}>{LABELS.clearCart}</button>
          <button onClick={() => alert("Checkout is ready! (Demo)")} style={{ 
            flex: 2, padding: "16px", background: isDark ? "linear-gradient(135deg, #103b20, #145d5c)" : "linear-gradient(135deg, #244c33, #145d5c)", color: "#fffeb3", border: "none", borderRadius: "12px", cursor: "pointer", fontWeight: "600", fontSize: "16px"
          }}>Proceed to Checkout</button>
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}