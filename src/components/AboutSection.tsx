import { motion } from "motion/react";
import { User, GraduationCap, Award, Lightbulb, Workflow } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      <div className="text-center md:text-left mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-blue/20 bg-neon-blue/5 text-neon-blue font-mono text-xs mb-3">
          <User className="w-3.5 h-3.5" /> ABOUT THE ARCHITECT
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Pioneering the Space of <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Intelligent Automation</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: Summary text & key attributes */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 sm:p-8 flex-1"
          >
            <p className="text-zinc-300 leading-relaxed text-sm sm:text-base mb-6">
              I am a dedicated <strong className="text-white">B.Tech Artificial Intelligence and Data Science</strong> student at Dhanalakshmi Srinivasan Engineering College. Guided by a strong ambition to create tangible value on a global scale, I specialize in engineering AI-powered workflows, full-stack applications, and robust classification systems.
            </p>
            <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
              My core interests align at the intersection of <strong className="text-white text-neon-text">Generative AI, OCR (Optical Character Recognition), NLP, and CNNs</strong>, which I seamlessly glue together using automation orchestration tools like <strong className="text-white">n8n</strong>. My ultimate vision is to conceptualize, scale, and deliver impact-driven products that democratize intelligent computing.
            </p>

            {/* Core Values / Future vision mini cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-xl bg-white/3 border border-white/5 flex gap-3">
                <Lightbulb className="w-5 h-5 text-neon-blue shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono text-zinc-300 font-semibold mb-1 uppercase tracking-wider">AI Innovation</h4>
                  <p className="text-xs text-zinc-400">Pioneering clean vector embeddings and universal authentication engines index models.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/3 border border-white/5 flex gap-3">
                <Workflow className="w-5 h-5 text-neon-purple shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono text-zinc-300 font-semibold mb-1 uppercase tracking-wider">Smart Workflows</h4>
                  <p className="text-xs text-zinc-400">Developing low-latency pipelines that automate repetitive business procedures cleanly.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visual HUD display of stats & details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute top-[-10px] right-[-10px] w-28 h-28 bg-neon-blue/5 rounded-full blur-2xl" />
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-neon-blue/10 border border-neon-blue/25 text-neon-blue">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-neon-blue">UNDERGRADUATE STUDIES</span>
                <h3 className="text-lg font-display text-white font-bold leading-tight">Dhanalakshmi Srinivasan Engineering College</h3>
              </div>
            </div>
            
            <div className="border-t border-white/5 pt-4 mt-4 text-xs font-mono text-zinc-400 flex flex-col gap-2">
              <div className="flex justify-between">
                <span>DEGREE:</span>
                <span className="text-white font-semibold">B.Tech AI & Data Science</span>
              </div>
              <div className="flex justify-between">
                <span>TIMELINE:</span>
                <span className="text-white">2023 – 2027</span>
              </div>
              <div className="flex justify-between">
                <span>CURRENT PERFORMANCE:</span>
                <span className="text-neon-blue font-bold">7.5 CGPA</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-xl p-5 text-center flex flex-col justify-center">
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-neon-blue font-extrabold mb-1">
                20+
              </h3>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                AUTOMATIONS DESIGNED
              </span>
            </div>

            <div className="glass-card rounded-xl p-5 text-center flex flex-col justify-center">
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-neon-pink font-extrabold mb-1">
                100%
              </h3>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                COMMITMENT TO AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
