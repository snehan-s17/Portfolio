import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import BackgroundParticles from "./components/BackgroundParticles";
import FloatingBlobs from "./components/FloatingBlobs";
import LoadingScreen from "./components/LoadingScreen";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import GithubStats from "./components/GithubStats";
import ContactSection from "./components/ContactSection";
import Chatbot from "./components/Chatbot";

import { Terminal, Cpu, Bot, Award, CpuIcon, Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  // Update scroll calculations
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update Mouse glow tracking coords
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loading" exit={{ opacity: 0 }}>
            <LoadingScreen onComplete={() => setIsLoading(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative min-h-screen bg-[#030014] text-zinc-100 overflow-hidden text-sans selection:bg-neon-blue/30 selection:text-white"
          >
            {/* Scroll Progress Bar at very top */}
            <div 
              className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple z-50 transition-all duration-100"
              style={{ width: `${scrollProgress}%` }}
            />

            {/* Mouse cursor trail/glow background follow effect */}
            <div
              className="fixed w-[280px] h-[280px] rounded-full bg-neon-blue/8 blur-[90px] pointer-events-none z-10 transition-transform duration-200 ease-out hidden md:block"
              style={{
                transform: `translate(${cursorPos.x - 140}px, ${cursorPos.y - 140}px)`
              }}
            />

            {/* Core Background System Canvas & Blobs */}
            <BackgroundParticles />
            <FloatingBlobs />

            {/* Top Navigation Bar with glassmorphic style */}
            <header className="fixed top-0 left-0 right-0 z-40 glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center whitespace-nowrap">
              <div 
                onClick={() => scrollToSection("hero")}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-display font-black text-sm group-hover:shadow-[0_0_12px_rgba(0,240,255,0.6)] transition-all">
                  S
                </div>
                <div>
                  <h1 className="text-sm font-display font-extrabold tracking-wide text-white group-hover:text-neon-blue transition-colors">
                    S. SNEHAN
                  </h1>
                  <span className="text-[9px] font-mono text-zinc-400 block tracking-widest leading-none">AI // DEV</span>
                </div>
              </div>

              {/* Navigation Actions */}
              <nav className="hidden md:flex items-center gap-8 font-mono text-xs">
                <button 
                  onClick={() => scrollToSection("about")}
                  className="text-zinc-400 hover:text-neon-blue transition-colors font-semibold py-1 hover:border-b hover:border-neon-blue/40 cursor-pointer"
                >
                  .about()
                </button>
                <button 
                  onClick={() => scrollToSection("skills")}
                  className="text-zinc-400 hover:text-neon-blue transition-colors font-semibold py-1 hover:border-b hover:border-neon-blue/40 cursor-pointer"
                >
                  .skills()
                </button>
                <button 
                  onClick={() => scrollToSection("projects")}
                  className="text-zinc-400 hover:text-neon-blue transition-colors font-semibold py-1 hover:border-b hover:border-neon-blue/40 cursor-pointer"
                >
                  .projects()
                </button>
                <button 
                  onClick={() => scrollToSection("experience")}
                  className="text-zinc-400 hover:text-neon-blue transition-colors font-semibold py-1 hover:border-b hover:border-neon-blue/40 cursor-pointer"
                >
                  .milestones()
                </button>
                <button 
                  onClick={() => scrollToSection("github")}
                  className="text-zinc-400 hover:text-neon-blue transition-colors font-semibold py-1 hover:border-b hover:border-neon-blue/40 cursor-pointer"
                >
                  .terminal()
                </button>
              </nav>

              {/* Contact Button */}
              <button
                onClick={() => scrollToSection("contact")}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white hover:text-neon-blue rounded-xl text-xs font-mono font-bold tracking-wider uppercase border border-white/5 transition-all duration-300 hover:border-neon-blue/30 cursor-pointer"
              >
                Connect Tunnel
              </button>
            </header>

            {/* Layout Main Content Sections */}
            <main className="relative z-20 pt-16">
              
              {/* Hero Section */}
              <HeroSection 
                onNavigateToProjects={() => scrollToSection("projects")}
                onNavigateToContact={() => scrollToSection("contact")}
              />

              {/* About Area */}
              <AboutSection />

              {/* Skill set matrix grid */}
              <SkillsSection />

              {/* Repertoire projects catalogue */}
              <ProjectsSection />

              {/* Milestones and certificates chronology */}
              <ExperienceSection />

              {/* GitHub workspace dashboard */}
              <GithubStats />

              {/* Safe contact dispatcher pane */}
              <ContactSection />

            </main>

            {/* Footer with Minimal futuristic look */}
            <footer className="relative z-20 border-t border-white/5 bg-[#02000d]/90 py-12 px-6 text-center text-zinc-500 text-xs font-mono">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="text-left">
                  <p className="text-zinc-300 font-bold uppercase tracking-widest text-[11px] mb-1">S. SNEHAN</p>
                  <p className="text-[10px] text-zinc-600 block">B.Tech Artificial Intelligence // Class of 2027</p>
                </div>

                <div className="flex gap-4">
                  <a href="https://github.com/snehan-s17" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/3 border border-white/5 hover:border-neon-blue/30 text-zinc-400 hover:text-neon-blue transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://linkedin.com/in/snehan-sk-a2b529354" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/3 border border-white/5 hover:border-neon-purple/30 text-zinc-400 hover:text-neon-purple transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="mailto:snehansk.007@gmail.com" className="p-2 rounded-lg bg-white/3 border border-white/5 hover:border-neon-pink/30 text-zinc-400 hover:text-neon-pink transition-colors">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                <div className="text-right text-[10px]">
                  <span>Built with AI & Passion by </span>
                  <strong className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink">S. Snehan</strong>
                  <span className="block text-[8px] text-zinc-700 uppercase mt-1">SYS_DEEPLINK_AUTH: LICENSED_AVATAR</span>
                </div>
              </div>
            </footer>

            {/* Fixed Chatbot Widget AI Interface */}
            <Chatbot />

            {/* Floating back-to-top button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/5 hover:border-neon-blue/30 transition-all cursor-pointer shadow-lg"
                >
                  <ArrowUp className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
