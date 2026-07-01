import { useState } from "react";
import { ShieldCheck, Play, Key, Wrench, Database, FolderOpen, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SKILL_CATEGORIES } from "../data";

export default function Skills() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return <ShieldCheck className="text-emerald-400" size={18} />;
      case 1: return <Play className="text-indigo-400" size={18} />;
      case 2: return <Key className="text-cyan-400" size={18} />;
      case 3: return <Wrench className="text-amber-400" size={18} />;
      case 4: return <Database className="text-blue-400" size={18} />;
      default: return <FolderOpen className="text-purple-400" size={18} />;
    }
  };

  const getCategoryAccentColor = (index: number) => {
    switch (index) {
      case 0: return "from-emerald-500/10 to-emerald-400/5 border-emerald-500/20 text-emerald-400";
      case 1: return "from-indigo-500/10 to-indigo-400/5 border-indigo-500/20 text-indigo-400";
      case 2: return "from-cyan-500/10 to-cyan-400/5 border-cyan-500/20 text-cyan-400";
      case 3: return "from-amber-500/10 to-amber-400/5 border-amber-500/20 text-amber-400";
      case 4: return "from-blue-500/10 to-blue-400/5 border-blue-500/20 text-blue-400";
      default: return "from-purple-500/10 to-purple-400/5 border-purple-500/20 text-purple-400";
    }
  };

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex];

  return (
    <section id="skills" className="py-24 bg-grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Technical & Quality Competencies
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Exploring the full spectrum of my testing domain expertise. Select a category below to inspect concrete competency levels and active context tags.
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SKILL_CATEGORIES.map((cat, index) => {
            const isActive = activeCategoryIndex === index;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveCategoryIndex(index)}
                className={`flex items-center gap-2 px-4.5 py-3 rounded-xl border text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 border-indigo-500/30 text-white shadow-md shadow-indigo-500/5 font-bold"
                    : "bg-slate-900/30 border-white/5 text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {getCategoryIcon(index)}
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Selected Category Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Category Description Banner */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <motion.div
              key={activeCategoryIndex}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className={`p-6 rounded-2xl bg-gradient-to-br border text-left ${getCategoryAccentColor(activeCategoryIndex)}`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-950/40 flex items-center justify-center mb-5 text-white">
                {getCategoryIcon(activeCategoryIndex)}
              </div>
              <h3 className="font-display text-xl font-bold text-white tracking-tight mb-2">
                {activeCategory.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                {activeCategory.description}
              </p>
              
              <div className="flex items-center gap-2 border-t border-white/5 pt-4 text-[11px] font-mono text-slate-400">
                <Layers size={13} />
                <span>Includes {activeCategory.skills.length} verified modules</span>
              </div>
            </motion.div>
          </div>

          {/* Right panel: Comfort Level Bars Grid */}
          <div className="lg:col-span-8">
            <motion.div 
              key={activeCategoryIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {activeCategory.skills.map((skill, sIdx) => (
                <div
                  key={skill.name}
                  className="p-5 rounded-2xl glass-card text-left space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <h4 className="font-display font-bold text-sm sm:text-base text-white tracking-tight">
                        {skill.name}
                      </h4>
                      <span className="inline-block px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-slate-400 uppercase tracking-wider">
                        {skill.tag}
                      </span>
                    </div>
                    <div className="font-mono text-xs font-semibold text-brand-purple">
                      {skill.level}%
                    </div>
                  </div>

                  {/* Level Slider Bar */}
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: sIdx * 0.05 }}
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-purple rounded-full"
                    ></motion.div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
