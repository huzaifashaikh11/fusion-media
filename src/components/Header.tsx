// ============================================
// HEADER COMPONENT - Website ka top navigation bar
// Ye har page pe dikhega - logo aur menu items
// ============================================

import { Menu, X } from "lucide-react"; // Menu icons - hamburger aur close
import { useState } from "react"; // State management ke liye
import { Button } from "./ui/button"; // Custom button component
import { Link, useLocation } from "react-router-dom"; // Page navigation

// ============================================
// NAVIGATION LINKS - Menu items ki list
// ============================================
const navLinks = [
  { name: "Home", path: "/" }, // Ghar - main page
  { name: "About", path: "/about" }, // Hamare baare mein
  { name: "Contact", path: "/contact" }, // Rabta karein
];

// ============================================
// HEADER COMPONENT
// ============================================
const Header = () => {
  // Mobile menu open he ya band - ye track karta he
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Current page ka path lena - active link highlight ke liye
  const location = useLocation();

  // ============================================
  // CHECK ACTIVE LINK - Ye function check karta he
  // current page konsi he
  // ============================================
  const isActiveLink = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">{/* Container - Content ko center mein rakhta he */}
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between"> {/* ============================================
              LOGO - Company ka naam
              Click pe home page pe le jayega
              ============================================ */}
          <Link to="/" className="text-xl sm:text-2xl font-bold tracking-tight">
            FUSION<span className="text-muted-foreground"> MEDIA WORKS</span></Link>

          {/* ============================================
              DESKTOP NAVIGATION - Bade screens pe dikhega
              md: breakpoint = 768px
              ============================================ */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActiveLink(link.path)
                    ? "text-foreground" // Active page - dark color
                    : "text-muted-foreground hover:text-foreground" // Inactive - light color
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button - Contact pe le jayega */}
          <Link to="/contact" className="hidden md:block">
            <Button>Get Started</Button>
          </Link>

          {/* ============================================
              MOBILE MENU BUTTON - Chhote screens pe dikhega
              ============================================ */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {/* Agar menu open he to X dikhao, warna hamburger icon */}
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>  {/* ============================================
            MOBILE NAVIGATION - Sirf jab menu open ho
            Animation ke sath dikhega
            ============================================ */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-3 animate-fade-in border-t border-border mt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)} // Menu band karo click pe
                className={`text-sm font-medium transition-colors py-2 ${
                  isActiveLink(link.path)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile CTA Button */}
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full mt-2">Get Started</Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;