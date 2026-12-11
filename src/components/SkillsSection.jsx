import React from 'react';
import { Activity, BarChart3, Braces, Database } from 'lucide-react';

const icons = [Activity, Braces, BarChart3, Database];

export default function SkillsSection({ categories }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow section-eyebrow">Toolkit <span>— 02 / 03</span></p>
            <h2>Tools for the<br /><span className="headline-mark">whole workflow.</span></h2>
          </div>
          <p className="section-summary">A practical mix of analysis, data preparation, and communication tools.</p>
        </div>
        <div className="skills-grid">
          {categories.map((category, index) => {
            const Icon = icons[index] || Braces;
            return (
              <article className="skill-card" key={category.title}>
                <div className="skill-topline"><span>0{index + 1}</span><Icon size={19} strokeWidth={1.8} /></div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <div className="skill-tags">{category.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
