import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

export default function TimelineSection({ timeline, certifications }) {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#6BA4BF] mb-3">
            // Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3F6F8] mb-3">
            Experience &amp; Education
          </h2>
          <p className="text-[#9BB0BF] text-base">
            Practical engineering internship experience, quantitative Data Science academics, and verified certifications.
          </p>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-7 sm:pl-10 space-y-8 border-l border-[#6BA4BF]/25 mb-16">
          {timeline.map((item, idx) => {
            const isExp = item.type === 'Experience';
            const IconComp = isExp ? Briefcase : GraduationCap;

            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[37px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#0A0F14] border-2 border-[#6BA4BF] shadow-[0_0_12px_rgba(107,164,191,0.55)]" />

                <div className="rounded-2xl glass-surface glass-surface-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#6BA4BF]/15 border border-[#6BA4BF]/30 flex items-center justify-center text-[#6BA4BF] shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#8B9474] font-semibold">
                          {item.type}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-[#F3F6F8]">
                          {item.role}
                        </h3>
                        <p className="text-sm text-[#6BA4BF] font-medium">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right text-xs font-mono text-[#9BB0BF] space-y-1">
                      <div className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 inline-block text-[#C5BCA8]">
                        {item.period}
                      </div>
                      <div className="flex items-center sm:justify-end gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#8B9474]" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#9BB0BF]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6BA4BF] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#8B9474]/10 border border-[#8B9474]/30 text-[#C5BCA8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Certifications Strip */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#F3F6F8]">
              <Award className="w-4 h-4 text-[#6BA4BF]" />
              Verified Certifications
            </h3>
            <span className="text-xs font-mono text-[#9BB0BF]">
              LinkedIn Learning · Sep 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="rounded-xl glass-surface p-4 flex flex-col justify-between gap-2 border border-white/10 hover:border-[#6BA4BF]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#6BA4BF]">{cert.track}</span>
                  <span className="text-[#9BB0BF]">{cert.date}</span>
                </div>
                <div className="text-sm font-semibold text-[#F3F6F8] leading-snug">
                  {cert.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
