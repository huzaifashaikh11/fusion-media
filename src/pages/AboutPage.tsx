// ============================================
// ABOUT PAGE - Company ke baare mein page
// Is page pe humari values aur mission dikhti he
// ============================================

import { Target, Lightbulb, Users, Award, Clock, Heart } from "lucide-react"; // Icons import

// ============================================
// VALUES DATA - Company ki core values
// Ye humari company ki buniyadi values hain
// ============================================
const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower businesses with cutting-edge digital solutions that drive growth and create lasting impact in the modern marketplace.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We embrace the latest technologies and methodologies to deliver solutions that are not just current, but future-ready.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description:
      "Your success is our success. We work collaboratively with our clients to understand their unique needs and exceed expectations.",
  },
];

// ============================================
// TEAM STATS - Team ke baare mein numbers
// ============================================
const teamStats = [
  { icon: Award, number: "10+", label: "Awards Won" }, // Jeetay huay awards
  { icon: Clock, number: "1.5+", label: "Years Experience" }, // Saalon ka tajurba
  { icon: Heart, number: "100%", label: "Client Satisfaction" }, // Client khushi
  { icon: Users, number: "8+", label: "Team Members" }, // Team members
];

// ============================================
// ABOUT PAGE COMPONENT
// ============================================
const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* ============================================
          HERO SECTION - Page ka main header
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            {/* Section Label - Chhota label */}
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
              About Us
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Crafting Digital
              <br />
              <span className="text-muted-foreground">Experiences Since 2024</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground px-4">
              We are a team of passionate designers, developers, and strategists
              dedicated to creating exceptional digital products that make a
              difference. Our approach combines creativity with technical
              excellence.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          VALUES SECTION - Humari core values
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
              Our Values
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              What Drives Us
            </h2>
          </div>

          {/* ============================================
              VALUES GRID - Values cards
              1 column mobile, 3 columns desktop
              ============================================ */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-secondary p-6 sm:p-8 rounded-lg border border-border hover:border-foreground/20 transition-colors"
              >
                {/* Value Icon */}
                <value.icon className="h-8 w-8 sm:h-10 sm:w-10 mb-4 sm:mb-6" strokeWidth={1.5} />

                {/* Value Title */}
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                  {value.title}
                </h3>

                {/* Value Description */}
                <p className="text-sm sm:text-base text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          STORY SECTION - Humari kahani
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                From Vision to Reality
              </h2>
            </div>

            {/* Story Content - Do paragraphs */}
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground">
              <p>
                Founded in 2024, Fusion Media started with a simple vision: to bridge 
                the gap between businesses and their digital potential. What began as 
                a small team of three has grown into a full-service digital agency 
                with over 8+ Talented professionals.
              </p>
              <p>
                Over the years, we've had the privilege of working with startups, 
                enterprises, and everything in between. Our journey has been marked 
                by continuous learning, adaptation, and an unwavering commitment to 
                delivering excellence.
              </p>
              <p>
                Today, we continue to push boundaries, embrace new technologies, and 
                help our clients navigate the ever-evolving digital landscape. Our 
                success is measured by the success of our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          TEAM STATS SECTION - Team achievements
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
              Our Achievements
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Numbers That Speak
            </h2>
          </div>

          {/* ============================================
              STATS GRID - Stats cards
              2 columns mobile, 4 columns desktop
              ============================================ */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
            {teamStats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 sm:p-6 bg-secondary rounded-lg border border-border"
              >
                {/* Stat Icon */}
                <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-3 sm:mb-4 text-muted-foreground" />

                {/* Stat Number */}
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">
                  {stat.number}
                </div>

                {/* Stat Label */}
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;