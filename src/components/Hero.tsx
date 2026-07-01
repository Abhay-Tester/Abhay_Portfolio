import { useState, useEffect } from "react";
import { ArrowRight, Terminal, Cpu, FileText, CheckCircle2, AlertTriangle, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../data";

interface HeroProps {
  onNavClick: (elementId: string) => void;
  onOpenChat: () => void;
}

export default function Hero({ onNavClick, onOpenChat }: HeroProps) {
  const [typingText, setTypingText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Software Test Engineer",
    "QA Automation Engineer",
    "Selenium Specialist",
    "BDD Cucumber Developer",
    "API Quality Specialist"
  ];

  // Typing effect
  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypingText(activeRole.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypingText(activeRole.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 80);
    }

    if (!isDeleting && charIndex === activeRole.length) {
      // Pause before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Terminal Automation Simulation State
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [simStep, setSimStep] = useState(0);
  const [browserState, setBrowserState] = useState<"idle" | "launching" | "navigating" | "booking" | "passing" | "done">("idle");

  const terminalSteps = [
    { text: "Initializing WebDriver instance for Chrome...", delay: 800, state: "launching" },
    { text: "Chrome Version 126.0.6478.127 successfully started.", delay: 600, state: "launching" },
    { text: "Navigating to URL: https://www.redbus.in", delay: 1000, state: "navigating" },
    { text: "ExplicitWait: Waiting 10s for source/destination fields...", delay: 800, state: "navigating" },
    { text: "DOM loaded. Page Title: 'Book Bus Tickets Online - RedBus'", delay: 500, state: "navigating" },
    { text: "Input action: Sending keys 'Bangalore' to [txtSource]", delay: 700, state: "booking" },
    { text: "Input action: Sending keys 'Pune' to [txtDestination]", delay: 700, state: "booking" },
    { text: "Click action: Triggering calendar popup. Selecting date: 15-July-2026", delay: 900, state: "booking" },
    { text: "Click action: Clicking search button.", delay: 1000, state: "booking" },
    { text: "ExplicitWait: Waiting for dynamic ticket grids...", delay: 800, state: "booking" },
    { text: "Located 14 matching bus results. Dynamic XPath active.", delay: 600, state: "booking" },
    { text: "Click action: Selecting seat 'SL-14' (Upper Berth).", delay: 800, state: "booking" },
    { text: "Verification: Asserting Seat Reservation Price: INR 1,250", delay: 700, state: "passing" },
    { text: "Assertion PASSED: Expected = 1250, Actual = 1250. Type Match: OK", delay: 500, state: "passing" },
    { text: "Taking failure/success proof screenshot: 'booking_success_proof.png'", delay: 900, state: "passing" },
    { text: "Quitting WebDriver process. Releasing server ports...", delay: 600, state: "done" },
    { text: "SUCCESS: 1 Scenario Passed, 15 Assertions OK. (Duration: 13.56s)", delay: 300, state: "done" }
  ];

  const runSimulation = () => {
    setConsoleLogs([]);
    setSimStep(0);
    setBrowserState("launching");
    triggerNextStep(0);
  };

  const triggerNextStep = (stepIndex: number) => {
    if (stepIndex >= terminalSteps.length) {
      setBrowserState("done");
      return;
    }

    const current = terminalSteps[stepIndex];
    setSimStep(stepIndex);
    setBrowserState(current.state as any);
    
    setConsoleLogs((prev) => [...prev, current.text]);
    
    setTimeout(() => {
      triggerNextStep(stepIndex + 1);
    }, current.delay);
  };

  // Start automation demo on component load
  useEffect(() => {
    const timer = setTimeout(() => {
      runSimulation();
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-28 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl -z-10 animate-pulse duration-5000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-brand-purple/10 rounded-full blur-3xl -z-10 animate-pulse duration-7000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Hero Left: Copy & Actions */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-xs uppercase tracking-wider"
            >
              <Sparkles size={14} className="text-indigo-400 animate-spin" />
              Recruiter-Focused QA Portfolio
            </motion.div>

            <div className="space-y-1">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight"
              >
                Engineering <br />
                <span className="text-gradient font-black">Zero-Defect</span> Quality
              </motion.h1>
            </div>

            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-8 flex items-center"
              >
                <span className="font-mono text-lg sm:text-xl text-brand-blue font-bold">
                  {typingText}
                </span>
                <span className="w-1 h-6 ml-1 bg-brand-blue animate-pulse"></span>
              </motion.div>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed"
            >
              Hi, I'm <strong className="text-white font-semibold">Abhay S. Toriya</strong>. {PERSONAL_INFO.headline}
            </motion.p>

            {/* Quick Metrics Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 py-3 border-y border-white/5 max-w-lg"
            >
              <div>
                <div className="font-display text-2xl font-bold text-white">40%</div>
                <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">Fast Testing Cycles</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">92%</div>
                <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">Auto Code Coverage</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">100%</div>
                <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">Pass Rate Standards</div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => onNavClick("projects")}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold text-sm shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 transform hover:-translate-y-0.5 hover:scale-[1.02] transition-all cursor-pointer flex items-center gap-2 group"
              >
                View Automation Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenChat}
                className="px-6 py-3.5 rounded-xl glass-panel-light text-white hover:text-brand-purple hover:bg-white/5 border border-white/10 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <Terminal size={15} className="text-brand-purple animate-pulse" />
                Ask My AI Recruiter
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick("contact");
                }}
                className="px-5 py-3.5 rounded-xl bg-slate-900/40 hover:bg-slate-800/60 border border-white/5 text-slate-300 hover:text-white font-medium text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <FileText size={15} />
                Get Resume / Hire Me
              </a>
            </motion.div>
          </div>

          {/* Hero Right: Stack of Portrait Card & Interactive Automation Console */}
          <div className="lg:col-span-6 w-full flex flex-col gap-6 relative">
            
            {/* Large Professional Portrait Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full rounded-2xl bg-slate-900/40 backdrop-blur-md p-5 border border-white/10 shadow-2xl relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-300"
            >
              {/* Soft ambient background glow behind card contents */}
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/20 transition-all"></div>
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/20 transition-all"></div>

              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-left relative z-10">
                {/* Image Wrapper */}
                <div className="relative shrink-0 w-36 h-36 sm:w-44 sm:h-44 rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-indigo-500/40 transition-colors shadow-lg">
                  <img
                    src="src/assetss/image/Abhay_Toriya.png"
                    alt="Abhay S. Toriya"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-sm border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-mono text-[8px] text-emerald-400 font-semibold uppercase tracking-wider">Active</span>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="flex-1 space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[9px] text-indigo-400 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                        Lead QA Engineer
                      </span>
                      <span className="font-mono text-[9px] text-purple-400 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                        SDET Specialist
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-2xl text-white tracking-tight">
                      Abhay S. Toriya
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">
                      Based in India • Open to Worldwide Remote
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Specializing in high-performance automation frameworks, Selenium/Java regression optimization, and delivering zero-defect production builds.
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5">
                    <div className="space-y-0.5">
                      <span className="block text-[8px] font-mono uppercase text-slate-500">Primary Stack</span>
                      <span className="block text-[10px] font-semibold text-slate-300">Java, Selenium, TestNG</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-[8px] font-mono uppercase text-slate-500">Methodology</span>
                      <span className="block text-[10px] font-semibold text-slate-300">BDD, CI/CD pipelines</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive WebDriver Console */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full rounded-2xl glass-card overflow-hidden shadow-2xl relative border border-white/5"
            >
              {/* Terminal Title Bar */}
              <div className="bg-slate-950/80 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                  <span className="font-mono text-xs text-slate-400 ml-2">SeleniumExecutor.java</span>
                </div>
                <div className="flex items-center gap-2">
                  {browserState !== "done" && browserState !== "idle" ? (
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping"></span>
                      <span className="font-mono text-[10px] text-brand-blue uppercase font-semibold">Running Test Suite...</span>
                    </span>
                  ) : (
                    <button
                      onClick={runSimulation}
                      className="px-2.5 py-1 text-[11px] font-semibold font-mono rounded bg-white/5 hover:bg-brand-indigo/20 text-indigo-400 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Play size={10} /> RE-RUN
                    </button>
                  )}
                </div>
              </div>

              {/* Simulated Browser Viewport overlay inside code layout */}
              <div className="h-44 bg-slate-900 relative border-b border-white/5 overflow-hidden flex flex-col">
                {/* Browser address bar mockup */}
                <div className="bg-slate-950/60 px-3 py-1.5 flex items-center gap-2 border-b border-white/5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                  </div>
                  <div className="flex-1 bg-slate-900/90 rounded px-2.5 py-0.5 text-[10px] text-slate-400 font-mono flex items-center justify-between border border-white/5">
                    <span className="truncate">https://www.redbus.in/booking/seatlayout</span>
                    <CheckCircle2 size={10} className="text-emerald-400" />
                  </div>
                </div>

                {/* Simulated visual state of web automation */}
                <div className="flex-1 p-3 flex flex-col justify-center items-center relative text-center">
                  <AnimatePresence mode="wait">
                    {browserState === "idle" && (
                      <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                        <Terminal size={36} className="text-slate-600 mx-auto animate-bounce" />
                        <p className="font-mono text-xs text-slate-400 font-medium">WebDriver Idle. Trigger simulation above.</p>
                      </motion.div>
                    )}

                    {browserState === "launching" && (
                      <motion.div key="launch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-1">
                        <Cpu className="text-indigo-400 size-8 animate-spin mx-auto" />
                        <p className="font-mono text-[11px] text-indigo-400">Launching Chrome Sandbox...</p>
                      </motion.div>
                    )}

                    {browserState === "navigating" && (
                      <motion.div key="nav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 w-full max-w-xs">
                        <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                          <div className="h-full bg-brand-blue animate-infinite-loading w-1/2 rounded"></div>
                        </div>
                        <p className="font-mono text-[11px] text-brand-blue">Connecting to RedBus Server...</p>
                      </motion.div>
                    )}

                    {browserState === "booking" && (
                      <motion.div key="booking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full space-y-2">
                        <div className="bg-slate-950/80 p-2 rounded border border-white/5 text-left font-mono text-[10px] space-y-1">
                          <div className="flex justify-between border-b border-white/5 pb-1 text-[9px] text-slate-400 font-semibold">
                            <span>ROUTE: BANGALORE ➔ PUNE</span>
                            <span className="text-amber-400">SELECTING SEATS</span>
                          </div>
                          <div className="grid grid-cols-5 gap-1.5 pt-1.5">
                            {[...Array(10)].map((_, i) => (
                              <div
                                key={i}
                                className={`h-4 rounded flex items-center justify-center border font-semibold ${
                                  i === 3
                                    ? "bg-brand-blue/30 border-brand-blue text-brand-blue animate-pulse"
                                    : i < 3
                                    ? "bg-white/5 border-white/5 text-slate-500"
                                    : "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                                }`}
                              >
                                {i + 11}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {browserState === "passing" && (
                      <motion.div key="pass" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                        <CheckCircle2 size={36} className="text-emerald-400 mx-auto animate-scaleUp" />
                        <p className="font-mono text-xs text-emerald-400 font-bold">Assertion PASSED: INR 1250 matched.</p>
                      </motion.div>
                    )}

                    {browserState === "done" && (
                      <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 text-center">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-semibold">
                          <CheckCircle2 size={12} /> BUILD SUCCESS
                        </div>
                        <p className="font-mono text-[11px] text-slate-400">All 15 assertions finalized safely.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Console Logs Area */}
              <div className="p-4 h-56 bg-slate-950 font-mono text-xs overflow-y-auto flex flex-col gap-1.5 text-left border-t border-white/5">
                {consoleLogs.length === 0 ? (
                  <div className="text-slate-600 italic">Console output waiting to compile...</div>
                ) : (
                  consoleLogs.map((log, index) => {
                    let textClass = "text-slate-300";
                    if (log.includes("SUCCESS") || log.includes("PASSED")) {
                      textClass = "text-emerald-400 font-semibold";
                    } else if (log.includes("WebDriverWait") || log.includes("ExplicitWait")) {
                      textClass = "text-amber-400";
                    } else if (log.includes("WebDriver instance") || log.includes("Chrome Version")) {
                      textClass = "text-indigo-400";
                    } else if (log.includes("Assertion")) {
                      textClass = "text-cyan-400";
                    } else if (log.includes("Input action") || log.includes("Click action")) {
                      textClass = "text-purple-400";
                    }

                    return (
                      <div key={index} className="flex gap-2 items-start leading-relaxed border-l-2 border-slate-800 pl-2">
                        <span className="text-slate-600 select-none text-[10px] mt-0.5">{`[${String(index + 1).padStart(2, "0")}]`}</span>
                        <span className={textClass}>{log}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
