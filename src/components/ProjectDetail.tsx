import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { Lightbox } from './Lightbox';

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const [selectedGalleryCat, setSelectedGalleryCat] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredGallery = useMemo(() => {
    if (selectedGalleryCat === 'All') return project.gallery;
    return project.gallery.filter((img) => img.category === selectedGalleryCat);
  }, [project.gallery, selectedGalleryCat]);

  const showCategoryFilter = project.galleryCategories.length > 1;

  return (
    <main className="detail-page">
      <div className="container">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to works
        </button>

        <header className="detail-header">
          <div className="detail-title-row">
            <div className="detail-icon">
              {project.icon ? (
                <img src={project.icon} alt={`${project.title} icon`} />
              ) : (
                <span>{project.iconText}</span>
              )}
            </div>
            <div>
              <span className="category-chip" style={{ marginBottom: 6 }}>
                {project.status}
              </span>
              <h1 className="detail-title">{project.title}</h1>
            </div>
          </div>

          <p className="detail-summary">{project.shortDescription}</p>

          <div className="detail-actions">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-dark"
              >
                {project.demoLabel || 'Open Live Demo'}
                <ArrowUpRight size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                View on GitHub
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          {project.ctaNote && (
            <p
              style={{
                fontSize: 14,
                color: '#4B5563',
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: 12,
                padding: '12px 16px',
                maxWidth: 740,
              }}
            >
              {project.ctaNote}
            </p>
          )}
        </header>

        {/* Three-Column Metadata Row */}
        <section className="meta-row" aria-label="Project metadata">
          <div>
            <div className="meta-label">Type</div>
            <div className="meta-value">{project.projectType}</div>
          </div>
          <div>
            <div className="meta-label">Client</div>
            <div className="meta-value">{project.client}</div>
          </div>
          <div>
            <div className="meta-label">Category</div>
            <div className="meta-value">{project.categories.join(' • ')}</div>
          </div>
        </section>

        {/* Overview */}
        <section className="detail-section">
          <h2 className="detail-section-title">Project Overview</h2>
          <div className="card">
            <p className="card-text" style={{ fontSize: 15.5, color: '#374151' }}>
              {project.fullDescription}
            </p>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="detail-section grid-2">
          <div className="card">
            <h2 className="detail-section-title" style={{ marginBottom: 10 }}>
              Problem Solved
            </h2>
            <p className="card-text">{project.problem}</p>
          </div>
          <div className="card">
            <h2 className="detail-section-title" style={{ marginBottom: 10 }}>
              Solution Implemented
            </h2>
            <p className="card-text">{project.solution}</p>
          </div>
        </section>

        {/* Key Features */}
        <section className="detail-section">
          <h2 className="detail-section-title">Key Features &amp; Modules</h2>
          <div className="grid-2">
            {project.keyFeatures.map((feat) => (
              <div key={feat.title} className="card">
                <h3 className="card-title">{feat.title}</h3>
                <p className="card-text">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies & Verified Results */}
        <section className="detail-section grid-2">
          <div className="card">
            <h2 className="detail-section-title" style={{ marginBottom: 10 }}>
              Technologies Used
            </h2>
            <div className="tag-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="detail-section-title" style={{ marginBottom: 10 }}>
              Verified Outcomes &amp; Notes
            </h2>
            <ul className="check-list" style={{ marginTop: 0 }}>
              {project.results.map((res) => (
                <li key={res}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2, color: '#111111' }} />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Categorized Visual Gallery */}
        {project.gallery.length > 0 && (
          <section className="detail-section">
            <div className="section-header" style={{ marginBottom: 18 }}>
              <div>
                <h2 className="detail-section-title" style={{ marginBottom: 4 }}>
                  Visual Gallery ({project.gallery.length})
                </h2>
                <p style={{ fontSize: 14, color: '#6B7280' }}>
                  Click any visual to inspect full resolution in lightbox view.
                </p>
              </div>
              {project.thumbnailLabel && (
                <span className="category-chip">
                  <Layers size={13} style={{ marginRight: 5 }} />
                  {project.thumbnailLabel}
                </span>
              )}
            </div>

            {showCategoryFilter && (
              <div className="filter-bar" role="tablist" aria-label="Gallery categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedGalleryCat === 'All'}
                  className={`filter-pill ${selectedGalleryCat === 'All' ? 'active' : ''}`}
                  onClick={() => setSelectedGalleryCat('All')}
                >
                  All
                  <span className="filter-count">{project.gallery.length}</span>
                </button>
                {project.galleryCategories.map((cat) => {
                  const count = project.gallery.filter((g) => g.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selectedGalleryCat === cat}
                      className={`filter-pill ${selectedGalleryCat === cat ? 'active' : ''}`}
                      onClick={() => setSelectedGalleryCat(cat)}
                    >
                      {cat}
                      <span className="filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="gallery-grid">
              {filteredGallery.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  className="gallery-item"
                  onClick={() => setLightboxIdx(idx)}
                >
                  <div className="gallery-img-wrap">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </div>
                  <div className="gallery-caption">
                    <div className="gallery-cat-label">
                      {img.category}
                      {img.visualType ? ` • ${img.visualType}` : ''}
                    </div>
                    <p className="gallery-caption-text">{img.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={filteredGallery}
          currentIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </main>
  );
};
