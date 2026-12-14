import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link">
        View on GitHub <ArrowUpRight size={15} />
      </a>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link text-link-dark">
          Live dashboard <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection({
  projects,
  gallery = [],
  deliverables = [],
  provenanceNote = '',
  onOpenModal,
}) {
  const featured = projects.find((project) => project.featured) || projects[0];
  const modules = projects.filter((project) => project.id !== featured.id);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeSlide = gallery[activeSlideIndex] || {
    src: featured.thumbnail,
    alt: `${featured.title} Power BI dashboard`,
    overline: 'POWER BI · EXECUTIVE OVERVIEW',
    caption: featured.subtitle,
  };

  const openFeaturedModal = (initialIndex = activeSlideIndex) => {
    onOpenModal({
      ...featured,
      gallery,
      initialSlideIndex: initialIndex,
      deliverables,
      provenanceNote,
    });
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow section-eyebrow">Selected work <span>— 01 / 03</span></p>
            <h2>Analysis built to<br /><span className="headline-mark">be used.</span></h2>
          </div>
          <p className="section-summary">
            From raw utility disclosures to decision-ready reporting across Python, SQL, Power BI, Excel, and Streamlit.
          </p>
        </div>

        <article className="featured-project">
          <div className="featured-media">
            <div className="media-topbar">
              <span>{activeSlide.overline}</span>
              <span>{activeSlide.label || 'Click to expand'}</span>
            </div>
            <button
              type="button"
              className="featured-image project-image-button"
              onClick={() => openFeaturedModal(activeSlideIndex)}
              aria-label={`Open ${featured.title} case study — ${activeSlide.label || 'preview'}`}
            >
              <img src={activeSlide.src} alt={activeSlide.alt} />
              <span className="image-open"><ArrowUpRight size={19} /></span>
            </button>

            {gallery.length > 0 && (
              <div className="gallery-controls">
                <div className="gallery-tabs" role="tablist" aria-label="NTPC dashboard views">
                  {gallery.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={index === activeSlideIndex}
                      className={index === activeSlideIndex ? 'gallery-tab is-active' : 'gallery-tab'}
                      onClick={() => setActiveSlideIndex(index)}
                    >
                      {slide.shortLabel}
                    </button>
                  ))}
                </div>
                <p className="gallery-caption">{activeSlide.caption}</p>
              </div>
            )}
          </div>

          <div className="featured-copy">
            <div className="project-kicker">
              <span className="project-number">01</span>
              <span>{featured.badge}</span>
            </div>
            <h3>{featured.title}</h3>
            <p className="project-subtitle">{featured.subtitle}</p>
            <p className="project-description">{featured.description}</p>

            <div className="featured-metrics">
              {featured.metrics.map((metric) => (
                <div key={metric.label} className="metric-cell">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>

            <div className="project-stack">
              {featured.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>

            <div className="featured-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => openFeaturedModal(activeSlideIndex)}
              >
                Explore full case study <ArrowRight size={16} />
              </button>
              <ProjectLinks project={featured} />
            </div>
          </div>
        </article>

        {deliverables.length > 0 && (
          <div className="deliverables-bar">
            <span className="deliverables-label">DELIVERABLES</span>
            <div className="deliverables-links">
              {deliverables.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="deliverable-chip">
                  {item.label} <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="supporting-heading">
          <h3>Inside the case study</h3>
          <span>Verified analytical modules, SQL/DAX queries, and deliverables.</span>
        </div>

        <div className="supporting-grid">
          {modules.map((project, index) => (
            <article className="supporting-project" key={project.id}>
              {project.overline && (
                <div className="media-topbar media-topbar-compact">
                  <span>{project.overline}</span>
                  <span>0{index + 2}</span>
                </div>
              )}
              <button
                type="button"
                className="supporting-image project-image-button"
                onClick={() => onOpenModal(project)}
                aria-label={`Open ${project.title} details`}
              >
                <img src={project.thumbnail} alt={`${project.title} screenshot`} />
                <span className="image-open image-open-compact"><ArrowUpRight size={16} /></span>
              </button>
              <div className="supporting-copy">
                <div className="project-kicker">
                  <span className="project-number">0{index + 2}</span>
                  <span>{project.badge}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="supporting-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
                <div className="project-stack">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <button
                  type="button"
                  className="text-link details-link"
                  onClick={() => onOpenModal(project)}
                >
                  View insights &amp; query <ArrowRight size={15} />
                </button>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        {provenanceNote && (
          <p className="provenance-note">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{provenanceNote}</span>
          </p>
        )}
      </div>
    </section>
  );
}
