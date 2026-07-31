"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaCodeBranch } from "react-icons/fa";

interface Commit {
  sha: string;
  message: string;
}

interface GithubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
    url: string;
  };
  payload: {
    commits?: Commit[];
    ref?: string;
  };
}

export function GithubActivity() {
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchActivity() {
      try {
        const res = await fetch("https://api.github.com/users/Udhayan27-Dev/events/public");
        if (!res.ok) throw new Error("Failed to fetch");
        const data: GithubEvent[] = await res.json();
        
        // Filter only for Push events that have commits
        const pushEvents = data.filter(
          (e) => e.type === "PushEvent" && e.payload.commits && e.payload.commits.length > 0
        );
        
        setEvents(pushEvents.slice(0, 15)); // Show the latest 15 push events
      } catch (error) {
        console.error("Error fetching GitHub activity:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchActivity();
  }, []);

  return (
    <div className="w-full relative bg-[#040404] py-16 border-y border-warm-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.03)_0%,rgba(0,0,0,0)_70%)] pointer-events-none"></div>
      
      <div className="max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-accent-primary/10 rounded-sm border border-accent-primary/20">
              <FaGithub size={36} className="text-accent-primary" />
            </div>
            <div>
              <h3 className="font-mono text-3xl font-bold text-warm-white uppercase tracking-wider mb-1">Live Commit Stream</h3>
              <p className="text-slate-gray font-sans text-sm">Real-time activity from github.com/Udhayan27-Dev</p>
            </div>
          </div>
          
          <a 
            href="https://github.com/Udhayan27-Dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 bg-accent-primary/10 border border-accent-primary/30 text-accent-primary font-mono text-sm tracking-widest uppercase hover:bg-accent-primary hover:text-near-black transition-colors rounded-sm"
          >
            View Full Profile
          </a>
        </div>

        {loading ? (
          <div className="w-full h-48 flex items-center justify-center">
            <div className="font-mono text-accent-primary animate-pulse tracking-widest uppercase">Initializing Stream...</div>
          </div>
        ) : (
          <div 
            ref={containerRef}
            className="flex gap-4 overflow-x-auto pb-8 custom-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#22c55e #0a0a0a' }}
          >
            {events.map((event, i) => {
              const commit = event.payload.commits?.[0];
              const repoName = event.repo.name.replace("Udhayan27-Dev/", "");
              const date = new Date(event.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
              
              return (
                <div 
                  key={event.id}
                  className="snap-start shrink-0 relative"
                  onMouseEnter={() => setHoveredEvent(event.id)}
                  onMouseLeave={() => setHoveredEvent(null)}
                >
                  {/* The visible commit block */}
                  <div className={`w-[60px] h-[60px] md:w-[80px] md:h-[80px] border flex items-center justify-center transition-all duration-300 cursor-pointer ${hoveredEvent === event.id ? 'bg-accent-primary border-accent-primary scale-110 shadow-[0_0_20px_rgba(34,197,94,0.4)] z-20 relative' : 'bg-[#0a0a0a] border-warm-white/10 hover:border-accent-primary/50'}`}>
                    <FaCodeBranch className={`text-xl md:text-2xl transition-colors ${hoveredEvent === event.id ? 'text-near-black' : 'text-slate-gray/50'}`} />
                  </div>

                  {/* Connecting Line */}
                  {i < events.length - 1 && (
                    <div className="absolute top-1/2 -right-4 w-4 h-[2px] bg-warm-white/10 -translate-y-1/2"></div>
                  )}

                  {/* Tooltip Popup */}
                  <AnimatePresence>
                    {hoveredEvent === event.id && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-[280px] md:w-[350px] bg-[#000500]/95 border border-accent-primary/40 p-5 rounded-sm backdrop-blur-xl shadow-[0_10px_40px_rgba(34,197,94,0.15)] z-50 pointer-events-none"
                      >
                        {/* Downward pointing triangle for tooltip */}
                        <div className="absolute -bottom-[9px] left-1/2 -translate-x-1/2 w-4 h-4 bg-[#000500]/95 border-b border-r border-accent-primary/40 rotate-45"></div>
                        
                        <div className="font-mono text-accent-primary text-xs uppercase tracking-widest font-bold mb-2 flex justify-between">
                          <span>{date}</span>
                          <span>Push</span>
                        </div>
                        <h4 className="text-warm-white font-mono font-bold text-lg mb-3 break-words leading-tight">{repoName}</h4>
                        <div className="bg-near-black/50 p-3 border border-warm-white/10 rounded-sm">
                          <p className="text-slate-gray font-sans text-sm line-clamp-3">
                            {commit?.message || "Updated repository"}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
