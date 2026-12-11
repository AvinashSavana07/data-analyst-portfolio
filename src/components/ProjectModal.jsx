import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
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
              <div><span className="eyebrow">{project.badge}</span><h2 id="project-modal-title">{project.title}</h2></div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
            </div>
            <div className="modal-content">
              <div className="modal-images">
                {project.thumbnail && <img src={project.thumbnail} alt={`${project.title} dashboard`} />}
                {project.architecturePreview && <img src={project.architecturePreview} alt={`${project.title} data architecture diagram`} />}
              </div>
              <p className="modal-subtitle">{project.subtitle}</p>
              <p className="modal-description">{project.description}</p>
              <div className="modal-outcomes">
                <h3>What the analysis surfaced</h3>
                <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </div>
              {project.sqlSnippet && <div className="modal-code"><h3>Query excerpt</h3><pre><code>{project.sqlSnippet}</code></pre></div>}
              <div className="project-stack modal-stack">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="modal-actions">
                {project.githubUrl && <a className="button button-dark" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub repository <ArrowUpRight size={15} /></a>}
                {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Open live dashboard</a>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
