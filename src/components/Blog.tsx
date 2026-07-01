import { useState } from "react";
import { BookOpen, Calendar, Clock, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            QA Wisdom & Engineering Insights
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-purple rounded-full mx-auto mt-4 mb-5"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed"
          >
            Articles addressing flaky test mitigation, sustainable BDD designs, and REST layer verification patterns.
          </motion.p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedPost(post)}
              className="p-6 rounded-2xl glass-card flex flex-col justify-between h-full gap-6 relative group cursor-pointer border border-white/5"
            >
              <div className="space-y-4">
                {/* Meta details row */}
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                {/* Article Info */}
                <div className="space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[9px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                    {post.category}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug group-hover:text-indigo-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Action row */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[11px] font-mono font-bold text-indigo-400 group-hover:text-indigo-300 transition-colors">
                <span>READ ENTIRE INSIGHT</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Complete Modal Overlay Reader */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              {/* Modal Body Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-slate-900 border border-white/10 text-left flex flex-col shadow-2xl"
              >
                {/* Fixed Top Header bar */}
                <div className="sticky top-0 bg-slate-900 border-b border-white/5 px-6 py-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <BookOpen size={16} />
                    <span className="font-mono text-xs uppercase font-bold tracking-wider">
                      QA Insight Reader
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Content body layout */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Article Title Header */}
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} />
                        {selectedPost.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock size={13} />
                        {selectedPost.readTime}
                      </span>
                    </div>

                    <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug">
                      {selectedPost.title}
                    </h1>

                    <div className="flex flex-wrap gap-1.5">
                      {selectedPost.tags.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded bg-slate-950 border border-white/5 text-[10px] font-mono text-slate-400">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Prose body area */}
                  <div className="prose prose-invert prose-sm sm:prose-base max-w-none text-slate-300 font-normal leading-relaxed space-y-4 pt-4 border-t border-white/5">
                    {/* Render basic markdown blocks programmatically or simple formatted blocks split */}
                    {selectedPost.content.split("\n\n").map((block, bIdx) => {
                      if (block.startsWith("### ")) {
                        return (
                          <h3 key={bIdx} className="font-display font-bold text-lg sm:text-xl text-white pt-4 pb-1">
                            {block.replace("### ", "")}
                          </h3>
                        );
                      }

                      if (block.startsWith("* ")) {
                        return (
                          <ul key={bIdx} className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-300">
                            {block.split("\n").map((li, lIdx) => (
                              <li key={lIdx}>{li.replace("* ", "")}</li>
                            ))}
                          </ul>
                        );
                      }

                      if (block.startsWith("```")) {
                        const lines = block.split("\n");
                        const cleanLines = lines.slice(1, -1).join("\n");
                        return (
                          <div key={bIdx} className="p-4 rounded-xl bg-slate-950 border border-white/5 font-mono text-xs overflow-x-auto text-indigo-300 leading-relaxed text-left">
                            <pre><code>{cleanLines}</code></pre>
                          </div>
                        );
                      }

                      return (
                        <p key={bIdx} className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                          {block}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Footer bar */}
                <div className="bg-slate-950/60 px-6 py-4.5 border-t border-white/5 text-center font-mono text-[10px] text-slate-500">
                  AUTHOR: ABHAY S. TORIYA | COPYRIGHT © 2026
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
