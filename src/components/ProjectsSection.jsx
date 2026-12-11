import React, { useEffect, useRef, useState } from 'react';
import { FILTER_CATEGORIES, PROJECTS } from '../data/portfolioData';

export default function ProjectsSection({ onSelectProject, onSpotlightMove }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const indicatorRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeFilter];
      const pill = indicatorRef.current;
      if (btn && pill) {
        pill.style.left = `${btn.offsetLeft}px`;
        pill.style.width = `${btn.offsetWidth}px`;
      }
    };
    const timer = setTimeout(updatePill, 40);
    window.addEventListener('resize', updatePill);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePill);
    };
  }, [activeFilter]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="section-head reveal">
          <div style={{ flex: 1, minWidth: '240px' }}>
            <span className="eyebrow">SELECTED BUILDS</span>
            <span className="heading-mask">
              <h2 className="section-title">PROJECTS</h2>
            </span>
            <div className="section-hairline" />
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter Projects">
            <span ref={indicatorRef} className="filter-pill-indicator" aria-hidden="true" />
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                ref={(el) => { tabRefs.current[category] = el; }}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                className={`filter-tab magnetic${activeFilter === category ? ' active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <article
              key={`${activeFilter}-${project.id}`}
              className="ed-card bracket-box spotlight-card project-card"
              style={{ '--delay': `${idx * 45}ms` }}
              onPointerMove={onSpotlightMove}
            >
              <div
                className={`project-thumb${project.image ? ' has-screenshot' : ''}`}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title} details`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-thumb-img"
                    style={project.thumbPosition ? { objectPosition: project.thumbPosition } : undefined}
                    loading="lazy"
                  />
                ) : (
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 268 130"
                    fill="none"
                    dangerouslySetInnerHTML={{ __html: project.svg }}
                  />
                )}
              </div>

              <div className="project-body">
                <div>
                  <div className="project-meta">{project.meta}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.short}</p>
                </div>

                <div className="project-footer">
                  <span className="pill-tag">{project.category}</span>
                  <button
                    type="button"
                    className="details-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    DETAILS &gt;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
