import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Wrench } from 'lucide-react';

const categoryIcons = {
  'Data Analytics & BI': BarChart3,
  'Programming & Data Science': Code2,
  Databases: Database,
  Tools: Wrench,
};

const accentStyles = {
  steel: {
    iconBox: 'bg-[#5895B0]/15 border-[#5895B0]/30 text-[#5895B0]',
    pill: 'border-white/10 hover:border-[#5895B0]/55 hover:text-[#5895B0]',
  },
  olive: {
    iconBox: 'bg-[#8D9B71]/15 border-[#8D9B71]/35 text-[#8D9B71]',
    pill: 'border-white/10 hover:border-[#8D9B71]/55 hover:text-[#C7BEA5]',
  },
  sand: {
    iconBox: 'bg-[#C7BEA5]/15 border-[#C7BEA5]/30 text-[#C7BEA5]',
    pill: 'border-white/10 hover:border-[#C7BEA5]/55 hover:text-[#C7BEA5]',
  },
};

export default function SkillsSection({ categories }) {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5895B0] mb-3">
            // Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
            Skills &amp; Capabilities
          </h2>
          <p className="text-[#94A7B5] text-base">
            Organized across business intelligence, statistical programming, relational databases, and workflow tooling.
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
                className="rounded-2xl glass-surface glass-surface-hover p-6 sm:p-7"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBox}`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F1F5F9]">{cat.title}</h3>
                    <p className="text-xs sm:text-sm text-[#94A7B5] mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium text-[#F1F5F9] bg-white/[0.03] border transition-colors ${theme.pill}`}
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
