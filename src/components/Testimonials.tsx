import { Quote, MessageSquareQuote } from "lucide-react";
import { motion } from "motion/react";
import { TESTIMONIALS } from "../data";
import orchidPhoto from "./assetss/image/orchid.jpg";
import richPhoto from "./assetss/image/rich.jpg";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Professional Recommendations
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Insights and direct feedback from lead developers, product owners, and QA directors who have collaborated with me in agile development cycles.
          </motion.p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl glass-card flex flex-col justify-between h-full gap-8 relative group"
            >
              {/* Giant quote background decor */}
              <div className="absolute top-4 right-4 text-white/3 group-hover:text-white/5 transition-colors">
                <Quote size={56} />
              </div>

              {/* Reviewer feedback block */}
              <div className="space-y-4">
                <MessageSquareQuote size={20} className="text-indigo-400" />
                <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed italic relative z-10">
                  "{test.text}"
                </p>
              </div>

              {/* Reviewer bio metadata row */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-indigo-500/20 object-cover"
                />
                <div className="space-y-0.5">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-white">
                    {test.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-400 leading-none">
                    {test.role}
                  </p>
                  <p className="text-[9px] font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                    {test.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
