import { useState } from "react";
import { GitBranch, Star, GitFork, GitPullRequest, Info, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function GitHubActivity() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; count: number } | null>(null);

  // Generate realistic commit distribution values for our QA engineer (15 weeks x 7 days)
  const totalWeeks = 24;
  const daysOfWeek = 7;
  const gridCells = Array.from({ length: totalWeeks * daysOfWeek }, (_, idx) => {
    // Generate organic patterns (high commits mid week, none on weekends)
    const day = idx % daysOfWeek;
    const isWeekend = day === 0 || day === 6;
    let count = 0;
    
    if (!isWeekend) {
      const seed = Math.sin(idx * 0.1) * Math.cos(idx * 0.05);
      count = seed > 0.4 ? Math.floor(seed * 8) + 2 : seed > 0 ? Math.floor(seed * 3) + 1 : 0;
    } else {
      count = Math.random() > 0.85 ? 1 : 0;
    }
    return { id: idx, day, count };
  });

  const getCellColor = (count: number) => {
    if (count === 0) return "bg-slate-900 border-white/5";
    if (count <= 2) return "bg-emerald-950 border-emerald-900/30";
    if (count <= 4) return "bg-emerald-800/80 border-emerald-700/30";
    if (count <= 7) return "bg-emerald-600/80 border-emerald-500/30";
    return "bg-emerald-400 border-emerald-300/30";
  };

  const mockRepos = [
    {
      name: "redbus-selenium-bdd",
      description: "Asynchronous bus-booking BDD automation test suite mapping multiple window handles and dynamic XPath locators.",
      stars: 12,
      forks: 4,
      lang: "Java",
      langColor: "bg-amber-600",
      coverage: "92% auto-coverage"
    },
    {
      name: "ecommerce-testng-pom",
      description: "Parallel testing e-commerce regression framework using ThreadLocal webdrivers, TestNG, and ExtentReports reporting dashboards.",
      stars: 18,
      forks: 7,
      lang: "Java",
      langColor: "bg-amber-600",
      coverage: "88% auto-coverage"
    },
    {
      name: "postman-rest-validation",
      description: "Microservice JSON Contract verification collections executing automated dynamic authentication checks.",
      stars: 14,
      forks: 2,
      lang: "JavaScript",
      langColor: "bg-yellow-500",
      coverage: "100% contracts passing"
    }
  ];

  const gitLogs = [
    {
      time: "2 hours ago",
      action: "Pushed 4 commits to",
      repo: "ecommerce-testng-pom",
      message: "Refactored ThreadLocal driver pool to support concurrent edge tests"
    },
    {
      time: "Yesterday",
      action: "Merged Pull Request #5 in",
      repo: "redbus-selenium-bdd",
      message: "Add explicit hover action handlers and dynamic calendar selectors"
    },
    {
      time: "3 days ago",
      action: "Created repository",
      repo: "postman-rest-validation",
      message: "Initialize Postman environment variables and contract JSON assertions"
    }
  ];

  return (
    <section id="github" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            GitHub QA Contributions & Repos
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            A visualization of codebase activity, direct open-source regression tests, and active repository commits.
          </motion.p>
        </div>

        {/* GitHub Contribution Graph Section */}
        <div className="max-w-4xl mx-auto rounded-2xl glass-card p-6 border border-white/5 space-y-6 text-left mb-10 relative">
          
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <GitBranch size={16} />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display font-bold text-sm sm:text-base text-white">
                  @abhaytoriya23 Activity Grid
                </h3>
                <p className="text-[11px] text-slate-400 font-mono">
                  Continuous Integration / Continuous Commit Metrics
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono bg-slate-950 px-2 py-1 rounded">
              <Info size={11} />
              <span>QA Assertions included inside commits</span>
            </div>
          </div>

          {/* Grid canvas wrapper */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>Nov</span>
              <span>Dec</span>
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>

            {/* Grid display */}
            <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2 pr-1 select-none">
              {gridCells.map((cell) => (
                <div
                  key={cell.id}
                  onMouseEnter={() => setHoveredCell({ day: cell.id, count: cell.count })}
                  onMouseLeave={() => setHoveredCell(null)}
                  className={`w-3.5 h-3.5 rounded-[3px] border transition-all duration-150 cursor-pointer hover:scale-115 hover:z-10 ${getCellColor(cell.count)}`}
                ></div>
              ))}
            </div>

            {/* Grid legend and cell status */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/5">
              <div className="flex items-center gap-1 font-mono text-[10px]">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-slate-900 border border-white/5"></div>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-950 border border-emerald-900/30"></div>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-800 border border-emerald-700/30"></div>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-600 border border-emerald-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 border border-emerald-300/30"></div>
                <span>More</span>
              </div>

              {/* Tooltip state */}
              <div className="h-5 flex items-center font-mono text-[10px] text-indigo-400">
                {hoveredCell ? (
                  <span className="animate-pulse">
                    {hoveredCell.count === 0 
                      ? "No test updates logged" 
                      : `${hoveredCell.count} automated assertions committed`}
                  </span>
                ) : (
                  <span className="text-slate-500">Hover squares to inspect commits</span>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Repos and Activity split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          
          {/* Top Repos */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <h3 className="font-display font-bold text-lg text-white tracking-tight flex items-center gap-2">
              <Star className="text-amber-400" size={18} />
              Active Repositories
            </h3>

            <div className="space-y-3.5">
              {mockRepos.map((repo) => (
                <div key={repo.name} className="p-5 rounded-xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/20 transition-all space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-0.5">
                      <a href="https://github.com/Abhay-Tester" target="_blank" rel="noreferrer" className="font-mono text-sm font-bold text-indigo-400 hover:text-indigo-300 hover:underline">
                        {repo.name}
                      </a>
                      <p className="text-slate-400 text-xs font-normal leading-relaxed">
                        {repo.description}
                      </p>
                    </div>

                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono font-medium text-emerald-400 shrink-0">
                      {repo.coverage}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${repo.langColor}`}></span>
                      <span>{repo.lang}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={12} />
                      <span>{repo.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork size={12} />
                      <span>{repo.forks}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Logs (Terminal style) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h3 className="font-display font-bold text-lg text-white tracking-tight flex items-center gap-2">
              <GitPullRequest className="text-indigo-400" size={18} />
              Recent Logs
            </h3>

            <div className="rounded-xl bg-slate-950 p-5 border border-white/5 font-mono text-xs space-y-4.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl -z-10"></div>
              
              {gitLogs.map((log, index) => (
                <div key={index} className="space-y-1.5 border-l-2 border-indigo-500/20 pl-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500">
                    <span>{log.time}</span>
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 size={10} /> pass
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">{log.action} </span>
                    <span className="text-indigo-400 font-bold">{log.repo}</span>
                  </div>
                  <p className="text-slate-300 italic text-[11px] leading-relaxed">
                    "{log.message}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
