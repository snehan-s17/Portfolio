import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareCode, Send, X, Bot, Terminal, ShieldAlert, BadgeInfo } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I am S. Snehan's AI Assistant Avatar. Ask me anything about his credentials, B.Tech AI student progress, CertiGuard detection engine, or n8n automations!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput("");
    
    // Add User message
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMsg,
          history: messages
        })
      });

      if (!response.ok) {
        throw new Error("Failed to receive valid connection state.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch (err) {
      console.error("Chat Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Exception encountered while linking neural synapse to server endpoint. Please verify server connection or environment credentials."
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {/* Floating Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 45 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple text-white flex items-center justify-center cursor-pointer shadow-[0_4px_25px_rgba(0,240,255,0.4)] border border-white/10 hover:scale-[1.08] transition-transform"
          >
            <Bot className="w-6 h-6 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Futuristic Chat Box Context */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="w-[330px] sm:w-[380px] h-[500px] glass-card border border-neon-blue/30 rounded-2xl flex flex-col justify-between overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
          >
            {/* Header section with terminal aesthetic */}
            <div className="p-4 bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border-b border-white/5 flex justify-between items-center relative">
              <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                <div>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-neon-blue" /> Snehan_Avatar_v1.2
                  </h4>
                  <span className="text-[9px] text-zinc-400 font-mono tracking-wide">COGNITIVE GROUNDING ONLINE</span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors cursor-pointer p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Stream scroll area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-[#030014]/60 to-[#0a0524]/60 relative">
              <div className="absolute inset-0 grid-overlay opacity-5 pointer-events-none" />
              
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-normal font-mono ${
                      msg.role === "user"
                        ? "bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-right"
                        : "bg-white/5 border border-white/5 text-zinc-100 text-left"
                    }`}
                  >
                    {/* Render basic markdown notation if present */}
                    <p className="whitespace-pre-wrap">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-neon-purple font-mono flex items-center gap-1.5 animate-pulse">
                    <span>Avatar processing query bytes...</span>
                  </div>
                </div>
              )}
              
              <div ref={bottomRef} />
            </div>

            {/* Message payload input form footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-black/40 border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query Snehan's specs..."
                className="flex-1 bg-[#030014]/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-neon-blue font-mono placeholder-zinc-600 focus:shadow-[0_0_10px_rgba(0,240,255,0.15)]"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-neon-blue text-white hover:shadow-[0_0_12px_rgba(0,240,255,0.4)] hover:scale-[1.03] transition-all flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
