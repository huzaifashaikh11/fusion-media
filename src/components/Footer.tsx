// ============================================
// FOOTER COMPONENT - Website ka bottom section
// Is mein links, social media aur copyright he
// ============================================

import { Github, Twitter, Linkedin, Instagram } from "lucide-react"; // Social media icons
import { Link } from "react-router-dom"; // Page navigation

// ============================================
// QUICK LINKS - Navigation links footer mein
// ============================================
const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

// ============================================
// SERVICES LIST - Services ki list
// ============================================
const servicesList = [
  "Web Development",
  "SEO",
  "UI/UX Design",
  "Consulting",
  "Digital Marketing",
  "AI Chatbots Automations",
];

// ============================================
// SOCIAL LINKS - Social media links
// ============================================
const socialLinks = [
  { icon: Twitter, href: "https://x.com/fusion50103", label: "Twitter" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/m-shahzad-butt-592a8a3a4/", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Instagram, href: "https://www.instagram.com/fusion.media.works/", label: "Instagram" },
];

// ============================================
// FOOTER COMPONENT
// ============================================
const Footer = () => {
  // Current year - copyright ke liye
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* ============================================
            FOOTER GRID - 4 columns desktop, stack mobile
            ============================================ */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* ============================================
              BRAND SECTION - Logo aur tagline
              ============================================ */}
          <div className="sm:col-span-2 md:col-span-1">
            {/* Logo */}
            <div className="text-xl sm:text-2xl font-bold tracking-tight mb-4">
              FUSION<span className="text-background/50"> MEDIA WORKS</span>
            </div>
            {/* Tagline */}
            <p className="text-background/70 text-sm">
              Building digital excellence for businesses worldwide since 2024.
            </p>
          </div>
           {/* ============================================
              QUICK LINKS - Navigation links
              ============================================ */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-background/70"> {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ============================================
              SERVICES - Services ki list
              ============================================ */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-background/70">{servicesList.map((service) => (
                <li key={service}>
                  <span className="hover:text-background transition-colors cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ============================================
              SOCIAL LINKS - Social media icons
              ============================================ */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 border border-background/20 rounded-lg hover:bg-background/10 transition-colors"
                >
                  <social.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================
            BOTTOM BAR - Copyright aur legal links
            ============================================ */}
        <div className="border-t border-background/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Copyright Text */}
          <p className="text-xs sm:text-sm text-background/70 text-center sm:text-left">
            © {currentYear} Fusion Media. All rights reserved.
          </p>

          {/* Legal Links */}
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-background/70">
            <a href="#" className="hover:text-background transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-background transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;