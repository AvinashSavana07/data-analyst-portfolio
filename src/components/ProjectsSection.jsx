import React from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Code2,
  BarChart2,
  GraduationCap,
  TrendingDown,
} from 'lucide-react';

function ChurnThumbnail() {
  const bars = [
    { label: 'M1', h: 78 },
    { label: 'M3', h: 66 },
    { label: 'M6', h: 52 },
    { label: 'M9', h: 41 },
    { label: 'M12', h: 31 },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#101B24] via-[#0C141B] to-[#091016] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5895B0]">
          <TrendingDown className="w-4 h-4" />
          <span>CHURN RISK COHORTS</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#8D9B71]/20 text-[#C7BEA5] border border-[#8D9B71]/30">
          87.4% Recall
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2.5 items-end h-28 my-3 px-2">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-[#3B6B82]/40 to-[#5895B0]"
              style={{ height: `${b.h}%` }}
            />
            <span className="text-[10px] font-mono text-[#94A7B5]">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A7B5] pt-2 border-t border-white/10">
        <span>Top Driver: Support Latency</span>
        <span className="text-[#8D9B71]">-18.4% Churn</span>
      </div>
    </div>
  );
}

function StudentGradeTrackerThumbnail() {
  const bands = [
    { label: 'A+', pct: 88, color: 'bg-[#5895B0]' },
    { label: 'A', pct: 74, color: 'bg-[#8D9B71]' },
    { label: 'B+', pct: 56, color: 'bg-[#C7BEA5]' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#101B24] via-[#0C141B] to-[#091016] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5895B0]">
          <GraduationCap className="w-4 h-4" />
          <span>ACADEMIC GPA ENGINE</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#8D9B71]/20 text-[#C7BEA5] border border-[#8D9B71]/30">
          Java · OOP
        </span>
      </div>

      <div className="space-y-2.5 my-4">
        {bands.map((band) => (
          <div key={band.label} className="flex items-center gap-3 text-xs font-mono">
            <span className="w-6 text-[#94A7B5]">{band.label}</span>
            <div className="flex-1 h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
              <div className={`h-full rounded-full ${band.color}`} style={{ width: `${band.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A7B5] pt-2 border-t border-white/10">
        <span>Class Avg: 86.4%</span>
        <span className="text-[#C7BEA5]">Top Score: 98.0%</span>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects, onOpenModal }) {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5895B0] mb-3">
            // Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
            Featured Bento Projects
          </h2>
          <p className="text-[#94A7B5] text-base">
            Interactive BI dashboards, analytical pipelines, and clean software utilities backed by reproducible metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, idx) => {
            const isFeatured = Boolean(project.featured);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-2xl glass-surface glass-surface-hover overflow-hidden flex flex-col ${
                  isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Thumbnail */}
                <div
                  className={`relative bg-[#0C141B] overflow-hidden group ${
                    isFeatured
                      ? 'lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full border-b lg:border-b-0 lg:border-r border-white/10'
                      : 'aspect-[16/10] border-b border-white/10'
                  }`}
                >
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} Dashboard Screenshot`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : project.thumbnailType === 'churn' ? (
                    <ChurnThumbnail />
                  ) : (
                    <StudentGradeTrackerThumbnail />
                  )}

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#091016]/85 backdrop-blur-md text-[#5895B0] border border-[#5895B0]/35">
                    {project.badge}
                  </span>
                </div>

                {/* Card Body */}
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between ${
                    isFeatured ? 'lg:col-span-6' : 'flex-1'
                  }`}
                >
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F1F5F9] mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#C7BEA5] mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[#94A7B5] leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Key Metrics Row */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-2.5 mb-5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl bg-[#091016]/70 border border-white/10 px-3 py-2.5"
                          >
                            <div className="text-[10px] font-mono text-[#94A7B5] truncate">
                              {m.label}
                            </div>
                            <div className="text-sm sm:text-base font-bold text-[#5895B0]">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-[#C7BEA5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenModal(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#5895B0]/15 text-[#5895B0] border border-[#5895B0]/30 hover:bg-[#5895B0] hover:text-[#091016] transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      View Insights
                    </button>

                    <div className="flex items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#F1F5F9] border border-white/15 hover:border-[#5895B0]/60 hover:text-[#5895B0] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#5895B0] text-[#091016] hover:bg-[#407D96] transition-colors"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                          Live Demo
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
