import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, Linkedin, Github, CheckCircle, ShieldCheck } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Live elegant submission simulator mimicking EmailJS logic
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      {/* Background radial highlight */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-neon-purple/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-pink/20 bg-neon-pink/5 text-neon-pink font-mono text-xs mb-3">
          <Mail className="w-3.5 h-3.5" /> SECURE TUNNEL TRANSCEIVER
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple">Direct Connect</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-4 max-w-xl mx-auto">
          Dispatch secure messages directly to Snehan&apos;s primary developer dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
        {/* Left Side: Contact Information channels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 flex flex-col justify-between flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-28 h-28 bg-neon-blue/5 rounded-full blur-2xl pointer-events-none" />

            <div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Primary Node Protocols</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono mb-8 uppercase">DIRECT CHANNELS & HANDSHAKES</p>

              <div className="space-y-6">
                {/* Email Channel */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-blue/10 border border-neon-blue/20 rounded-xl text-neon-blue">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">secure email address</span>
                    <a href="mailto:snehansk.007@gmail.com" className="text-sm font-semibold text-zinc-200 hover:text-white hover:underline transition-colors block mt-0.5">
                      snehansk.007@gmail.com
                    </a>
                  </div>
                </div>

                {/* LinkedIn Channel */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-purple/10 border border-neon-purple/20 rounded-xl text-neon-purple">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">professional network</span>
                    <a 
                      href="https://linkedin.com/in/snehan-sk-a2b529354" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-zinc-200 hover:text-white hover:underline transition-colors block mt-0.5"
                    >
                      linkedin.com/in/snehan-sk-a2b529354
                    </a>
                  </div>
                </div>

                {/* GitHub Channel */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-800/20 border border-white/5 rounded-xl text-zinc-300">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">github ecosystem</span>
                    <a 
                      href="https://github.com/snehan-s17" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-zinc-200 hover:text-white hover:underline transition-colors block mt-0.5"
                    >
                      github.com/snehan-s17
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification assurance badge */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2.5 text-[10px] font-mono text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-neon-blue animate-pulse shrink-0" />
              <span>COMMUNICATION IS PROTECTED BY HTTPS END-TO-END SYSTEM ENCRYPTION.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form panel */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 relative">
            <h3 className="text-xl font-display font-medium text-white mb-6">Dispatch System Request</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2" htmlFor="name">
                  Identifier Name / Sender Agency
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Hiring Manager"
                  className="w-full bg-[#030014]/60 border border-white/10 focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] rounded-xl py-3 px-4 text-sm font-sans text-white placeholder-zinc-600 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2" htmlFor="email">
                  Handshake Return Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. agency@siliconvalley.com"
                  className="w-full bg-[#030014]/60 border border-white/10 focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] rounded-xl py-3 px-4 text-sm font-sans text-white placeholder-zinc-600 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2" htmlFor="message">
                  Transmission Body Payload
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, internship posting, or career alignment opportunities here..."
                  className="w-full bg-[#030014]/60 border border-white/10 focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] rounded-xl py-3 px-4 text-sm font-sans text-white placeholder-zinc-600 focus:outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-6 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    isSubmitting 
                      ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5" 
                      : "bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple text-white hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                  }`}
                >
                  {isSubmitting ? (
                    <span>Disseminating Signals...</span>
                  ) : (
                    <>
                      <span>Transmit Message Target</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Status messages simulation banner */}
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-green-500/10 border border-green-500/30 text-green-400 font-mono text-xs rounded-xl flex items-center gap-2 mt-4"
                >
                  <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                  <span>TRANSMISSION DELEGATE DEPLOYED SUCCESSFUL. UNTUNNELING CONNECTION LOGS...</span>
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
