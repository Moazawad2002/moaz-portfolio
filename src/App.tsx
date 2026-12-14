import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, FileText, Globe, MapPin } from 'lucide-react';
import { PROFILE } from './data/profile';
import {
  getProjectBySlug,
  getProjectsByFilter,
  PORTFOLIO_FILTERS,
  PROJECTS,
  type PortfolioCategory,
} from './data/projects';
import { Navbar } from './components/Navbar';
import { ProjectDetail } from './components/ProjectDetail';
import { ContactSection } from './components/ContactSection';

function parseSlugFromHash(): string | null {
  const hash = window.location.hash || '';
  const match = hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

export const App: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => parseSlugFromHash());
  const [activeFilter, setActiveFilter] = useState<'All' | PortfolioCategory>('All');

  useEffect(() => {
    const onHashChange = () => {
      setActiveSlug(parseSlugFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeProject = useMemo(
    () => (activeSlug ? getProjectBySlug(activeSlug) : undefined),
    [activeSlug]
  );

  const visibleProjects = useMemo(
    () => getProjectsByFilter(activeFilter),
    [activeFilter]
  );

  const navigateHome = () => {
    window.location.hash = '#/';
    setActiveSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProject = (slug: string) => {
    window.location.hash = `#/projects/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    if (activeProject) {
      window.location.hash = '#/';
      setActiveSlug(null);
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onGoHome={navigateHome} onContactClick={scrollToContact} />

      {activeProject ? (
        <ProjectDetail project={activeProject} onBack={navigateHome} />
      ) : (
        <main style={{ flex: 1 }}>
          {/* Hero Section */}
          <section className="hero">
            <div className="container">
              <img
                src={PROFILE.avatar}
                alt="Moaz Awad brand profile"
                className="hero-avatar"
                width={68}
                height={68}
              />
              <h1 className="hero-title">{PROFILE.greeting}</h1>
              <p className="hero-subtitle">{PROFILE.positioning}</p>
              <div className="hero-meta-row">
                <span className="hero-meta-item">
                  <MapPin size={15} />
                  {PROFILE.location}
                </span>
                <span className="hero-meta-item">
                  <Globe size={15} />
                  {PROFILE.languages.join(' • ')}
                </span>
                <a
                  href={PROFILE.contact.portfolioPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-meta-link"
                >
                  <FileText size={15} />
                  Portfolio PDF
                </a>
              </div>
            </div>
          </section>

          {/* My Works — Interactive Portfolio */}
          <section id="works" className="section" style={{ paddingTop: 12 }}>
            <div className="container">
              <div className="section-header" style={{ marginBottom: 20 }}>
                <div>
                  <h2 className="section-title">My works</h2>
                  <p className="section-lead">
                    Real business systems, interactive dashboards, n8n workflow automations, AI solutions, and data analytics case studies.
                  </p>
                </div>
              </div>

              {/* Interactive Pill Filters */}
              <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
                {PORTFOLIO_FILTERS.map((filter) => {
                  const count = getProjectsByFilter(filter).length;
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveFilter(filter)}
                    >
                      {filter}
                      <span className="filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Responsive 3/2/1 Project Grid */}
              <div className="projects-grid">
                {visibleProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className="project-card"
                    onClick={() => navigateToProject(project.slug)}
                  >
                    <div className="project-preview">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                      />
                    </div>
                    <div className="project-card-body">
                      <div className="project-card-head">
                        <div className="project-icon-badge">
                          {project.icon ? (
                            <img src={project.icon} alt="" aria-hidden="true" />
                          ) : (
                            <span>{project.iconText}</span>
                          )}
                        </div>
                        <h3 className="project-card-title">{project.title}</h3>
                      </div>
                      <p className="project-card-desc">{project.shortDescription}</p>
                      <div className="project-card-footer">
                        <span className="category-chip">
                          {activeFilter === 'All' ? project.category : activeFilter}
                        </span>
                        <span className="card-arrow" aria-hidden="true">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="section section-divider">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">{PROFILE.about.title}</h2>
                </div>
              </div>

              <div className="grid-2" style={{ marginBottom: 24 }}>
                {PROFILE.about.paragraphs.map((para) => (
                  <p key={para.slice(0, 24)} className="card-text" style={{ fontSize: 15.5 }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="grid-3">
                {PROFILE.about.pillars.map((pillar) => (
                  <div key={pillar.title} className="card">
                    <h3 className="card-title">{pillar.title}</h3>
                    <p className="card-text">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="section section-divider">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Services</h2>
                  <p className="section-lead">
                    Practical solutions built to eliminate manual work, enforce operational control, and turn business data into clear decisions.
                  </p>
                </div>
              </div>

              <div className="grid-3">
                {PROFILE.services.map((service) => (
                  <div key={service.title} className="card">
                    <h3 className="card-title">{service.title}</h3>
                    <p className="card-text">{service.description}</p>
                    <ul className="check-list">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <Check size={15} style={{ flexShrink: 0, marginTop: 3, color: '#111111' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills & Technologies Section */}
          <section id="skills" className="section section-divider">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Skills &amp; Technologies</h2>
                  <p className="section-lead">
                    Tools, frameworks, databases, and analytical platforms used across my real business systems and automation work.
                  </p>
                </div>
              </div>

              <div className="grid-3">
                {PROFILE.skillGroups.map((group) => (
                  <div key={group.title} className="card">
                    <h3 className="card-title">{group.title}</h3>
                    <div className="tag-list">
                      {group.items.map((skill) => (
                        <span key={skill} className="tag-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Experience, Education & Certifications */}
          <section id="background" className="section section-divider">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Background &amp; Credentials</h2>
                </div>
              </div>

              <div className="grid-2" style={{ marginBottom: 24 }}>
                {PROFILE.experience.map((exp) => (
                  <div key={`${exp.role}-${exp.organization}`} className="card">
                    <div className="meta-label" style={{ marginBottom: 6 }}>
                      {exp.period}
                    </div>
                    <h3 className="card-title">{exp.role}</h3>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                      {exp.organization}
                    </p>
                    <p className="card-text">{exp.summary}</p>
                  </div>
                ))}
              </div>

              <div className="grid-2">
                <div className="card">
                  <div className="meta-label" style={{ marginBottom: 6 }}>
                    Education • {PROFILE.education.period}
                  </div>
                  <h3 className="card-title">{PROFILE.education.degree}</h3>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 8 }}>
                    {PROFILE.education.institution}
                  </p>
                  <p className="card-text">{PROFILE.education.coursework}</p>
                </div>

                <div className="card">
                  <div className="meta-label" style={{ marginBottom: 10 }}>
                    Verified Certifications
                  </div>
                  <ul className="check-list" style={{ marginTop: 0 }}>
                    {PROFILE.certifications.map((cert) => (
                      <li key={cert.title}>
                        <Check size={15} style={{ flexShrink: 0, marginTop: 3, color: '#111111' }} />
                        <span>
                          <strong>{cert.title}</strong> — {cert.issuer}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <ContactSection />
        </main>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 {PROFILE.brandName}. All rights reserved.</span>
          <span>{PROJECTS.length} documented projects • Alexandria, Egypt</span>
        </div>
      </footer>
    </div>
  );
};
