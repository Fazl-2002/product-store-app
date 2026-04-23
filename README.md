# 🛍️ Kabul Bazaar – Modern Product Store
> *A polished React application built to master state management, data fetching, and premium UI design.*

Welcome to my **Week 9 Assignment**! I designed and developed this product store app to deeply understand how different state management tools work together in a real-world React project. I focused on clean architecture, smooth user experience, and a modern glassmorphism design.

---

## ✨ Key Features

### 🛒 Shopping Cart (Redux Toolkit)
- Add, remove, increase, or decrease product quantities
- Real-time total price & item count calculation
- One-click "Clear Cart" functionality
- Structured global state with `useSelector` & `useDispatch`

### ⚙️ App Settings (Context API + useReducer)
- 🌓 **Dark / Light Mode** toggle with smooth transitions
- 🔲 **Grid / List View** switch for product browsing
- Zero prop-drilling using custom hooks & providers
- Lightweight state for UI preferences only

### 🌐 Data Fetching (React Query)
- Fetches live products from **Fake Store API**
- Built-in loading indicators & graceful error handling
- Smart caching (5-minute stale time) for instant reloads
- **Product Details Page** with full description, ratings & category tags

### 🎨 UI & Experience
- Modern **Glassmorphism** cards with `backdrop-filter` blur
- Animated floating gradient orbs in the background
- Fully responsive layout (mobile, tablet, desktop)
- Custom price scaling for realistic market values (AFN)

---

## 🛠️ Tools & Libraries Used

| Category | Technology |
|----------|------------|
| Framework | ⚛️ React 18 + Vite |
| State Management | 🧳 Redux Toolkit, 🌐 Context API + useReducer |
| Data Fetching | 🔄 TanStack React Query |
| Routing | 🧭 React Router DOM |
| Icons | 🎨 Lucide React |
| Styling | 💅 Inline Styles + CSS3 Animations |

---

## 🚀 How to Run Locally

1. **Clone or download** this repository
2. Open the project folder in your terminal (PowerShell / CMD)
3. Install dependencies:
   ```bash
   npm install