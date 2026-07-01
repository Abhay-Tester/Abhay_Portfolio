import { Award, ArrowUpRight, Shield, CheckCircle2, Star, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { CERTIFICATIONS } from "../data";

export default function Certifications() {
  const getIcon = (type: string) => {
    switch (type) {
      case "istqb":
        return <Shield className="text-emerald-400 size-6" />;
      case "selenium":
        return <Award className="text-indigo-400 size-6" />;
      case "java":
        return <Star className="text-amber-400 size-6" />;
      default:
        return <BookOpen className="text-cyan-400 size-6" />;
    }
  };

  return (
    <section id="certifications" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Professional Certifications
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Industry credentials and professional frameworks validating technical knowledge, automation testing standards, and Java coding benchmarks.
          </motion.p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl glass-card flex flex-col justify-between h-full gap-6 relative group"
            >
              <div className="space-y-4">
                {/* Upper row: icon and date */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    {getIcon(cert.iconType)}
                  </div>
                  <span className="font-mono text-xs text-slate-400 bg-slate-900 border border-white/5 px-2.5 py-1 rounded-md">
                    Date: {cert.date}
                  </span>
                </div>

                {/* Info and Authority */}
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug group-hover:text-indigo-400 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="text-xs sm:text-sm text-slate-300 font-medium">
                    {cert.issuer}
                  </div>
                </div>
              </div>

              {/* Lower Section: Verification and ID */}
              <div className="border-t border-white/5 pt-4 flex flex-wrap items-center justify-between gap-4">
                {cert.credentialId ? (
                  <div className="space-y-0.5">
                    <span className="block font-mono text-[9px] uppercase text-slate-500 tracking-wider">
                      Credential ID
                    </span>
                    <span className="font-mono text-[11px] text-slate-300">
                      {cert.credentialId}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                    <CheckCircle2 size={13} />
                    <span>Verified Associate</span>
                  </div>
                )}

                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-slate-900 border border-white/5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer hover:bg-slate-800 transition-all flex items-center gap-1.5"
                >
                  Verify Certificate
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
