import React from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, Code2, Database, Github } from 'lucide-react';

function ProjectArtwork({ type }) {
  if (type === 'churn') {
    return (
      <div className="project-art churn-art" aria-label="Illustrative customer cohort chart">
        <div className="art-heading"><span>COHORT RETENTION</span><span className="art-label">ANALYSIS</span></div>
        <div className="retention-chart">
          {[82, 72, 64, 52, 47, 39, 31, 28, 22, 19, 15, 12].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
        </div>
        <div className="art-axis"><span>MONTH 01</span><span>MONTH 12</span></div>
        <div className="art-watermark"><BarChart3 size={16} /> CUSTOMER ANALYTICS</div>
      </div>
    );
  }
  return (
    <div className="project-art grades-art" aria-label="Illustrative grade distribution chart">
      <div className="art-heading"><span>GRADE DISTRIBUTION</span><span className="art-label">JAVA</span></div>
      <div className="grade-bars">
        {[['A+', 84], ['A', 68], ['B+', 51], ['B', 34], ['C', 20]].map(([label, height]) => (
          <div className="grade-column" key={label}><i style={{ height: `${height}%` }} /><span>{label}</span></div>
        ))}
      </div>
      <div className="art-watermark"><Database size={16} /> ACADEMIC TRACKER</div>
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link">View on GitHub <ArrowUpRight size={15} /></a>
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link text-link-dark">Live dashboard <ArrowUpRight size={15} /></a>}
    </div>
  );
}

export default function ProjectsSection({ projects, onOpenModal }) {
  const featured = projects.find((project) => project.featured) || projects[0];
  const supporting = projects.filter((project) => project.id !== featured.id);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow section-eyebrow">Selected work <span>— 01 / 03</span></p>
            <h2>Analysis built to<br /><span className="headline-mark">be used.</span></h2>
          </div>
          <p className="section-summary">From source data to decision-ready reporting. Here’s how I bring the pieces together.</p>
        </div>

        <article className="featured-project">
          <button type="button" className="featured-image project-image-button" onClick={() => onOpenModal(featured)} aria-label={`Open ${featured.title} case study`}>
            <img src={featured.thumbnail} alt={`${featured.title} Power BI dashboard`} />
            <span className="image-overline">POWER BI · EXECUTIVE OVERVIEW</span>
            <span className="image-open"><ArrowUpRight size={19} /></span>
          </button>
          <div className="featured-copy">
            <div className="project-kicker"><span className="project-number">01</span><span>{featured.badge}</span></div>
            <h3>{featured.title}</h3>
            <p className="project-subtitle">{featured.subtitle}</p>
            <p className="project-description">{featured.description}</p>

            <div className="featured-metrics">
              {featured.metrics.map((metric) => (
                <div key={metric.label} className="metric-cell"><strong>{metric.value}</strong><span>{metric.label}</span></div>
              ))}
            </div>

            <div className="project-stack">{featured.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="featured-actions">
              <button type="button" className="button button-primary" onClick={() => onOpenModal(featured)}>Explore the case study <ArrowRight size={16} /></button>
              <ProjectLinks project={featured} />
            </div>
          </div>
        </article>

        <div className="supporting-heading"><h3>More projects</h3><span>Smaller builds, different questions.</span></div>
        <div className="supporting-grid">
          {supporting.map((project, index) => (
            <article className="supporting-project" key={project.id}>
              <button type="button" className="supporting-image project-image-button" onClick={() => onOpenModal(project)} aria-label={`Open ${project.title} details`}>
                <ProjectArtwork type={project.thumbnailType} />
                <span className="image-open"><ArrowUpRight size={18} /></span>
              </button>
              <div className="supporting-copy">
                <div className="project-kicker"><span className="project-number">0{index + 2}</span><span>{project.badge}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <button type="button" className="text-link details-link" onClick={() => onOpenModal(project)}>Project details <ArrowRight size={15} /></button>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
