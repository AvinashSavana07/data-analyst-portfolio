import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

export default function TimelineSection({ timeline, certifications }) {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5693AF] mb-3">
            // Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F1F5F9] mb-3">
            Experience &amp; Education
          </h2>
          <p className="text-[#94A7B5] text-base">
            Internship experience, B.Tech Data Science academics, and verified analytics certifications.
          </p>
        </div>

        <div className="relative pl-7 sm:pl-10 space-y-8 border-l border-[#5693AF]/25 mb-16">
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
                <span className="absolute -left-[37px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#080F16] border-2 border-[#5693AF] shadow-[0_0_12px_rgba(86,147,175,0.65)]" />

                <div className="rounded-3xl glass-surface glass-surface-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#5693AF]/15 border border-[#5693AF]/35 flex items-center justify-center text-[#5693AF] shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#8B9A6F] font-semibold">
                          {item.type}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#F1F5F9]">
                          {item.role}
                        </h3>
                        <p className="text-sm text-[#5693AF] font-semibold">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right text-xs font-mono text-[#94A7B5] space-y-1">
                      <div className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 inline-block text-[#C5BCA2]">
                        {item.period}
                      </div>
                      <div className="flex items-center sm:justify-end gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#8B9A6F]" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#94A7B5]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5693AF] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#8B9A6F]/12 border border-[#8B9A6F]/30 text-[#C5BCA2]"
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

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="inline-flex items-center gap-2 font-display text-base font-extrabold text-[#F1F5F9]">
              <Award className="w-4 h-4 text-[#5693AF]" />
              Verified Certifications
            </h3>
            <span className="text-xs font-mono text-[#94A7B5]">
              LinkedIn Learning · Sep 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="rounded-2xl glass-surface p-4 flex flex-col justify-between gap-2 border border-white/10 hover:border-[#5693AF]/45 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#5693AF]">{cert.track}</span>
                  <span className="text-[#94A7B5]">{cert.date}</span>
                </div>
                <div className="text-sm font-semibold text-[#F1F5F9] leading-snug">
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
