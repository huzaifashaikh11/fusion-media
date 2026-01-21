// ============================================
// LAYOUT COMPONENT - Ye har page ke around wrap hota he
// Header aur Footer har page pe dikhenge
// ============================================

import { Outlet } from "react-router-dom"; // Nested routes render karne ke liye
import Header from "./Header"; // Top navigation bar
import Footer from "./Footer"; // Bottom section

// ============================================
// LAYOUT COMPONENT
// Outlet mein current page ka content ayega
// ============================================
const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header - Har page ke top pe */}
      <Header />

      {/* Main Content - Ye current page ka content he */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer - Har page ke bottom pe */}
      <Footer />
    </div>
  );
};

export default Layout;