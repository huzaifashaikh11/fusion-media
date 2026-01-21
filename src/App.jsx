// ============================================
// APP COMPONENT - Main application file
// Ye sari routes define karta he
// Vite + React application ka entry point
// ============================================

import { BrowserRouter, Routes, Route } from "react-router-dom"; // Routing ke liye
import { Toaster } from "./components/ui/toaster"; // Toast notifications
import Layout from "./components/Layout"; // Header/Footer wrapper

// ============================================
// PAGES IMPORT - Sab pages yahan import hain
// ============================================
import HomePage from "./pages/HomePage"; // Home aur Services page
import AboutPage from "./pages/AboutPage"; // About page
import ContactPage from "./pages/ContactPage"; // Contact page
import NotFound from "./pages/NotFound"; // 404 page - jab page na mile

// ============================================
// APP COMPONENT
// ============================================
function App() {
  return (
    // BrowserRouter - Ye routing enable karta he
    <BrowserRouter>
      {/* Routes - Sab routes yahan define hain */}
      <Routes>
        {/* Layout - Ye har page ke around wrap he (Header + Footer) */}
        <Route element={<Layout />}>
          {/* Home Page - "/" path pe */}
          <Route path="/" element={<HomePage />} />

          {/* About Page - "/about" path pe */}
          <Route path="/about" element={<AboutPage />} />

          {/* Contact Page - "/contact" path pe */}
          <Route path="/contact" element={<ContactPage />} />

          {/* 404 Page - Jab koi route match na kare */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      {/* Toaster - Toast notifications ke liye */}
      <Toaster />
    </BrowserRouter>
  );
}

export default App;

