import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Download, Mail, Network, Cpu, Database, Award, Bot } from "lucide-react";

interface HeroSectionProps {
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
}

export default function HeroSection({ onNavigateToProjects, onNavigateToContact }: HeroSectionProps) {
  const roles = [
    "AI Engineer",
    "Full Stack Developer",
    "Gen AI Developer",
    "Machine Learning Enthusiast",
    "AI Automation Builder"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Handle mock download
  const handleDownloadResume = () => {
    // Elegant simulated resume alert or action
    alert("Resume download triggered (Sample Resume: S. Snehan - B.Tech AI & Data Science)");
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      
      {/* Dynamic tech badging floating layout (Left & Right relative ornaments) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Floating node 1 */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-[25%] left-[8%] md:left-[15%] glass-panel rounded-xl px-3 py-2 border border-neon-blue/20 flex items-center gap-2 text-xs text-neon-blue font-mono backdrop-blur-md hidden sm:flex shadow-lg"
        >
          <Cpu className="w-4 h-4" />
          <span>TensorFlow // PyTorch</span>
        </motion.div>

        {/* Floating node 2 */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut"} }
          className="absolute bottom-[28%] right-[8%] md:right-[15%] glass-panel rounded-xl px-3 py-2 border border-neon-purple/20 flex items-center gap-2 text-xs text-neon-purple font-mono backdrop-blur-md hidden sm:flex shadow-lg"
        >
          <Bot className="w-4 h-4" />
          <span>LLM Agentic Architectures</span>
        </motion.div>

        {/* Floating node 3 */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut"} }
          className="absolute top-[45%] right-[10%] glass-panel rounded-full p-2.5 border border-neon-pink/20 flex items-center justify-center text-neon-pink backdrop-blur-md hidden md:flex"
        >
          <Database className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Hero Central Elements */}
      <div className="text-center z-10 max-w-4xl relative">
        {/* Modern cybernetic pill badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-neon-blue/10 via-neon-purple/15 to-neon-pink/10 border border-neon-violet/30 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider text-neon-blue mb-8 backdrop-blur"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-neon-blue animate-pulse" />
          SYSTEM PROTOCOL ACTIVE • READY FOR HIRE
        </motion.div>

        {/* S. Snehan Header Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">S. </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple drop-shadow-[0_0_20px_rgba(0,240,255,0.4)]">
              Snehan
            </span>
          </h1>
        </motion.div>

        {/* Typewriter Cycler for role */}
        <div className="h-10 sm:h-12 flex items-center justify-center mb-8 relative">
          <AnimatePresence mode="wait">
            <motion.h3
              key={currentRoleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="text-lg sm:text-2xl md:text-3xl font-display text-zinc-300 font-medium tracking-wide flex items-center justify-center gap-2"
            >
              <Network className="w-5 h-5 sm:w-6 sm:h-6 text-neon-blue animate-pulse" />
              <span>{roles[currentRoleIndex]}</span>
            </motion.h3>
          </AnimatePresence>
        </div>

        {/* Short high-level introductory description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed mb-12"
        >
          AI & Data Science Architect designing standard OCR interfaces, 
          deep neural CNNs, and low-code n8n systems to build the next generation 
          of automated intelligent products.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center z-20"
        >
          <button
            onClick={onNavigateToProjects}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-neon-blue to-neon-violet hover:from-neon-blue hover:to-neon-purple rounded-xl font-display font-semibold text-white tracking-wide transition-all duration-300 transform hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] flex items-center justify-center gap-2 border border-white/10"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleDownloadResume}
            className="w-full sm:w-auto px-8 py-3.5 glass-panel hover:bg-white/10 text-zinc-200 hover:text-white rounded-xl font-display font-semibold tracking-wide transition-all duration-300 border border-white/10 flex items-center justify-center gap-2 transform hover:scale-[1.03]"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </button>

          <button
            onClick={onNavigateToContact}
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-neon-purple/50 drop-shadow-[0_0_10px_rgba(189,0,255,0.1)] hover:border-neon-purple rounded-xl font-display font-semibold text-zinc-300 hover:text-white tracking-wide transition-all duration-300 transform hover:scale-[1.03] flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-neon-purple" />
            <span>Contact Me</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
