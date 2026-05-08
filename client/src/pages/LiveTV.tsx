import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { ArrowLeft, Zap } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Gio Network Live TV Page
 * Design: Cosmic Elegance - Space-themed with live broadcast tabs
 * Features: Today's broadcast, Yesterday's broadcast, and embedded schedule
 */

// Schedule data for today
const scheduleData = [
  { time: "12:00 PM", h: 12, m: 0, title: "Afternoon News", desc: "Latest national and local headlines, weather, and business updates.", rating: null },
  { time: "1:00 PM", h: 13, m: 0, title: "Disney Movie – Aladdin (1992)", desc: "The classic tale of a street-smart boy, a princess, and a larger-than-life Genie.", rating: "G" },
  { time: "2:30 PM", h: 14, m: 30, title: "Quick Break / Promos & Local Updates", desc: "15 min buffer", rating: null },
  { time: "2:45 PM", h: 14, m: 45, title: "Disney Movie – Beauty and the Beast (1991)", desc: "The timeless story of love and looking beyond appearances.", rating: "G" },
  { time: "4:10 PM", h: 16, m: 10, title: "Promos / Short Segment / Lead-in to News", desc: "50 min buffer", rating: null },
  { time: "5:00 PM", h: 17, m: 0, title: "GioNews at 5", desc: "Your daily one-hour newscast with top stories, live reports, and expert analysis.", rating: null },
  { time: "6:00 PM", h: 18, m: 0, title: "Disney Movie – Toy Story (1995)", desc: "The original Pixar classic about toys that come to life.", rating: "G" },
  { time: "7:20 PM", h: 19, m: 20, title: "GioNews Evening Update & Signoff", desc: "Day recap, highlights, tomorrow's preview, and warm sign-off.", rating: null },
];

