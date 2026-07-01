import { Target, ShieldAlert, Award, Compass, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { PERSONAL_INFO } from "../data";

interface AboutProps {
  onNavClick: (elementId: string) => void;
}

export default function About({ onNavClick }: AboutProps) {
  const coreValues = [
    {
      icon: <ShieldAlert className="text-rose-400 size-6" />,
      title: "Defect Prevention Instinct",
      description: "Believes that QA is not just about finding bugs, but designing architectures that prevent bugs from entering the build in the first place."
    },
    {
      icon: <Target className="text-brand-blue size-6" />,
      title: "Intelligent Automation",
      description: "Builds durable, non-flaky automation suites using clean design patterns (Page Object Model) and highly reliable XPath hierarchies."
    },
    {
      icon: <Award className="text-amber-400 size-6" />,
      title: "Product-Oriented Mindset",
      description: "Thinks like an actual product user. Combines manual system exploration with formal test strategies to safeguard core business operations."
    }
  ];

  const milestones = [
    {
      year: "2024",
      role: "Senior Software QA Engineer",
      company: "QualityScale Solutions",
      description: "Leading QA orchestration across multiple parallel Agile sprints. Designed custom thread-safe parallel test automation wrappers, reducing full-cycle testing times by 40%."
    },
    {
      year: "2022",
      role: "QA Test Engineer",
      company: "HexaTest Technologies",
      description: "Transitioned core test procedures from manual steps into modular Selenium Java codebases. Mapped complete requirement trace grids (RTM) and achieved 98% client approval on major UAT stages."
    },
    {
      year: "2021",
      role: "Junior Associate / QA Analyst",
      company: "TechSolutions Hub",
      description: "Dived deep into SDLC and STLC parameters. Formulated comprehensive test cases, managed extensive manual system exploration, and mastered defect lifecycle tracking within Jira."
    },
    {
      year: "2020",
      role: "Computer Science & Testing Foundations",
      company: "Academic Entry",
      description: "Mastered fundamental OOP concepts, Java programming principles, relational SQL database structures, and standard software quality parameters."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            My QA Journey & Story
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Bridging the gap between code logic and end-user delight through comprehensive quality gates and intelligent automation structures.
          </motion.p>
        </div>

        {/* Narrative & Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">
              A Passionate Advocate for Bulletproof Software
            </h3>
            
            <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed">
              {PERSONAL_INFO.introduction}
            </p>

            <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed">
              I specialize in parsing complex user scenarios and distilling them into formal, highly reusable test suites. Whether drafting structured test steps, mapping a rigorous Requirements Traceability Matrix, or programming a fully multi-threaded concurrent Selenium framework in Java, I aim to eliminate flakiness and deliver ultimate confidence in every single release.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              {["SDLC & STLC", "Exploratory Testing", "CI/CD Quality Gates", "Parallel Test Execution", "Jira Defect Mapping"].map((tag) => (
                <span key={tag} className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-white/5 text-xs font-mono text-slate-300">
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavClick("contact")}
                className="inline-flex items-center gap-1.5 font-semibold text-sm text-indigo-400 hover:text-indigo-300 group cursor-pointer"
              >
                Let's discuss my testing methodologies
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Core Values / Focus Areas Column */}
          <div className="lg:col-span-6 space-y-4">
            {coreValues.map((val, index) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-2xl glass-card text-left flex gap-4 items-start"
              >
                <div className="p-3 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  {val.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-lg text-white tracking-tight">
                    {val.title}
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Career timeline */}
        <div className="pt-10 border-t border-white/5">
          <div className="text-left mb-10 max-w-xl">
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">Career Growth Timeline</h3>
            <p className="text-slate-400 text-xs sm:text-sm">Continuous dedication to refining my manual coverage and automation design skills.</p>
          </div>

          {/* Timeline Node Chain */}
          <div className="relative border-l border-white/10 ml-4 md:ml-6 text-left space-y-8 max-w-5xl">
            {milestones.map((stone, index) => (
              <motion.div
                key={stone.year}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative pl-8 sm:pl-10 group"
              >
                {/* Glowing Dot indicator */}
                <div className="absolute -left-[9px] top-1.5 w-4.5 h-4.5 rounded-full bg-slate-900 border-2 border-brand-indigo flex items-center justify-center group-hover:scale-110 transition-transform shadow-md shadow-brand-indigo/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse"></div>
                </div>

                {/* Timeline content body */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                      {stone.year}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white tracking-tight">
                      {stone.role}
                    </h4>
                    <span className="text-slate-400 text-xs sm:text-sm">
                      @ {stone.company}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-3xl">
                    {stone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
