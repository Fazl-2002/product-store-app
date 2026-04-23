import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import { useSettings } from "./context/SettingsContext";

export default function App() {
  const { state } = useSettings();
  const isDark = state.theme === "dark";

  return (
    <Router>
      <div style={{
        minHeight: "100vh",
        background: isDark 
          ? "linear-gradient(135deg, #0d2116 0%, #1a2e26 100%)" 
          : "linear-gradient(135deg, #ffffff 0%, #f4f9f6 100%)",
        color: isDark ? "#fffeb3" : "#103b20",
        fontFamily: "'Playfair Display', 'Times New Roman', serif",
        transition: "all 0.5s ease",
        position: "relative",
        overflowX: "hidden"
      }}>
        {/* توپ‌های متحرک - رنگ‌ها بر اساس تم تغییر می‌کنند */}
        <div style={{
          position: "fixed", width: "450px", height: "450px",
          background: isDark ? "rgba(108, 167, 130, 0.2)" : "rgba(108, 167, 130, 0.3)",
          borderRadius: "50%", filter: "blur(90px)",
          top: "-100px", left: "-100px", zIndex: "0",
          animation: "float1 25s infinite ease-in-out"
        }}></div>
        
        <div style={{
          position: "fixed", width: "400px", height: "400px",
          background: isDark ? "rgba(20, 93, 92, 0.3)" : "rgba(20, 93, 92, 0.2)",
          borderRadius: "50%", filter: "blur(90px)",
          top: "40%", right: "-80px", zIndex: "0",
          animation: "float2 25s infinite ease-in-out"
        }}></div>
        
        <div style={{
          position: "fixed", width: "350px", height: "350px",
          background: isDark ? "rgba(255, 254, 179, 0.15)" : "rgba(255, 254, 179, 0.4)",
          borderRadius: "50%", filter: "blur(90px)",
          bottom: "-50px", left: "25%", zIndex: "0",
          animation: "float3 25s infinite ease-in-out"
        }}></div>

        <div style={{ position: "relative", zIndex: "1" }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
          </Routes>
        </div>

        <style>{`
          @keyframes float1 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(40px, -60px) scale(1.1); }
            66% { transform: translate(-30px, 40px) scale(0.9); }
          }
          @keyframes float2 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(-40px, 50px) scale(1.15); }
            66% { transform: translate(30px, -30px) scale(0.85); }
          }
          @keyframes float3 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(35px, -45px) scale(1.1); }
            66% { transform: translate(-25px, 35px) scale(0.9); }
          }
        `}</style>
      </div>
    </Router>
  );
}