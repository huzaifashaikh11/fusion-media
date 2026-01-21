// ============================================
// CONTACT PAGE - Rabta karne ka page
// Is page pe contact form aur company details hain
// ============================================

import { useState } from "react"; // React hook form state ke liye
import { Button } from "../components/ui/button"; // Custom button
import { Input } from "../components/ui/input"; // Text input field
import { Textarea } from "../components/ui/textarea"; // Bada text area
import { Label } from "../components/ui/label"; // Form labels
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react"; // Icons
import { useToast } from "../hooks/use-toast"; // Toast notifications

// ============================================
// CONTACT INFO - Company ki contact details
// ============================================
const contactInfo = [
  {
    icon: Mail,
    title: "Email Us", // Email bhejein
    details: ["hello@fusionmedia.com", "support@fusionmedia.com"],
  },
  {
    icon: Phone,
    title: "Call Us", // Phone karein
    details: ["+92 370 3076472", ""],
  },
  {
    icon: MapPin,
    title: "Visit Us", // Office address
    details: ["Karachi", "Pakistan, Sindh"],
  },
  {
    icon: Clock,
    title: "Working Hours", // Kaam ke auqaat
    details: ["Monday - Friday: 9PM - 7AM", "Weekend: Also Open"],
  },
];

// ============================================
// CONTACT PAGE COMPONENT
// ============================================
const ContactPage = () => {
  // ============================================
  // STATE MANAGEMENT - Form data aur loading state
  // ============================================
  const { toast } = useToast(); // Toast notifications ke liye
  const [isSubmitting, setIsSubmitting] = useState(false); // Form submit ho raha he ya nahi

  // Form ki initial values
  const [formData, setFormData] = useState({
    name: "", // Naam
    email: "", // Email address
    phone: "", // Phone number (optional)
    subject: "", // Subject (optional)
    message: "", // Message
  });

  // ============================================
  // HANDLE CHANGE - Jab user input kare
  // ============================================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    // Form data update karo jab user type kare
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ============================================
  // HANDLE SUBMIT - Jab form submit ho
  // ============================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Page reload na ho
    setIsSubmitting(true); // Loading start

    // ============================================
    // VALIDATION - Check karo sab required fields bharay hain
    // ============================================
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Email format check karo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // ============================================
    // FORM SUBMISSION - Backend ko bhejo (simulation)
    // ============================================
   //  Backend Connection Start ---
    try {
     
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), 
      });

      if (response.ok) {
        // Step 2: Agar data save ho gaya to ye message dikhao
        toast({
          title: "Success!",
          description: "Data phpMyAdmin mein save ho gaya hai.",
        });
        
        // Step 3: Form ko khali kar do
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        throw new Error("Server error");
      }
    } catch (error) {
      // Step 4: Agar backend band ho ya koi masla aaye
      console.error("Backend Error:", error);
      toast({
        title: "Error",
        description: "Backend server (port 5000) nahi chal raha!",
        variant: "destructive",
      });
    } finally {
      // Step 5: Button ki loading band karo
      setIsSubmitting(false);
    }
  }; // Ye handleSubmit function ka aakhri bracket hai

  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* ============================================
          HERO SECTION - Page header
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            {/* Section Label */}
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
              Get In Touch
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Let's Work
              <br />
              <span className="text-muted-foreground">Together</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground px-4">
              Have a project in mind? We'd love to hear from you. Send us a
              message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          CONTACT SECTION - Form aur info
          ============================================ */}
      <section className="py-12 sm:py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {/* ============================================
                CONTACT INFO - Left side pe contact details
                ============================================ */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
                  Contact Information
                </h2>
                <p className="text-muted-foreground">
                  Feel free to reach out through any of the following channels.
                  We're always happy to hear from you.
                </p>
              </div>

              {/* Contact details cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    {/* Icon box */}
                    <div className="p-3 bg-secondary border border-border rounded-lg shrink-0">
                      <info.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
                    </div>

                    {/* Info text */}
                    <div>
                      <h3 className="font-semibold mb-1">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-sm sm:text-base text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ============================================
                CONTACT FORM - Right side pe form
                ============================================ */}
            <form
              onSubmit={handleSubmit}
              className="bg-secondary p-6 sm:p-8 rounded-lg border border-border space-y-4 sm:space-y-6"
            >
              {/* Name aur Email - 2 columns */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-background"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background"
                  />
                </div>
              </div>

              {/* Phone aur Subject - 2 columns */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Phone Field (Optional) */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-background"
                  />
                </div>

                {/* Subject Field (Optional) */}
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-background"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <Label htmlFor="message">
                  Message <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="bg-background resize-none"
                />
              </div>
              

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting}

              >               
                {isSubmitting ? (
                  "Sending..." // Jab submit ho raha ho
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              
            </form>
            
          </div>
          
        </div>
      </section>
    </div>
  );
};

export default ContactPage;