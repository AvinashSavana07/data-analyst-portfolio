import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Wrench } from 'lucide-react';

const categoryIcons = {
  'Data Analytics & BI': BarChart3,
  Programming: Code2,
  'Databases & Modeling': Database,
  Tools: Wrench,
};

const accentStyles = {
  steel: {
    iconBox: 'bg-[#6BA4BF]/15 border-[#6BA4BF]/30 text-[#6BA4BF]',
    pill: 'border-white/10 hover:border-[#6BA4BF]/50 hover:text-[#6BA4BF]',
  },
  olive: {
    iconBox: 'bg-[#8B9474]/15 border-[#8B9474]/35 text-[#8B9474]',
    pill: 'border-white/10 hover:border-[#8B9474]/55 hover:text-[#C5BCA8]',
  },
  sand: {
    iconBox: 'bg-[#C5BCA8]/15 border-[#C5BCA8]/30 text-[#C5BCA8]',
    pill: 'border-white/10 hover:border-[#C5BCA8]/55 hover:text-[#C5BCA8]',
  },
};

export default function SkillsSection({ categories }) {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#6BA4BF] mb-3">
            // Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3F6F8] mb-3">
            Skills &amp; Capabilities
          </h2>
          <p className="text-[#9BB0BF] text-base">
            Structured across analytics, statistical modeling, relational data warehousing, and executive reporting tools.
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
                    <h3 className="text-lg font-bold text-[#F3F6F8]">{cat.title}</h3>
                    <p className="text-xs sm:text-sm text-[#9BB0BF] mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium text-[#F3F6F8] bg-white/[0.03] border transition-colors ${theme.pill}`}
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
