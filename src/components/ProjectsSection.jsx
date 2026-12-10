import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, BarChart2, GraduationCap } from 'lucide-react';

function StudentGradeTrackerThumbnail() {
  const sampleBands = [
    { label: 'A+', pct: 88, color: 'bg-[#6BA4BF]' },
    { label: 'A', pct: 74, color: 'bg-[#8B9474]' },
    { label: 'B+', pct: 56, color: 'bg-[#C5BCA8]' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#101822] via-[#0D131A] to-[#0A0F14] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#6BA4BF]">
          <GraduationCap className="w-4 h-4" />
          <span>ACADEMIC GPA ENGINE</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#8B9474]/20 text-[#C5BCA8] border border-[#8B9474]/30">
          Java · OOP
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 my-4">
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
          <div className="text-[10px] font-mono text-[#9BB0BF]">CLASS AVG</div>
          <div className="text-lg font-bold text-[#F3F6F8]">86.4%</div>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
          <div className="text-[10px] font-mono text-[#9BB0BF]">TOP SCORE</div>
          <div className="text-lg font-bold text-[#6BA4BF]">98.0%</div>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
          <div className="text-[10px] font-mono text-[#9BB0BF]">COHORT</div>
          <div className="text-lg font-bold text-[#C5BCA8]">Validated</div>
        </div>
      </div>

      <div className="space-y-2">
        {sampleBands.map((band) => (
          <div key={band.label} className="flex items-center gap-3 text-xs font-mono">
            <span className="w-6 text-[#9BB0BF]">{band.label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div className={`h-full rounded-full ${band.color}`} style={{ width: `${band.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects, onOpenModal }) {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#6BA4BF] mb-3">
            // Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3F6F8] mb-3">
            Featured Projects
          </h2>
          <p className="text-[#9BB0BF] text-base">
            End-to-end data pipelines, interactive BI dashboards, and structured Java data-processing projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="rounded-2xl glass-surface glass-surface-hover overflow-hidden flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-[#0D131A] border-b border-white/10 overflow-hidden group">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} Dashboard Preview`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <StudentGradeTrackerThumbnail />
                )}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#0A0F14]/80 backdrop-blur-md text-[#6BA4BF] border border-[#6BA4BF]/30">
                  {project.badge}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#F3F6F8] mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[#C5BCA8] mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-[#9BB0BF] leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="space-y-2 mb-5">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-xs text-[#9BB0BF]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8B9474] mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-[#C5BCA8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Links */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenModal(project)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#6BA4BF]/15 text-[#6BA4BF] border border-[#6BA4BF]/30 hover:bg-[#6BA4BF] hover:text-[#0A0F14] transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Inspect Details
                  </button>

                  <div className="flex items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#F3F6F8] border border-white/15 hover:border-[#6BA4BF]/60 hover:text-[#6BA4BF] transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#6BA4BF] text-[#0A0F14] hover:bg-[#538CA8] transition-colors"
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
          ))}
        </div>
      </div>
    </section>
  );
}