function ScheduleEntry({ item, status }: { item: typeof scheduleData[0]; status: "past" | "live" | "upcoming" }) {
  return (
    <div
      className={`border rounded-lg p-4 mb-3 transition-all ${
        status === "live"
          ? "bg-slate-900/40 border-accent shadow-lg shadow-accent/20"
          : status === "past"
            ? "bg-slate-900/20 border-border/50 opacity-50"
            : "bg-card border-border hover:border-accent/50"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-accent font-mono text-sm font-bold">{item.time}</span>
            {status === "live" && (
              <span className="inline-block px-2 py-1 bg-accent text-accent-foreground text-xs font-bold rounded animate-pulse">
                ● LIVE
              </span>
            )}
            {item.rating && (
              <span className="inline-block px-2 py-1 border border-border text-muted-foreground text-xs font-mono rounded">
                {item.rating}
              </span>
            )}
          </div>
          <h3 className="text-foreground font-semibold text-base mb-1">{item.title}</h3>
          <p className="text-muted-foreground text-sm">{item.desc}</p>
        </div>
      </div>
      {status === "live" && (
        <div className="mt-3 h-1 bg-accent/20 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent to-secondary w-1/3 rounded-full" />
        </div>
      )}
    </div>
  );
}

function Schedule() {
  const [currentLiveIndex, setCurrentLiveIndex] = useState(-1);

  useEffect(() => {
    const updateLiveIndex = () => {
      const now = new Date();
      const cstStr = now.toLocaleString("en-US", { timeZone: "America/Chicago" });
      const cst = new Date(cstStr);
      const nowMins = cst.getHours() * 60 + cst.getMinutes();

      let liveIdx = -1;
      for (let i = 0; i < scheduleData.length - 1; i++) {
        const startMins = scheduleData[i].h * 60 + scheduleData[i].m;
        const endMins = scheduleData[i + 1].h * 60 + scheduleData[i + 1].m;
        if (nowMins >= startMins && nowMins < endMins) {
          liveIdx = i;
          break;
        }
      }
      setCurrentLiveIndex(liveIdx);
    };

    updateLiveIndex();
    const interval = setInterval(updateLiveIndex, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3">
      {scheduleData.map((item, i) => {
        let status: "past" | "live" | "upcoming" = "upcoming";
        if (i < currentLiveIndex) status = "past";
        else if (i === currentLiveIndex) status = "live";

        return <ScheduleEntry key={i} item={item} status={status} />;
      })}
    </div>
  );
}

export default function LiveTV() {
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
              className="text-accent text-sm font-medium"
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

      {/* Main Content */}
      <div className="pt-24 pb-12 px-4">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <h1 className="text-5xl md:text-6xl font-bold mb-3">Live Broadcast</h1>
            <p className="text-lg text-muted-foreground">
              Watch Gio Network live and explore today's programming schedule
            </p>
          </div>

          {/* Broadcast Tabs */}
          <Tabs defaultValue="today" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-card border border-border rounded-lg p-1 mb-8">
              <TabsTrigger
                value="today"
                className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded"
              >
                Today's Broadcast
              </TabsTrigger>
              <TabsTrigger
                value="yesterday"
                className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded"
              >
                Yesterday's Broadcast
              </TabsTrigger>
            </TabsList>

            {/* Today's Broadcast */}
            <TabsContent value="today" className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6 glow-gold">
                <h2 className="text-2xl font-bold mb-4 text-accent">Today's Live Stream</h2>
                <div className="aspect-video bg-slate-900/50 rounded-lg flex items-center justify-center border border-border/50 mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-accent-foreground" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-foreground font-semibold mb-2">Rumble Embed: Today's Stream</p>
                    <p className="text-muted-foreground text-sm">
                      Video ID: v77dyxg
                    </p>
                  </div>
                </div>
                <div id="rumble_v77dyxg" className="mb-6" />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `!function(r,u,m,b,l,e){r._Rumble=b,r[b]||(r[b]=function(){(r[b]._=r[b]._||[]).push(arguments);if(r[b]._.length==1){l=u.createElement(m),e=u.getElementsByTagName(m)[0],l.async=1,l.src="https://rumble.com/embedJS/u4pe29s"+(arguments[1].video?'.'+arguments[1].video:'')+"/?url="+encodeURIComponent(location.href)+"&args="+encodeURIComponent(JSON.stringify([].slice.apply(arguments))),e.parentNode.insertBefore(l,e)}})}(window, document, "script", "Rumble");`,
                  }}
                />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `Rumble("play", {"video":"v77dyxg","div":"rumble_v77dyxg"});`,
                  }}
                />
              </div>

              {/* Today's Schedule */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6 text-foreground">Today's Schedule</h2>
                <Schedule />
              </div>
            </TabsContent>

            {/* Yesterday's Broadcast */}
            <TabsContent value="yesterday" className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6 glow-gold">
                <h2 className="text-2xl font-bold mb-4 text-accent">Yesterday's Stream</h2>
                <div className="aspect-video bg-slate-900/50 rounded-lg flex items-center justify-center border border-border/50 mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-accent-foreground" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-foreground font-semibold mb-2">Rumble Embed: Yesterday's Stream</p>
                    <p className="text-muted-foreground text-sm">
                      Video ID: v77ccxg
                    </p>
                  </div>
                </div>
                <div id="rumble_v77ccxg" className="mb-6" />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `!function(r,u,m,b,l,e){r._Rumble=b,r[b]||(r[b]=function(){(r[b]._=r[b]._||[]).push(arguments);if(r[b]._.length==1){l=u.createElement(m),e=u.getElementsByTagName(m)[0],l.async=1,l.src="https://rumble.com/embedJS/u4pe29s"+(arguments[1].video?'.'+arguments[1].video:'')+"/?url="+encodeURIComponent(location.href)+"&args="+encodeURIComponent(JSON.stringify([].slice.apply(arguments))),e.parentNode.insertBefore(l,e)}})}(window, document, "script", "Rumble");`,
                  }}
                />
                <script
                  dangerouslySetInnerHTML={{
                    __html: `Rumble("play", {"video":"v77ccxg","div":"rumble_v77ccxg"});`,
                  }}
                />
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-4 text-foreground">Archive Information</h2>
                <p className="text-muted-foreground">
                  Yesterday's broadcast is available for viewing. Check back regularly for archived content and replays of your favorite programs.
                </p>
              </div>
            </TabsContent>
          </Tabs>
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
