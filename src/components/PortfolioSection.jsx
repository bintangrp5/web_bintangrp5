import { useEffect, useState } from 'react';
import {
  Code2,
  ExternalLink,
  FileCheck2,
  Layers,
  Maximize2,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';

const TABS = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: FileCheck2 },
  { id: 'leadership', label: 'Leadership & Community', icon: Users },
  { id: 'techstack', label: 'Tech Stack', icon: Layers },
];


function ProjectImageCarousel({ project }) {
  const images = project.images?.length
    ? project.images
    : [project.image];

  const [activeIndex, setActiveIndex] = useState(0);

  const changeImage = (e, direction) => {
    e.stopPropagation();
    sfx.playSwitch();

    setActiveIndex((current) =>
      (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="project-thumb-wrap">
      <img
        key={images[activeIndex]}
        src={images[activeIndex]}
        alt={`${project.title} - gambar ${activeIndex + 1}`}
        loading="lazy"
      />

      {images.length > 1 && (
        <div className="project-image-controls">
          <button
            type="button"
            className="project-image-arrow prev"
            aria-label="Gambar sebelumnya"
            onClick={(e) => changeImage(e, -1)}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="project-image-arrow next"
            aria-label="Gambar selanjutnya"
            onClick={(e) => changeImage(e, 1)}
          >
            <ChevronRight size={18} />
          </button>

          <div className="project-image-pagination">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Lihat gambar ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`project-image-dot ${activeIndex === index ? 'active' : ''
                  }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(index);
                  sfx.playSwitch();
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


export default function PortfolioSection({ activeTab, onTabChange, onOpenProject }) {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="Portofolio" className="section-container">
      <div className="section-header-center gs-reveal">
        <h2 className="section-display-title">
          <span className="grad-vi">Portfolio</span>
        </h2>
        <p className="section-subtitle">
          Eksplorasi proyek aplikasi, sertifikat kompetensi, pengalaman organisasi & volunteer, serta teknologi yang saya gunakan.
        </p>
      </div>

      {/* Tab Bar */}
      <div className="portfolio-tabs-bar gs-reveal" role="tablist" aria-label="Portfolio categories">
        {TABS.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`portfolio-tab-btn${isActive ? ' is-active' : ''}`}
              onClick={() => {
                sfx.playSwitch();
                onTabChange(tab.id);
              }}
            >
              <IconComponent size={17} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {activeTab === 'projects' && (
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <article
              key={project.slug}
              className="dark-glass-card project-card"
              onClick={() => {
                sfx.playClick();
                onOpenProject(project);
              }}
            >
              <ProjectImageCarousel project={project} />
              <div className="project-card-head">
                <h3 className="project-title">{project.title}</h3>
                <button
                  type="button"
                  className="project-icon-btn project-details-btn"
                  aria-label={`Lihat detail ${project.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    sfx.playClick();
                    onOpenProject(project);
                  }}
                >
                  <span>Details</span>
                  <ArrowRight size={15} />
                </button>
              </div>
              <p className="project-desc">{project.shortDesc}</p>
              <div className="project-tech-pills">
                {project.tech.slice(0, 4).map((tech) => (
                  <span key={tech} className="project-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Certificates Grid */}
      {activeTab === 'certificates' && (
        <div className="projects-grid">
          {portfolioData.certificates.map((cert) => (
            <div
              key={cert.id}
              className="dark-glass-card cert-card"
              role="button"
              tabIndex={0}
              onClick={() => {
                sfx.playClick();
                setSelectedCertificate(cert);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCertificate(cert);
                }
              }}
            >
              <div className="cert-img-wrap">
                <img src={cert.image} alt={cert.title} loading="lazy" />
                <div className="cert-overlay">
                  <Maximize2 size={24} />
                  <span>Lihat Sertifikat</span>
                </div>
              </div>
              <div className="cert-meta">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">
                  {cert.issuer} • {cert.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leadership & Community Grid */}
      {activeTab === 'leadership' && (
        <div className="projects-grid">
          {portfolioData.leadership.map((item) => (
            <div
              key={item.id}
              className="dark-glass-card cert-card"
              role="button"
              tabIndex={0}
              onClick={() => {
                sfx.playClick();
                setSelectedCertificate(item);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCertificate(item);
                }
              }}
            >
              <div className="cert-img-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="cert-overlay">
                  <Maximize2 size={24} />
                  <span>Lihat Dokumentasi</span>
                </div>
              </div>
              <div className="cert-meta">
                <div className="cert-title">{item.title}</div>
                <div className="cert-issuer">
                  {item.organization} • {item.date}
                </div>
                {item.description && <p className="leadership-desc">{item.description}</p>}
                {item.skills?.length > 0 && (
                  <div className="leadership-skills">
                    {item.skills.map((skill) => (
                      <span key={skill} className="leadership-skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tech Stack Grid */}
      {activeTab === 'techstack' && (
        <div className="tech-grid">
          {portfolioData.techStack.map((tech) => (
            <div
              key={tech.name}
              className="dark-glass-card tech-tile"
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${tech.color}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: tech.color,
                  boxShadow: `0 0 18px ${tech.color}22`,
                }}
              >
                {tech.short}
              </div>
              <span className="tech-tile-name">{tech.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Certificate / Achievement Lightbox Modal */}
      {selectedCertificate && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Sertifikat"
          onClick={() => setSelectedCertificate(null)}
        >
          <div className="dark-glass-card cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-modal-close"
              aria-label="Tutup modal"
              onClick={() => {
                sfx.playClick();
                setSelectedCertificate(null);
              }}
            >
              <X size={20} />
            </button>
            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="cert-modal-img"
            />
            <div style={{ marginTop: 14, textAlign: 'center' }}>
              <div className="cert-title">{selectedCertificate.title}</div>
              <div className="cert-issuer">
                {selectedCertificate.issuer || selectedCertificate.organization} • {selectedCertificate.date}
              </div>
              {selectedCertificate.description && (
                <p className="leadership-modal-desc">{selectedCertificate.description}</p>
              )}
              {selectedCertificate.pdfUrl && (
                <a
                  href={selectedCertificate.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-details-btn"
                  style={{ marginTop: 12, textDecoration: 'none' }}
                  onClick={() => sfx.playClick()}
                >
                  <span>Buka File PDF Asli</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
