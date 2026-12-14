import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, ShieldCheck, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!project) return undefined;
    setSlideIndex(project.initialSlideIndex || 0);
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  const gallery = project?.gallery || [];
  const activeSlide = gallery[slideIndex];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">{project.badge}</span>
                <h2 id="project-modal-title">{project.title}</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="modal-content">
              {gallery.length > 0 && activeSlide ? (
                <div className="modal-gallery">
                  <div className="modal-gallery-stage">
                    <img src={activeSlide.src} alt={activeSlide.alt} />
                  </div>
                  <div className="gallery-tabs modal-gallery-tabs" role="tablist" aria-label="Case study screenshots">
                    {gallery.map((slide, index) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={index === slideIndex}
                        className={index === slideIndex ? 'gallery-tab is-active' : 'gallery-tab'}
                        onClick={() => setSlideIndex(index)}
                      >
                        {slide.shortLabel}
                      </button>
                    ))}
                  </div>
                  <p className="gallery-caption">{activeSlide.caption}</p>
                </div>
              ) : (
                <div className="modal-images">
                  {project.thumbnail && <img src={project.thumbnail} alt={`${project.title} preview`} />}
                  {project.architecturePreview && (
                    <img src={project.architecturePreview} alt={`${project.title} data architecture diagram`} />
                  )}
                </div>
              )}

              <p className="modal-subtitle">{project.subtitle}</p>
              <p className="modal-description">{project.description}</p>

              {project.metrics && project.metrics.length > 0 && (
                <div className="modal-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="metric-cell">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="modal-outcomes">
                <h3>What the analysis surfaced</h3>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>

              {project.sqlSnippet && (
                <div className="modal-code">
                  <h3>{project.codeLabel || 'Query excerpt'}</h3>
                  <pre><code>{project.sqlSnippet}</code></pre>
                </div>
              )}

              {project.deliverables && project.deliverables.length > 0 && (
                <div className="modal-deliverables">
                  <h3>Repository deliverables</h3>
                  <div className="deliverables-links">
                    {project.deliverables.map((item) => (
                      <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="deliverable-chip">
                        {item.label} <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {project.provenanceNote && (
                <p className="provenance-note modal-provenance">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>{project.provenanceNote}</span>
                </p>
              )}

              <div className="project-stack modal-stack">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>

              <div className="modal-actions">
                {project.githubUrl && (
                  <a className="button button-dark" href={project.githubUrl} target="_blank" rel="noreferrer">
                    <Github size={16} /> View on GitHub <ArrowUpRight size={15} />
                  </a>
                )}
                {project.liveUrl && (
                  <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} /> Open live dashboard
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
