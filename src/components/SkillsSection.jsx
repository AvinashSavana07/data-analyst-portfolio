import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2, PieChart, Layers } from 'lucide-react';

const categoryIcons = {
  'Data Analytics': Sparkles,
  Programming: Code2,
  'BI Tools': PieChart,
  'Data Processing': Layers,
};

const accentStyles = {
  steel: {
    iconBox: 'bg-[#5693AF]/15 border-[#5693AF]/35 text-[#5693AF] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    pill: 'border-white/10 hover:border-[#5693AF]/55 hover:text-[#5693AF]',
  },
  olive: {
    iconBox: 'bg-[#8B9A6F]/15 border-[#8B9A6F]/35 text-[#8B9A6F] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    pill: 'border-white/10 hover:border-[#8B9A6F]/55 hover:text-[#C5BCA2]',
  },
  sand: {
    iconBox: 'bg-[#C5BCA2]/15 border-[#C5BCA2]/30 text-[#C5BCA2] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    pill: 'border-white/10 hover:border-[#C5BCA2]/55 hover:text-[#C5BCA2]',
  },
};

export default function SkillsSection({ categories }) {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5693AF] mb-3">
            // Technical Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F1F5F9] mb-3">
            Skills &amp; Capabilities
          </h2>
          <p className="text-[#94A7B5] text-base">
            Clean, rounded bento modules across data analytics, programming, BI tools, and relational processing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => {
            const IconComp = categoryIcons[cat.title] || Code2;
            const theme = accentStyles[cat.accent] || accentStyles.steel;

            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-3xl glass-surface glass-surface-hover p-6 sm:p-7"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${theme.iconBox}`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#F1F5F9]">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A7B5] mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#F1F5F9] bg-white/[0.04] border transition-colors ${theme.pill}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
