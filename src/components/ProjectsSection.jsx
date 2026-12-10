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
    <div className="w-full h-full bg-gradient-to-br from-[#0F1B24] via-[#0B141D] to-[#080F16] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5693AF]">
          <TrendingDown className="w-4 h-4" />
          <span>CHURN RISK COHORTS</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#8B9A6F]/20 text-[#C5BCA2] border border-[#8B9A6F]/30">
          87.4% Recall
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2.5 items-end h-28 my-3 px-2">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
            <div
              className="w-full rounded-t-xl bg-gradient-to-t from-[#3D839E]/45 to-[#5693AF] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"
              style={{ height: `${b.h}%` }}
            />
            <span className="text-[10px] font-mono text-[#94A7B5]">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A7B5] pt-2 border-t border-white/10">
        <span>Top Driver: Support Latency</span>
        <span className="text-[#8B9A6F]">-18.4% Churn</span>
      </div>
    </div>
  );
}

function StudentGradeTrackerThumbnail() {
  const bands = [
    { label: 'A+', pct: 88, color: 'bg-[#5693AF]' },
    { label: 'A', pct: 74, color: 'bg-[#8B9A6F]' },
    { label: 'B+', pct: 56, color: 'bg-[#C5BCA2]' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0F1B24] via-[#0B141D] to-[#080F16] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5693AF]">
          <GraduationCap className="w-4 h-4" />
          <span>ACADEMIC GPA ENGINE</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#8B9A6F]/20 text-[#C5BCA2] border border-[#8B9A6F]/30">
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
        <span className="text-[#C5BCA2]">Top Score: 98.0%</span>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects, onOpenModal }) {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5693AF] mb-3">
            // Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F1F5F9] mb-3">
            Projects Showcase
          </h2>
          <p className="text-[#94A7B5] text-base">
            Interactive dashboards, analytical pipelines, and structured data tools built with clean rounded precision.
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
                className={`rounded-3xl glass-surface glass-surface-hover overflow-hidden flex flex-col ${
                  isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Thumbnail */}
                <div
                  className={`relative bg-[#0B131B] overflow-hidden group ${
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

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#080F16]/85 backdrop-blur-md text-[#5693AF] border border-[#5693AF]/35">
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
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#F1F5F9] mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#C5BCA2] mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[#94A7B5] leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-2.5 mb-5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl bg-[#080F16]/75 border border-white/10 px-3 py-2.5"
                          >
                            <div className="text-[10px] font-mono text-[#94A7B5] truncate">
                              {m.label}
                            </div>
                            <div className="text-sm sm:text-base font-extrabold text-[#5693AF]">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-[#C5BCA2]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() => onOpenModal(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#5693AF]/15 text-[#5693AF] border border-[#5693AF]/35 hover:bg-[#5693AF] hover:text-[#080F16] transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      View Insights
                    </motion.button>

                    <div className="flex items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#F1F5F9] border border-white/15 hover:border-[#5693AF]/60 hover:text-[#5693AF] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#5693AF] text-[#080F16] pixar-pill-3d hover:bg-[#437E99] transition-colors"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                          Live Demo
                          <ExternalLink className="w-3 h-3" />
                        </motion.a>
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
