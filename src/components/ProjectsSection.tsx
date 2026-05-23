import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Code, Globe, Terminal, Shield, ChevronRight, Eye, RefreshCw, Cpu, Activity, AlertCircle } from "lucide-react";

export default function ProjectsSection() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [demoState, setDemoState] = useState<{
    status: "idle" | "scanning" | "analyzing" | "completed";
    fileUploaded: boolean;
    analysisResult: {
      score: number;
      isLegit: boolean;
      detectedName: string;
      detectedCourse: string;
      logs: string[];
    } | null;
  }>({
    status: "idle",
    fileUploaded: false,
    analysisResult: null,
  });

  const projects = [
    {
      id: "certiguard",
      title: "CertiGuard",
      subtitle: "AI-based Universal Fake Certificate Detection System",
      description: "A secure verification platform using deep neural systems and advanced text alignment layers to identify manipulated credentials.",
      tech: ["OCR Engine", "CNN Classifier", "React", "Python (FastAPI)", "Vector Hash Validation"],
      features: [
        "Fully automated OCR OCR layout extraction",
        "CNN image tampering spotter with localized Heatmaps",
        "Deterministic verification hash matching algorithm",
        "Custom verification score based on neural reliability metrics"
      ],
      glow: "border-neon-blue bg-neon-blue/5 shadow-[0_0_20px_rgba(0,240,255,0.15)]",
      github: "https://github.com/snehan-s17",
      hasInteractiveDemo: true,
    },
    {
      id: "automation",
      title: "AI Automation Hub",
      subtitle: "Industrial Workflow Intelligence via n8n",
      description: "Complex server side process automation, routing tasks automatically, synchronizing datastores, and dispatching LLM prompts dynamically.",
      tech: ["n8n Orchestrator", "Gemini Node Builder", "Webhook Triggers", "NodeJS Proxy Server"],
      features: [
        "Autonomous email parsing & routing engine",
        "Dynamic content synthesis & slack trigger pipeline",
        "Automated scheduled backups & DB mapping",
        "Reduced manual backend steps by over 80%"
      ],
      glow: "border-neon-purple bg-neon-purple/5 shadow-[0_0_20px_rgba(189,0,255,0.15)]",
      github: "https://github.com/snehan-s17",
      hasInteractiveDemo: false,
    },
    {
      id: "ai-web-apps",
      title: "AI-Infused Fullstack Platforms",
      subtitle: "Next-Gen Intelligent SaaS Interfaces",
      description: "Stunning responsive cloud-native applications featuring deep AI agents, smart dashboard pipelines, and server-side model grounding.",
      tech: ["React (Vite)", "TailwindCSS v4", "Google AI Studio", "Lucide Layouts", "CJS Server Bundling"],
      features: [
        "Asynchronous vector semantic search mechanisms",
        "Streamlining workflow telemetry views",
        "Adaptive mobile-first desktop-polished cards",
        "Robust system integration templates"
      ],
      glow: "border-neon-pink bg-neon-pink/5 shadow-[0_0_20px_rgba(255,0,122,0.15)]",
      github: "https://github.com/snehan-s17",
      hasInteractiveDemo: false,
    }
  ];

  // CertiGuard Live Demo Simulator
  const startCertiGuardSimulation = () => {
    setDemoState({
      status: "scanning",
      fileUploaded: true,
      analysisResult: null
    });

    // Step 1: Scanning (OCR)
    setTimeout(() => {
      setDemoState(prev => ({ ...prev, status: "analyzing" }));
      
      // Step 2: Analyzing (CNN)
      setTimeout(() => {
        setDemoState(prev => ({
          ...prev,
          status: "completed",
          analysisResult: {
            score: 94.7,
            isLegit: true,
            detectedName: "S. Snehan",
            detectedCourse: "B.Tech Artificial Intelligence",
            logs: [
              "HUNCH_OCR: Extracted name S. SNEHAN matching criteria.",
              "HUNCH_OCR: Extracted subject B.TECH AI & DATA SCIENCE.",
              "CNN_MODEL_V2: Checking stamp metadata integrity... OK",
              "CNN_MODEL_V2: Evaluating background grid vectors... No manipulations found.",
              "SYS_CORRELATE: Target integrity matched with 94.7% authenticity score."
            ]
          }
        }));
      }, 1500);
    }, 1500);
  };

  const resetCertiGuardSimulation = () => {
    setDemoState({
      status: "idle",
      fileUploaded: false,
      analysisResult: null
    });
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      {/* Background blobs for Projects area */}
      <div className="absolute top-[20%] right-[5%] w-[30rem] h-[30rem] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-blue/20 bg-neon-blue/5 text-neon-blue font-mono text-xs mb-3">
          <FolderGit2 className="w-3.5 h-3.5" /> REPERTOIRE PORTFOLIO
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">SaaS & Models</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-4 max-w-xl mx-auto">
          Architecting real-world web experiences matching autonomous background agents and computer vision pipelines.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`glass-card rounded-2xl p-6 flex flex-col justify-between border border-white/5 hover:border-white/10 transition-all duration-300 relative group`}
          >
            {/* Top info */}
            <div>
              {/* Card visual glowing border accent on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/0 via-neon-purple/0 to-white/0 group-hover:from-neon-blue/5 group-hover:to-neon-purple/5 transition-all duration-500 rounded-2xl pointer-events-none" />

              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono tracking-widest text-neon-blue/80 uppercase">SYSTEM_NODE_{project.id.toUpperCase()}</span>
                {project.hasInteractiveDemo && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-neon-blue/15 text-neon-blue border border-neon-blue/20 animate-pulse">
                    LIVE SIMULATOR
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-display font-medium text-white mb-1 group-hover:text-neon-blue transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-mono text-purple-300 mb-4 font-semibold">{project.subtitle}</p>
              
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Specs bullet listing */}
              <div className="space-y-2.5 mb-6">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Key Integrity Metrics:</h4>
                {project.features.map((feat, index) => (
                  <div key={index} className="flex items-start gap-2 text-xs text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech tags & CTAs */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-zinc-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
                {project.hasInteractiveDemo && (
                  <button
                    onClick={() => {
                      setActiveDemo(project.id);
                      resetCertiGuardSimulation();
                    }}
                    className="px-4 py-2 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue rounded-lg text-xs font-mono font-bold tracking-wider uppercase border border-neon-blue/20 hover:border-neon-blue/40 flex items-center gap-1.5 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Demo Console</span>
                  </button>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-mono font-bold tracking-wider uppercase border border-white/5 flex items-center gap-1.5 transition-all"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CertiGuard Live Simulation Sandbox Panel */}
      <AnimatePresence>
        {activeDemo === "certiguard" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full glass-card rounded-2xl p-6 sm:p-8 border border-neon-blue/30 relative overflow-hidden"
          >
            <div className="absolute top-1 right-2 flex gap-1">
              <button
                onClick={() => setActiveDemo(null)}
                className="text-zinc-500 hover:text-white font-mono text-sm p-2 uppercase"
              >
                [ CLOSE CONSOLE ]
              </button>
            </div>

            <h3 className="text-xl font-display font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-neon-blue animate-pulse" /> CertiGuard Sandbox Console // v1.2-alpha
            </h3>
            <p className="text-xs font-mono text-zinc-400 mb-6">
              Interactively test the AI model's certificate credibility matching.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Left Column: Actions */}
              <div className="flex flex-col justify-between p-4 bg-black/40 border border-white/5 rounded-xl">
                <div>
                  <h4 className="text-xs font-mono text-zinc-300 font-bold uppercase mb-3 text-neon-blue">
                    Verification Sandbox Actions
                  </h4>
                  <p className="text-xs text-zinc-400 leading-normal mb-6">
                    Launch the visual simulated extraction to see OCR reading text labels combined with local ResNet CNN looking for structural image manipulation.
                  </p>
                </div>

                <div className="flex gap-2">
                  {demoState.status === "idle" ? (
                    <button
                      onClick={startCertiGuardSimulation}
                      className="px-5 py-3 bg-neon-blue text-white rounded-lg text-xs font-mono font-bold tracking-wider uppercase hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
                    >
                      <Cpu className="w-4 h-4 animate-spin" /> Load & Verify Sample Credential
                    </button>
                  ) : (
                    <button
                      onClick={resetCertiGuardSimulation}
                      className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 border border-white/5"
                    >
                      <RefreshCw className="w-4 h-4" /> Reset Simulator
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Virtual Terminal Status Readout */}
              <div className="bg-[#050210] border border-white/5 rounded-xl p-5 font-mono text-xs flex flex-col justify-between min-h-48 relative">
                {/* Visual grid */}
                <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />

                <div className="relative z-10 flex justify-between items-center text-[10px] text-zinc-500 border-b border-white/5 pb-2 mb-3">
                  <span>TERMINAL FEED // CERTIGUARD_CORE</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${demoState.status === "completed" ? "bg-green-500 animate-pulse" : "bg-yellow-500 animate-pulse"}`} />
                    <span>STATUS: {demoState.status.toUpperCase()}</span>
                  </div>
                </div>

                {/* Log messages scroll */}
                <div className="relative z-10 flex-grow text-zinc-300 space-y-2 font-mono text-[11px] h-32 overflow-y-auto pt-1 pr-1">
                  {demoState.status === "idle" && (
                    <div className="text-zinc-500 text-center flex flex-col items-center justify-center h-full">
                      <Terminal className="w-6 h-6 mb-1 text-zinc-600 animate-pulse" />
                      <span>Ready. Initiate validation to read system data logs.</span>
                    </div>
                  )}

                  {demoState.status === "scanning" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-neon-blue flex items-center gap-2 animate-pulse font-semibold"
                    >
                      <Activity className="w-3.5 h-3.5 animate-spin" />
                      <span>&gt; SCANNING DOCUMENT BOUNDS AND OCR TEXT PIXELS...</span>
                    </motion.div>
                  )}

                  {demoState.status === "analyzing" && (
                    <div className="space-y-2">
                      <div className="text-neon-blue">&gt; SCANNING COMPLETE...</div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-neon-purple flex items-center gap-2 animate-pulse font-semibold"
                      >
                        <Cpu className="w-3.5 h-3.5 animate-spin" />
                        <span>&gt; PARSING STAMP INTEGRITY & METADATA VECTORS...</span>
                      </motion.div>
                    </div>
                  )}

                  {demoState.status === "completed" && demoState.analysisResult && (
                    <div className="space-y-1.5 text-left text-[11px]">
                      {demoState.analysisResult.logs.map((logStr, lIdx) => (
                        <div key={lIdx} className="text-zinc-300">
                          {logStr}
                        </div>
                      ))}
                      <div className="pt-2 border-t border-white/5 flex flex-wrap justify-between items-center mt-3 gap-2">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-green-400" />
                          <span className="text-green-400 font-bold uppercase">SEC_INTEGRITY: LEGITIMATE</span>
                        </div>
                        <div className="text-right">
                          <span className="text-zinc-500">CONFIDENCE: </span>
                          <span className="text-neon-blue font-bold text-sm tracking-wider">{demoState.analysisResult.score}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
