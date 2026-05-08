import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Play, Zap } from "lucide-react";

/**
 * Gio Network Home Page
 * Design: Cosmic Elegance - Deep space blacks with luxury gold accents
 * Typography: Playfair Display (serif) for headlines, Inter (sans-serif) for body
 */
export default function Home() {
  const [, navigate] = useLocation();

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
              className="text-foreground hover:text-accent transition-colors text-sm font-medium"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-background to-background pointer-events-none" />

        {/* Animated stars background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-1 h-1 bg-accent rounded-full animate-pulse" />
          <div className="absolute top-40 right-20 w-1 h-1 bg-secondary rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-accent rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-secondary rounded-full animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="container relative z-10 max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              GIO <span className="text-secondary">NETWORK</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Broadcasting excellence across the cosmos. Premium television content delivered with stellar quality and timeless elegance.
            </p>
            <p className="text-sm md:text-base text-muted mb-12 font-monospace">
              Formerly GioNewsNetwork — Your trusted source for quality entertainment
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => navigate("/live-tv")}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg glow-gold flex items-center gap-2 transition-all"
              >
                <Play className="w-5 h-5" />
                Watch Live
              </Button>
              <Button
                variant="outline"
                className="border-border hover:border-accent text-foreground hover:text-accent px-8 py-6 text-lg font-semibold rounded-lg transition-all"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 border-t border-border">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Premium Broadcasting Experience
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-card border border-border rounded-lg glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Live Broadcasting</h3>
              <p className="text-muted-foreground leading-relaxed">
                Watch premium content live with crystal-clear streaming quality and minimal latency across all devices.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-card border border-border rounded-lg glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-6">
                <Play className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Curated Content</h3>
              <p className="text-muted-foreground leading-relaxed">
                Handpicked programming featuring movies, news, and entertainment tailored for discerning viewers.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-card border border-border rounded-lg glow-gold hover:bg-card/80 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">24/7 Schedule</h3>
              <p className="text-muted-foreground leading-relaxed">
                Consistent programming throughout the day with detailed schedules and instant access to broadcast information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-slate-900/30 to-slate-800/30 border-t border-border">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience Premium Television
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join millions of viewers who trust Gio Network for quality entertainment and breaking news.
          </p>
          <Button
            onClick={() => navigate("/live-tv")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-6 text-lg font-semibold rounded-lg glow-gold"
          >
            Start Watching Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-background/50">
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
              <p className="text-sm text-muted-foreground">Broadcasting excellence across the cosmos.</p>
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
