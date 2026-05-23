import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Code, Database, Server, CheckCircle2 } from "lucide-react";

interface SkillItem {
  name: string;
  level: number;
  icon?: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: any;
  skills: SkillItem[];
  color: string;
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const categories: SkillCategory[] = [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      icon: Cpu,
      color: "from-neon-blue to-neon-violet",
      skills: [
        { name: "Generative AI", level: 95 },
        { name: "Machine Learning", level: 90 },
        { name: "Agentic AI", level: 88 },
        { name: "CNN (Convolutional Neural Networks)", level: 85 },
        { name: "OCR Text Extraction", level: 90 },
        { name: "AI Automation", level: 92 },
        { name: "Python", level: 95 },
        { name: "Java", level: 80 }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      icon: Code,
      color: "from-neon-violet to-neon-purple",
      skills: [
        { name: "React", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "JavaScript (ES6+)", level: 92 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Framer Motion", level: 88 },
        { name: "Dynamic UI/UX Customization", level: 85 }
      ]
    },
    {
      id: "backend-tools",
      title: "Backend & Systems",
      icon: Database,
      color: "from-neon-purple to-neon-pink",
      skills: [
        { name: "n8n (Workflow Automation)", level: 95 },
        { name: "Node.js (Express)", level: 85 },
        { name: "Antigravity Platforms", level: 90 },
        { name: "Google AI Studio", level: 92 },
        { name: "IBM Cloud", level: 80 },
        { name: "GitHub / Git", level: 90 },
        { name: "VS Code Core API", level: 88 }
      ]
    }
  ];

  // Flat skills list or filtered categories
  const filteredCategories = activeTab === "all" 
    ? categories 
    : categories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      {/* Title */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-purple/20 bg-neon-purple/5 text-neon-purple font-mono text-xs mb-3">
          <Server className="w-3.5 h-3.5 animate-pulse" /> ENGINE CREDENTIALS
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Technological <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-violet to-neon-purple">Matrix & Stack</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-4 max-w-xl mx-auto">
          Deep-tech proficiency ranging from neural image systems and autonomous workflows to low-latency pixel performance.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 border ${
            activeTab === "all"
              ? "bg-gradient-to-r from-neon-blue/15 to-neon-violet/15 text-neon-blue border-neon-blue/40 shadow-[0_0_15px_rgba(0,240,255,0.15)]"
              : "glass-panel text-zinc-400 border-white/5 hover:border-white/10 hover:text-zinc-200"
          }`}
        >
          [ ALL SYSTEMS ]
        </button>
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 border flex items-center gap-2 ${
                activeTab === cat.id
                  ? "bg-gradient-to-r from-neon-blue/15 to-neon-violet/15 text-neon-blue border-neon-blue/40 shadow-[0_0_15px_rgba(0,240,255,0.15)]"
                  : "glass-panel text-zinc-400 border-white/5 hover:border-white/10 hover:text-zinc-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="space-y-10">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category) => (
            <motion.div
              layout
              key={category.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-6 sm:p-8 relative"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 relative">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">{category.title}</h3>
              </div>

              {/* Progress Rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {category.skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-zinc-200 flex items-center gap-1.5 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-neon-blue" />
                        {skill.name}
                      </span>
                      <span className="text-neon-purple font-semibold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full bg-white/5 border border-white/5 rounded-full h-[6px] overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
