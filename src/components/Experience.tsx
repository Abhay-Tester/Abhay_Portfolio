import { useState } from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { EXPERIENCE } from "../data";

export default function Experience() {
  const [activeExpIndex, setActiveExpIndex] = useState(0);

  const activeExp = EXPERIENCE[activeExpIndex];

  return (
    <section id="experience" className="py-24 bg-grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Professional Experience
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            A history of enhancing quality assurance frameworks, driving team alignments, and executing bulletproof regression coverage.
          </motion.p>
        </div>

        {/* Experience Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left: Company List selection */}
          <div className="lg:col-span-4 flex flex-col gap-2 w-full">
            {EXPERIENCE.map((exp, index) => {
              const isActive = activeExpIndex === index;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveExpIndex(index)}
                  className={`w-full p-4.5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                    isActive
                      ? "bg-slate-900 border-indigo-500/30 text-white shadow-md shadow-indigo-500/5 font-bold"
                      : "bg-slate-900/20 border-white/5 text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="font-display font-bold text-sm sm:text-base text-white">
                      {exp.company}
                    </div>
                    <div className="font-mono text-[11px] text-indigo-400 font-semibold uppercase tracking-wider">
                      {exp.role}
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full bg-indigo-500 transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}></div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Experience Deck */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeExpIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-2xl glass-card space-y-6 text-left"
            >
              
              {/* Card Meta info */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-5">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-gradient">
                    {activeExp.role}
                  </h3>
                  <div className="font-display font-semibold text-white">
                    {activeExp.company}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} className="text-slate-500" />
                    {activeExp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} className="text-slate-500" />
                    {activeExp.location}
                  </span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Core Responsibilities
                </h4>
                <div className="space-y-2.5">
                  {activeExp.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      <Briefcase size={14} className="text-indigo-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Measurable Achievements block */}
              <div className="space-y-3 bg-indigo-500/5 rounded-xl p-4.5 border border-indigo-500/10">
                <h4 className="font-display font-semibold text-xs text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp size={14} />
                  Measurable Quality Achievements
                </h4>
                <div className="space-y-2.5 pt-1.5">
                  {activeExp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech list */}
              <div className="space-y-2.5 pt-2">
                <h4 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Active QA Toolset Deployed
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeExp.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/5 text-xs font-mono text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
