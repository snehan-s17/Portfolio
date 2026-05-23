import { motion } from "motion/react";
import { Briefcase, Award, GraduationCap, MapPin, Calendar, CheckSquare, Zap } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      id: "internship",
      title: "AI & Machine Learning Intern",
      organization: "InternPe",
      date: "Nov 2024 - Dec 2024",
      category: "internship",
      bullets: [
        "Implemented basic Classification and Regression neural loops.",
        "Integrated classic Computer Vision pipelines for image matrix extraction.",
        "Optimized scikit-learn models reducing parameters for micro architectures."
      ],
      achievement: "Certified Completion & Project Delivery excellence"
    },
    {
      id: "hackathon",
      title: "Open Innovation Hackathon",
      organization: "AMC Engineering College",
      date: "August 2024",
      category: "hackathon",
      bullets: [
        "Architected standard prototype utilizing lightweight visual intelligence engines.",
        "Delivered a live developer deck to collegiate panels under tight hackathon timelines."
      ],
      achievement: "Recognized as Top Innovative Competitor in Computer Vision track"
    },
    {
      id: "learnathon",
      title: "AICTE Learnathon Elite Program",
      organization: "MHRD & AICTE Initiative",
      date: "June 2024",
      category: "certification",
      bullets: [
        "Engaged in 120+ hours of advanced machine learning pipelines research.",
        "Configured scalable analytics tools and studied neural gradient optimizations."
      ],
      achievement: "Elite Pass recipient with certificate of honor"
    },
    {
      id: "python",
      title: "Python Programming Course Core",
      organization: "Global Developers Guild",
      date: "March 2024",
      category: "certification",
      bullets: [
        "Mastered multi-threaded asynchronous scripts.",
        "Managed database adapter endpoints for complex JSON inputs."
      ],
      achievement: "Scored 98.4% on final automated terminal evaluation"
    },
    {
      id: "iit-workshop",
      title: "IIT Madras Machine Learning Workshop",
      organization: "IIT Madras (Research Department)",
      date: "Jan 2024",
      category: "workshop",
      bullets: [
        "Acquired first-principles familiarity with neural weight backpropagation.",
        "Analyzed transformer embeddings schemas and hyperparameter grids."
      ],
      achievement: "Official Workshop Certificate of Masterclass Mastery"
    },
    {
      id: "web-workshop",
      title: "Web Development & User Analytics Masterclass",
      organization: "DSEC Computer Association",
      date: "Oct 2023",
      category: "workshop",
      bullets: [
        "Explored user interface telemetry logs map matching.",
        "Built responsive interfaces utilizing standard responsive frameworks."
      ],
      achievement: "Won Best UI Prototype Design within the program"
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden px-4 max-w-7xl mx-auto">
      {/* Visual neon grid background details */}
      <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-violet/20 bg-neon-violet/5 text-neon-violet font-mono text-xs mb-3">
          <Award className="w-3.5 h-3.5 animate-bounce" /> TIME CHRONOLOGY
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
          Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Timeline Milestones</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-4 max-w-xl mx-auto">
          Academic achievements, corporate exposure, and hackathons illustrating consistent learning in AI automation and development.
        </p>
      </div>

      {/* Central Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Continuous tracking glow line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-neon-blue via-neon-purple to-transparent opacity-40 z-0" />

        <div className="space-y-12">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col md:flex-row items-start md:space-x-8 z-10 ${
                  isEven ? "md:flex-row-reverse md:space-x-reverse" : "md:flex-row"
                }`}
              >
                {/* Visual Timeline Bulb node */}
                <div className="absolute left-[13px] md:left-1/2 md:ml-[-7px] top-6 w-3.5 h-3.5 rounded-full bg-dark-bg border-2 border-neon-blue shadow-[0_0_10px_rgba(0,240,255,0.8)] z-20 shrink-0" />

                {/* Left/Right Container box space */}
                <div className="w-full md:w-1/2 pl-10 md:pl-0">
                  <div className="glass-card rounded-xl p-5 sm:p-6 border border-white/5 hover:border-white/10 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all duration-350">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-1 sm:items-center mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono bg-neon-purple/15 text-neon-purple border border-neon-purple/20 uppercase tracking-widest font-bold">
                        {exp.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{exp.date}</span>
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-medium text-white mb-0.5">
                      {exp.title}
                    </h3>
                    <p className="text-xs font-mono text-neon-blue mb-4">
                      {exp.organization}
                    </p>

                    {/* Bullet points mapping */}
                    <div className="space-y-2 mb-4">
                      {exp.bullets.map((bull, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-zinc-400 leading-normal">
                          <CheckSquare className="w-3.5 h-3.5 text-neon-blue mt-0.5 shrink-0" />
                          <span>{bull}</span>
                        </div>
                      ))}
                    </div>

                    {/* Achievement badge */}
                    {exp.achievement && (
                      <div className="pt-3 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-white">
                        <Zap className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                        <span className="text-purple-300 font-mono text-[11px] uppercase tracking-wider">RESULT: {exp.achievement}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating column spacer helper to align center timeline grid */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
