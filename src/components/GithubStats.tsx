import { useState } from "react";
import { motion } from "motion/react";
import { Github, GitPullRequest, GitFork, Star, BookOpen, MapPin, Eye, Activity, Terminal } from "lucide-react";

export default function GithubStats() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; count: number } | null>(null);

  // Generate simulated contributions data for the last 15 weeks (15 columns x 7 rows)
  const columns = 28;
  const rows = 7;
  const cellsCount = columns * rows;

  // Let's seed random-looking but realistic contributions
  const contributions = Array.from({ length: cellsCount }, (_, i) => {
    // Weekends (row 0 and 6) have lower, week midways have higher
    const row = i % rows;
    const rand = Math.random();
    let count = 0;
    if (rand > 0.4) {
      count = Math.floor(Math.random() * 6) + 1;
      if (row === 2 || row === 3 || row === 4) {
        count += Math.floor(Math.random() * 4);
      }
    }
    return {
      day: i,
      count
    };
  });

  const getCellColorClass = (count: number) => {
    if (count === 0) return "bg-[#0c052c] border border-white/2 hover:border-white/10";
    if (count <= 2) return "bg-green-950/45 border border-green-800/30 glow-blue";
    if (count <= 4) return "bg-green-800/60 border border-green-600/40 glow-purple";
    if (count <= 6) return "bg-green-600/70 border border-green-400/50";
    return "bg-neon-blue border border-white glow-blue";
  };

  const repos = [
    {
      name: "certiguard-backend",
      description: "Python FastAPI server orchestrating ResNet image tampering and EasyOCR extraction with 94.7% accuracy metrics.",
      stars: 12,
      forks: 4,
      lang: "Python",
      langColor: "bg-blue-400"
    },
    {
      name: "n8n-workflows-hub",
      description: "Production workflows for automated ticket parsing, system failover alerts, and AI studio database triggers.",
      stars: 8,
      forks: 3,
      lang: "JavaScript",
      langColor: "bg-yellow-400"
    },
    {
      name: "snehan-ai-portfolio",
      description: "Premium cinematic AI engineer showcase website with interactive chatbot, custom visual timeline, and sandbox console.",
      stars: 6,
      forks: 1,
      lang: "TypeScript",
      langColor: "bg-blue-500"
    }
  ];

  return (
    <section id="github" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-zinc-300 font-mono text-xs mb-3">
          <Github className="w-3.5 h-3.5" /> AGENT SYNCHRONIZATION
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          GitHub Terminal <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple">& Contribution Matrix</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-4 max-w-xl mx-auto">
          Synchronizing public modules, machine learning templates, and active code deployments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        {/* Left column: Profile Stats Display */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6">
          <div className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-neon-blue/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Git Profile Info */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple p-[1.5px] shrink-0">
                  <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center font-display font-bold text-white text-lg">
                    SS
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white font-display leading-tight">S. Snehan</h3>
                  <a 
                    href="https://github.com/snehan-s17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-neon-blue hover:underline"
                  >
                    @snehan-s17
                  </a>
                  <p className="text-[10px] text-zinc-500 font-mono mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" /> Dhanalakshmi Srinivasan College
                  </p>
                </div>
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-3 mb-6 bg-black/35 rounded-xl p-3 border border-white/5 text-center">
                <div>
                  <div className="text-base font-bold text-white font-mono">14</div>
                  <div className="text-[9px] text-zinc-500 font-mono uppercase">repos</div>
                </div>
                <div>
                  <div className="text-base font-bold text-neon-blue font-mono">742</div>
                  <div className="text-[9px] text-zinc-500 font-mono uppercase">contribs</div>
                </div>
                <div>
                  <div className="text-base font-bold text-neon-purple font-mono">42</div>
                  <div className="text-[9px] text-zinc-500 font-mono uppercase">followers</div>
                </div>
              </div>

              {/* Static specs / telemetry list */}
              <div className="space-y-3 font-mono text-xs text-zinc-400">
                <div className="flex justify-between border-b border-white/3 pb-1.5">
                  <span>DEPLOYED APPS:</span>
                  <span className="text-white font-semibold">3 Live</span>
                </div>
                <div className="flex justify-between border-b border-white/3 pb-1.5">
                  <span>WEBHOOK TRIGGERS:</span>
                  <span className="text-neon-blue">Active</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>FAV_LANGUAGE:</span>
                  <span className="text-neon-purple">Python // JS</span>
                </div>
              </div>
            </div>

            {/* Visit profile link */}
            <div className="pt-6 border-t border-white/5 mt-6">
              <a
                href="https://github.com/snehan-s17"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-neon-blue/20 hover:border-neon-blue/50 text-white rounded-lg text-xs font-mono font-bold uppercase flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Github className="w-4 h-4 text-neon-blue" />
                <span>Visit GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Contribution Graph + Featured repos */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-6">
          {/* Top: Contribution Calendar Visualizer */}
          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-mono text-zinc-300 font-bold uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-neon-blue animate-pulse" /> Code Contribution Matrix
              </h3>
              {hoveredCell && (
                <div className="px-2 py-0.5 rounded bg-[#0d0725] border border-neon-blue/30 text-[10px] text-neon-blue font-mono animate-fade-in">
                  Day {hoveredCell.day}: <strong>{hoveredCell.count} submissions</strong>
                </div>
              )}
            </div>

            {/* Simulated Grid of contributions */}
            <div className="overflow-x-auto pb-2 scrollbar-none">
              <div 
                className="grid gap-[3px] mx-auto" 
                style={{ 
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                  width: "100%",
                  minWidth: "480px"
                }}
              >
                {contributions.map((cell) => (
                  <div
                    key={cell.day}
                    className={`aspect-square rounded-[2px] transition-all duration-200 cursor-pointer ${getCellColorClass(cell.count)}`}
                    onMouseEnter={() => setHoveredCell({ day: cell.day + 1, count: cell.count })}
                    onMouseLeave={() => setHoveredCell(null)}
                  />
                ))}
              </div>
            </div>

            {/* Days of week helper and legend details */}
            <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-zinc-500 px-1">
              <span>Aug &apos;24 – Present</span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                <span className="w-2.5 h-2.5 bg-[#0c052c] rounded-[1px]" />
                <span className="w-2.5 h-2.5 bg-green-950/45 rounded-[1px]" />
                <span className="w-2.5 h-2.5 bg-green-800/60 rounded-[1px]" />
                <span className="w-2.5 h-2.5 bg-green-600/70 rounded-[1px]" />
                <span className="w-2.5 h-2.5 bg-neon-blue rounded-[1px]" />
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Bottom: Repos list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {repos.map((repo, idx) => (
              <div
                key={idx}
                className="glass-card rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-white font-mono font-bold mb-2 truncate">
                    <BookOpen className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span>{repo.name}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-normal line-clamp-3 mb-4">
                    {repo.description}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                    <span>{repo.lang}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-yellow-500/80" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork className="w-3 h-3 text-purple-400/80" /> {repo.forks}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
