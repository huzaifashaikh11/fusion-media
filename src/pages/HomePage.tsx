// ============================================
// HOME PAGE - Ye company ki main landing page he
// Is page pe Hero section aur Services dikhte hain
// ============================================

import { ArrowRight } from "lucide-react"; // Icon library se arrow icon import
import { Button } from "../components/ui/button"; // Custom button component
import { Link } from "react-router-dom"; // Page navigation ke liye
import { Code, Palette, TrendingUp, Globe, Smartphone, Shield } from "lucide-react"; // Service icons

// ============================================
// SERVICES DATA - Ye humari services ki list he
// Har service mein icon, title aur description he
// ============================================
const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies for optimal performance and scalability.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that creates intuitive and visually stunning digital experiences.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Data-driven marketing strategies that increase visibility and drive measurable results.",
  },
  {
    icon: Globe,
    title: "Brand Strategy",
    description:
      "Comprehensive branding solutions that establish a strong and memorable market presence.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications that engage users on any device.",
  },
  {
    icon: Shield,
    title: "Consulting",
    description:
      "Expert guidance to help you navigate digital transformation and technology decisions.",
  },
];

// ============================================
// STATS DATA - Company ki achievements
// ============================================
const stats = [
  { number: "150+", label: "Projects Completed" }, // Mukamal projects
  { number: "50+", label: "Happy Clients" }, // Khush clients
  { number: "10+", label: "Years Experience" }, // Tajurba saalon mein
  { number: "24/7", label: "Support Available" }, // Har waqt madad
];

// ============================================
// HOMEPAGE COMPONENT - Main page component
// ============================================
const HomePage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================
          HERO SECTION - Pehla section jo dikhta he
          Is mein welcome message aur main heading he
          ============================================ */}
      <section className="min-h-screen flex items-center justify-center pt-20 bg-background relative overflow-hidden">
        {/* 3D Background Animation */}
   

        {/* Main Content Container - z-10 se 3D ke upar dikhega */}
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Welcome Text - Chhota welcome message */}
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-4 sm:mb-6 animate-fade-in">
              Welcome to Fusion Media
            </p>

            {/* Main Heading - Bada title */}
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 sm:mb-8 animate-slide-up">
              We Build
              <br />
              <span className="text-muted-foreground">Digital Excellence</span>
            </h1>

            {/* Description - Company ke baare mein mukhtasar */}
            <p
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12 animate-slide-up px-4"
              style={{ animationDelay: "0.1s" }}
            >
              A forward-thinking agency delivering innovative solutions for
              businesses that demand excellence. We transform ideas into reality.
            </p>

            {/* CTA Buttons - Action buttons */}
            <div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-slide-up px-4"
              style={{ animationDelay: "0.2s" }}
            >
              {/* Primary Button - Contact page pe le jayega */}
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto group">
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>

              {/* Secondary Button - About page pe le jayega */}
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* ============================================
              STATS SECTION - Company ki achievements
              Grid layout - 2 columns mobile pe, 4 columns desktop pe
              ============================================ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-16 sm:mt-24 max-w-4xl mx-auto px-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                {/* Stat Number - Bada number */}
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">
                  {stat.number}
                </div>
                {/* Stat Label - Chhota text */}
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES SECTION - Humari services
          ============================================ */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
              Our Services
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              What We Do Best
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground px-4">
              We offer a comprehensive suite of digital services designed to help
              your business thrive in the digital age.
            </p>
          </div>

          {/* ============================================
              SERVICES GRID - Services cards
              1 column mobile, 2 tablet, 3 desktop
              ============================================ */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-6 sm:p-8 border border-border rounded-lg hover:bg-secondary transition-all duration-300"
              >
                {/* Service Icon */}
                <service.icon
                  className="h-8 w-8 sm:h-10 sm:w-10 mb-4 sm:mb-6 group-hover:scale-110 transition-transform"
                  strokeWidth={1.5}
                />
                {/* Service Title */}
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                  {service.title}
                </h3>
                {/* Service Description */}
                <p className="text-sm sm:text-base text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;