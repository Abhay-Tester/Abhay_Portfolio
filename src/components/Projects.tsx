import { useState } from "react";
import { FolderGit2, ArrowUpRight, CheckCircle2, ShieldAlert, BookOpen, Layers, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "automation" | "api" | "manual">("all");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("redbus-automation");
  const [activeTabMap, setActiveTabMap] = useState<Record<string, "overview" | "challenges" | "learnings">>({});

  const filteredProjects = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  const getProjectTab = (projId: string) => {
    return activeTabMap[projId] || "overview";
  };

  const setProjectTab = (projId: string, tab: "overview" | "challenges" | "learnings") => {
    setActiveTabMap((prev) => ({ ...prev, [projId]: tab }));
  };

  const categories = [
    { label: "All Cases", id: "all" },
    { label: "Test Automation", id: "automation" },
    { label: "API Validation", id: "api" },
    { label: "Manual Strategy", id: "manual" },
  ] as const;

  return (
    <section id="projects" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Featured QA Engineering Projects
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Explore detailed case studies. Select a project to inspect specific architecture designs, manual traceability setups, core challenges faced, and automated execution results.
          </motion.p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs uppercase tracking-wider mr-2">
            <Filter size={12} />
            Filter By:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                filter === cat.id
                  ? "bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/10"
                  : "bg-slate-900/30 border-white/5 text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid/List Layout */}
        <div className="space-y-6 max-w-5xl mx-auto text-left">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => {
              const isExpanded = expandedProjectId === proj.id;
              const currentTab = getProjectTab(proj.id);

              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isExpanded
                      ? "bg-slate-900 border-indigo-500/20 shadow-xl shadow-brand-indigo/5"
                      : "bg-slate-900/40 hover:bg-slate-900/80 border-white/5"
                  }`}
                >
                  {/* Top Header Panel (Unexpanded overview clickable state) */}
                  <div
                    onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                    className="p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 ${
                        proj.category === "automation" 
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          : proj.category === "api"
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        <FolderGit2 size={22} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-lg text-white tracking-tight group-hover:text-indigo-400">
                            {proj.title}
                          </h3>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border ${
                            proj.category === "automation"
                              ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/10"
                              : proj.category === "api"
                              ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/10"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/10"
                          }`}>
                            {proj.category}
                          </span>
                        </div>
                        <p className="text-slate-400 text-xs sm:text-sm font-normal line-clamp-1 max-w-2xl">
                          {proj.description}
                        </p>
                      </div>
                    </div>

                    {/* Expand/Collapse Toggle Button */}
                    <div className="flex items-center gap-3 self-end md:self-center">
                      <span className="font-mono text-xs text-indigo-400 uppercase font-semibold hidden md:inline">
                        {isExpanded ? "Collapse Specs" : "View Case Study"}
                      </span>
                      <div className={`w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-300 transition-transform duration-300 ${isExpanded ? "rotate-180 text-white" : ""}`}>
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Expanded Specs Workspace */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="border-t border-white/5 bg-slate-950/40 overflow-hidden"
                      >
                        <div className="p-6 space-y-6">
                          
                          {/* Inner tab controls */}
                          <div className="flex border-b border-white/5 pb-2.5 gap-1.5">
                            <button
                              onClick={() => setProjectTab(proj.id, "overview")}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
                                currentTab === "overview"
                                  ? "bg-indigo-500/15 text-indigo-400"
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              <Layers size={13} />
                              Specifications
                            </button>
                            <button
                              onClick={() => setProjectTab(proj.id, "challenges")}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
                                currentTab === "challenges"
                                  ? "bg-indigo-500/15 text-indigo-400"
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              <ShieldAlert size={13} />
                              Challenges & Solution
                            </button>
                            <button
                              onClick={() => setProjectTab(proj.id, "learnings")}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
                                currentTab === "learnings"
                                  ? "bg-indigo-500/15 text-indigo-400"
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              <BookOpen size={13} />
                              Key Learnings
                            </button>
                          </div>

                          {/* Inner Tabs Display */}
                          <div className="min-h-32">
                            {currentTab === "overview" && (
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                <div className="md:col-span-8 space-y-4">
                                  <p className="text-slate-300 text-sm leading-relaxed font-normal">
                                    {proj.description}
                                  </p>
                                  
                                  <div className="space-y-2">
                                    <h4 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                      Technology Stack / Tools Used
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                      {proj.technologies.map((t) => (
                                        <span key={t} className="px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-xs text-indigo-300 font-mono">
                                          {t}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {/* Project Stats/KPI column */}
                                <div className="md:col-span-4 bg-slate-900/60 rounded-xl p-4 border border-white/5 flex flex-col justify-center space-y-4">
                                  <div className="text-xs font-mono font-semibold text-slate-400 uppercase border-b border-white/5 pb-2">
                                    Testing KPIs Achieved
                                  </div>
                                  <div className="space-y-3">
                                    {proj.stats?.map((stat) => (
                                      <div key={stat.label} className="flex justify-between items-center">
                                        <span className="text-xs text-slate-400">{stat.label}</span>
                                        <span className="font-mono text-sm font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-white/5">
                                          {stat.value}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}

                            {currentTab === "challenges" && (
                              <div className="space-y-4">
                                <div className="p-4.5 rounded-xl bg-rose-500/5 border border-rose-500/10 space-y-2">
                                  <h4 className="font-display font-semibold text-sm text-rose-400 flex items-center gap-1.5">
                                    <ShieldAlert size={15} />
                                    The Core QA Challenge
                                  </h4>
                                  <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
                                    {proj.challenges}
                                  </p>
                                </div>

                                <div className="p-4.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-2">
                                  <h4 className="font-display font-semibold text-sm text-emerald-400 flex items-center gap-1.5">
                                    <CheckCircle2 size={15} />
                                    The Executed Architecture Solution
                                  </h4>
                                  <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
                                    {proj.solution}
                                  </p>
                                </div>
                              </div>
                            )}

                            {currentTab === "learnings" && (
                              <div className="p-4.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 space-y-2.5">
                                <h4 className="font-display font-semibold text-sm text-indigo-400 flex items-center gap-1.5">
                                  <BookOpen size={15} />
                                  What Was Mastered & Grown
                                </h4>
                                <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
                                  {proj.learnings}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Action Link bar */}
                          <div className="flex items-center justify-between border-t border-white/5 pt-4">
                            <span className="font-mono text-[10px] text-slate-500">
                              REPORTER: ABHAY_S_TORIYA_QA
                            </span>
                            <div className="flex items-center gap-4">
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                              >
                                View Codebase Repository
                                <ArrowUpRight size={14} />
                              </a>
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
