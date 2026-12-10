import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0C141B] border border-white/15 shadow-2xl"
          >
            <div className="sticky top-0 z-10 bg-[#0C141B]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-[#5895B0]">
                  {project.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#F1F5F9]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#94A7B5] hover:text-[#F1F5F9] hover:border-[#5895B0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {(project.architecturePreview || project.thumbnail) && (
                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#091016]">
                  <img
                    src={project.architecturePreview || project.thumbnail}
                    alt={project.title}
                    className="w-full max-h-72 object-cover object-top"
                  />
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#5895B0] mb-2">
                  Overview
                </h4>
                <p className="text-sm text-[#94A7B5] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#5895B0] mb-2">
                  Key Outcomes
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="text-sm text-[#F1F5F9] flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5895B0] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.sqlSnippet && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#5895B0] mb-2">
                    Core Implementation Logic
                  </h4>
                  <pre className="p-4 rounded-xl bg-[#070C11] border border-white/10 text-xs font-mono text-[#C7BEA5] overflow-x-auto leading-relaxed">
                    <code>{project.sqlSnippet}</code>
                  </pre>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-white/15 text-[#F1F5F9] hover:border-[#5895B0] hover:text-[#5895B0] transition-colors"
                  >
                    <Github className="w-4 h-4" /> View GitHub Repo
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#5895B0] text-[#091016] hover:bg-[#407D96] transition-colors"
                  >
                    Open Live Dashboard <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
