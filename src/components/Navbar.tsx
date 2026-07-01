import { useState, useEffect } from "react";
import { Menu, X, Terminal, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onNavClick: (elementId: string) => void;
}

export default function Navbar({ onNavClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section on scroll
      const sections = ["home", "about", "skills", "projects", "issues", "experience", "certifications", "github", "blog", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Defects", id: "issues" },
    { label: "Experience", id: "experience" },
    { label: "Credentials", id: "certifications" },
    { label: "Activity", id: "github" },
    { label: "Insights", id: "blog" },
    { label: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavClick(id);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 glass-panel shadow-lg shadow-black/10"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo Brand */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleLinkClick("home")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-lg shadow-md shadow-brand-blue/20 group-hover:scale-105 transition-transform">
              <Terminal size={18} className="text-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-brand-indigo transition-colors">
                Abhay S. Toriya
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase text-slate-400 tracking-wider">
                  QA Automation
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 animate-pulse">
                  <CheckCircle2 size={7} className="mr-0.5" /> PASS
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? "text-brand-purple bg-white/5 shadow-inner"
                    : "text-slate-300 hover:text-white hover:bg-white/3"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("contact")}
              className="ml-3 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-md hover:shadow-brand-blue/30 cursor-pointer hover:opacity-90 transition-all transform hover:-translate-y-0.5"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-panel border-t border-white/5"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-4 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-brand-purple bg-white/5"
                      : "text-slate-300 hover:text-white hover:bg-white/3"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4">
                <button
                  onClick={() => handleLinkClick("contact")}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-center font-semibold text-white shadow-md"
                >
                  Hire Me / Get in Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
