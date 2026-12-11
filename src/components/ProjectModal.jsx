import React from 'react';

export default function ProjectModal({ project, onClose }) {
  const isOpen = Boolean(project);

  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pmTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box modal-box-project">
        <button
          type="button"
          className="modal-close"
          aria-label="Close project modal"
          onClick={onClose}
        >
          ✕
        </button>

        {project && (
          <>
            {project.image && (
              <div className="modal-preview-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="modal-preview-img"
                />
              </div>
            )}

            <div className="eyebrow">{project.meta}</div>
            <h3 id="pmTitle" className="section-title" style={{ fontSize: '1.6rem' }}>
              {project.title}
            </h3>
            <p className="bento-desc" style={{ marginTop: '10px', fontSize: '14px' }}>
              {project.overview}
            </p>

            <div className="modal-meta-grid">
              <div>
                <div className="bento-label" style={{ marginBottom: '2px' }}>MY ROLE</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {project.role}
                </div>
              </div>
              <div>
                <div className="bento-label" style={{ marginBottom: '2px' }}>SCOPE</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {project.highlight}
                </div>
              </div>
            </div>

            {project.contributions && project.contributions.length > 0 && (
              <div className="modal-contrib-box">
                <div className="bento-label" style={{ marginBottom: '8px' }}>
                  {project.contribLabel || 'MY BACKEND & ADMIN CONTRIBUTIONS'}
                </div>
                <ul className="modal-contrib-list">
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="skill-tags" style={{ marginTop: '16px' }}>
              {project.tags.map((tag) => (
                <span key={tag} className="skill-chip">{tag}</span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
