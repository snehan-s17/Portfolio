import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Terminal, ShieldAlert } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const bootLogs = [
    "LOADING NEURAL NETWORKS...",
    "INITIALIZING VECTOR GRAPH ARCH...",
    "CONNECTING SNEHAN'S PROFILE WORKFLOWS...",
    "ESTABLISHING SECURE PORTFOLIO GATEWAY...",
    "COMPUTING ENGINES & CNN MODEL WEIGHTS...",
    "SYNAPSE ROUTING COMPLETE. BOOTING CORE CORE..."
  ];

  useEffect(() => {
    // Dynamic progressive update
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        
        // Random intervals of increment
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, prev + increment);
      });
    }, 110);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    // Rotate logs based on progress thresholds
    if (progress < 15) setStatusIndex(0);
    else if (progress < 35) setStatusIndex(1);
    else if (progress < 55) setStatusIndex(2);
    else if (progress < 75) setStatusIndex(3);
    else if (progress < 92) setStatusIndex(4);
    else setStatusIndex(5);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 bg-[#030014] z-50 flex flex-col items-center justify-center p-6 text-white text-sans overflow-hidden"
    >
      {/* Sci Fi Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />

      {/* Cybernetic Circle HUD */}
      <div className="relative mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="w-24 h-24 rounded-full border border-dashed border-neon-blue/30 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-18 h-18 rounded-full border border-double border-neon-purple/50 flex items-center justify-center"
          />
        </motion.div>
        
        {/* Core processor Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu className="w-8 h-8 text-neon-blue animate-pulse" />
        </div>
      </div>

      {/* Title */}
      <div className="text-center z-10 max-w-md w-full">
        <h2 className="text-sm font-mono tracking-[0.3em] text-neon-blue/85 uppercase mb-1 flex items-center justify-center gap-2">
          <Terminal className="w-4 h-4 text-neon-blue animate-pulse" /> System Interface Boot
        </h2>
        <h1 className="text-2xl font-display font-medium tracking-tight text-white mb-6">
          S. SNEHAN // PORTFOLIO v2.5
        </h1>

        {/* Progress Bar Container */}
        <div className="w-full bg-[#0d0725] border border-white/5 rounded-full h-[6px] relative overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Stats and text display */}
        <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400 mb-8 px-1">
          <span className="text-neon-blue/70 font-semibold uppercase">SYS_LOAD: ON_STANDBY</span>
          <span className="text-neon-purple font-semibold">{progress}%</span>
        </div>

        {/* Terminal logs readout */}
        <div className="bg-[#050210] border border-white/5 rounded-lg p-3 h-20 flex flex-col justify-center items-start text-left font-mono text-xs text-neon-blue/80 w-full relative">
          <div className="absolute top-1.5 left-2 flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>
          <div className="pl-6 w-full text-zinc-300">
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIndex}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.15 }}
                className="truncate font-mono text-[11px] font-semibold text-neon-purple/90"
              >
                &gt; {bootLogs[statusIndex]}
              </motion.p>
            </AnimatePresence>
            <p className="text-[9px] text-[#00f0ff]/50 mt-1 uppercase">
              Secure Cloud-Native Tunnel: Online
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
