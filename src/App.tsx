import { useState, useEffect } from "react";
import { ArrowUp, Star, CheckCircle2, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import IssueTracker from "./components/IssueTracker";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import GitHubActivity from "./components/GitHubActivity";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Track page scroll metrics
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Show back to top button
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll callback
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // Offset for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-purple/30 selection:text-white">
      
      {/* Scroll Progress Indicator Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-100 bg-slate-900 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple rounded-r-full transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Floating Star/Dot background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-500/5 animate-pulse"
            style={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
              width: `${Math.random() * 250 + 100}px`,
              height: `${Math.random() * 250 + 100}px`,
              animationDuration: `${Math.random() * 4000 + 4000}ms`
            }}
          ></div>
        ))}
      </div>

      {/* Core Layout modules */}
      <Navbar onNavClick={scrollToSection} />

      <main className="relative">
        <Hero onNavClick={scrollToSection} onOpenChat={handleOpenChat} />
        <About onNavClick={scrollToSection} />
        <Skills />
        <Projects />
        <IssueTracker />
        <Experience />
        <Certifications />
        <GitHubActivity />
        <Testimonials />
        <Blog />
        <Contact />
      </main>

      {/* High-End Craft Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-16 relative overflow-hidden text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-white/5 pb-12 mb-12">
            
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-sm">
                  AST
                </div>
                <span className="font-display font-extrabold text-base tracking-tight text-white">
                  Abhay S. Toriya
                </span>
              </div>
              <p className="text-xs sm:text-sm max-w-sm font-normal leading-relaxed text-slate-400">
                A personal showcase demonstrating manual exploratory instincts coupled with robust, parallel-concurring Selenium + Java automation suites.
              </p>
            </div>

            {/* Quick linkages columns */}
            <div className="md:col-span-4 text-left space-y-3.5">
              <h4 className="font-mono text-xs font-semibold text-white uppercase tracking-wider">
                Methodology Gates
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-normal">
                {["Test Planning", "SDLC Matching", "Contract Verification", "BDD Orchestration"].map((gate) => (
                  <span key={gate} className="flex items-center gap-1.5 text-slate-400">
                    <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    {gate}
                  </span>
                ))}
              </div>
            </div>

            {/* Final CTA pitch */}
            <div className="md:col-span-3 text-left space-y-3.5">
              <h4 className="font-mono text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1">
                <Star size={12} className="text-amber-400" />
                Recruiting Goal
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Securing digital reliability for top product, fintech, and system-level organizations globally.
              </p>
            </div>

          </div>

          {/* Copyright bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs font-mono text-slate-500">
            <div>
              Copyright © 2026 Abhay S. Toriya. All rights reserved.
            </div>
            <div className="flex items-center gap-1 justify-center">
              <span>Crafted for Excellence with</span>
              <Heart size={12} className="text-rose-500 animate-pulse fill-rose-500" />
              <span>& React / Tailwind v4</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating AI Chatbot Overlay Component */}
      <Chatbot isOpen={isChatOpen} onClose={handleCloseChat} onOpen={handleOpenChat} />

      {/* Floating Back To Top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white shadow-lg flex items-center justify-center cursor-pointer hover:bg-slate-800 transition-colors"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
