import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please complete all standard fields before submitting." });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          text: data.message || "Thank you! Your testing inquiry has been sent straight to Abhay.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus({
          type: "error",
          text: data.error || "Submit failed. Please try again.",
        });
      }
    } catch (err: any) {
      console.error(err);
      setStatus({
        type: "error",
        text: "Could not connect to the recruitment endpoint. Check your server connection.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-grid-pattern relative">
      {/* Glow Backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Get In Touch / Hire Me
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Have an open QA Analyst, Test Automation Engineer, or Quality Consultant role? Drop a message here to establish direct communication with me.
          </motion.p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left panel: Info Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 h-full text-left">
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                Let's Build Quality Together
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                I am highly responsive to hiring opportunities, technical questions regarding my Selenium cucumber automation setups, and collaborative quality consulting. Feel free to contact me using the active parameters or the interactive form.
              </p>

              {/* Direct Info list */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-500">
                      Direct Email
                    </span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs sm:text-sm font-semibold text-white hover:text-indigo-400 hover:underline">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-500">
                      Phone Line
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-500">
                      Location
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social linkages footer */}
            <div className="pt-6 border-t border-white/5 space-y-3">
              <h4 className="font-mono text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Recruitment Portals
              </h4>
              <div className="flex gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-slate-900 hover:bg-brand-indigo/10 border border-white/5 text-slate-300 hover:text-white transition-all text-center font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Linkedin size={15} className="text-brand-indigo" />
                  LINKEDIN
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 hover:text-white transition-all text-center font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Github size={15} />
                  GITHUB
                </a>
              </div>
            </div>
          </div>

          {/* Right panel: Active Action form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-white/5 h-full flex flex-col justify-between">
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                
                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[10px] uppercase text-slate-400 font-semibold">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dear Hiring Manager"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 focus:border-indigo-500/30 text-white text-xs sm:text-sm focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-mono text-[10px] uppercase text-slate-400 font-semibold">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="dearhr@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 focus:border-indigo-500/30 text-white text-xs sm:text-sm focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-[10px] uppercase text-slate-400 font-semibold">
                    Inquiry Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project, open QA role, or scheduling preferences..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 focus:border-indigo-500/30 text-white text-xs sm:text-sm focus:outline-none transition-colors resize-none"
                    required
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold text-sm shadow-lg shadow-brand-blue/10 hover:shadow-brand-blue/30 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {loading ? (
                    <span>ESTABLISHING QUALITY CHANNEL...</span>
                  ) : (
                    <>
                      <Send size={15} />
                      SEND RECRUITMENT INQUIRY
                    </>
                  )}
                </button>

              </form>

              {/* Submission status feedback notifications */}
              <AnimatePresence>
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-4 rounded-xl flex gap-3 items-start text-left border ${
                      status.type === "success"
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                        : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="shrink-0 mt-0.5" size={16} />
                    ) : (
                      <AlertCircle className="shrink-0 mt-0.5" size={16} />
                    )}
                    <p className="text-xs font-normal leading-relaxed">{status.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
