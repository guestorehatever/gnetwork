import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft, Mail, Phone, MapPin, Send, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Gio Network Contact Us Page
 * Design: Cosmic Elegance - Space-themed contact form
 * Features: Contact form with validation and submission feedback
 */

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactUs() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!formData.subject.trim()) {
      toast.error("Please select a subject");
      return;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter your message");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <h1 className="text-xl font-bold text-accent font-display">GIO</h1>
          </div>
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate("/")}
              className="text-foreground hover:text-accent transition-colors text-sm font-medium"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/live-tv")}
              className="text-foreground hover:text-accent transition-colors text-sm font-medium"
            >
              Live TV
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="text-accent text-sm font-medium"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-4">
        <div className="container max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <h1 className="text-5xl md:text-6xl font-bold mb-3">Contact Us</h1>
            <p className="text-lg text-muted-foreground">
              Have questions or feedback? We'd love to hear from you. Reach out to the Gio Network team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <div className="bg-card border border-border rounded-lg p-6 glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground text-sm">
                <a href="mailto:contact@gionetwork.com" className="hover:text-accent transition-colors">
                  contact@gionetwork.com
                </a>
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                We typically respond within 24 hours
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Phone</h3>
              <p className="text-muted-foreground text-sm">
                <a href="tel:+1-800-GIO-NEWS" className="hover:text-accent transition-colors">
                  +1 (800) 446-6397
                </a>
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Monday to Friday, 9 AM - 6 PM CDT
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Address</h3>
              <p className="text-muted-foreground text-sm">
                Gio Network Studios<br />
                Broadcasting Center<br />
                Chicago, IL 60601
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-lg p-8 glow-gold">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Send us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                />
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all cursor-pointer"
                >
                  <option value="">Select a subject...</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="advertising">Advertising & Partnerships</option>
                  <option value="feedback">Feedback & Suggestions</option>
                  <option value="careers">Career Opportunities</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={6}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-base font-semibold rounded-lg glow-gold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
                <Button
                  type="button"
                  onClick={() =>
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    })
                  }
                  variant="outline"
                  className="border-border hover:border-accent text-foreground hover:text-accent px-8 py-3 text-base font-semibold rounded-lg transition-all"
                >
                  Clear
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                * Required fields. We respect your privacy and will only use your information to respond to your inquiry.
              </p>
            </form>
          </div>

          {/* FAQ Section */}
          <div className="mt-12 bg-card border border-border rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Frequently Asked Questions</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-accent mb-2">How can I watch Gio Network?</h3>
                <p className="text-muted-foreground">
                  You can watch Gio Network live through our website. Visit the Live TV page to access today's broadcast and archives.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-accent mb-2">What is your broadcast schedule?</h3>
                <p className="text-muted-foreground">
                  Our programming runs from 12:00 PM to 8:00 PM CDT daily, featuring news, movies, and entertainment. Check the Live TV page for the complete schedule.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-accent mb-2">Do you offer advertising opportunities?</h3>
                <p className="text-muted-foreground">
                  Yes! We welcome advertising and partnership inquiries. Please select "Advertising & Partnerships" in the contact form above.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-accent mb-2">How can I submit content or ideas?</h3>
                <p className="text-muted-foreground">
                  We'd love to hear your ideas! Use the contact form and select "Feedback & Suggestions" to share your thoughts with our team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-background/50 mt-12">
        <div className="container max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-accent font-bold mb-4">About</h3>
              <p className="text-sm text-muted-foreground">Gio Network delivers premium television content with stellar quality.</p>
            </div>
            <div>
              <h3 className="text-accent font-bold mb-4">Navigation</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate("/")} className="hover:text-accent transition-colors">Home</button></li>
                <li><button onClick={() => navigate("/live-tv")} className="hover:text-accent transition-colors">Live TV</button></li>
                <li><button onClick={() => navigate("/contact")} className="hover:text-accent transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-accent font-bold mb-4">Legacy</h3>
              <p className="text-sm text-muted-foreground">Formerly GioNewsNetwork — your trusted broadcast source.</p>
            </div>
            <div>
              <h3 className="text-accent font-bold mb-4">Contact</h3>
              <p className="text-sm text-muted-foreground">contact@gionetwork.com</p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Gio Network. All rights reserved. | Premium Television Broadcasting</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
