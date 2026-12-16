import { useEffect, useState } from 'react';
import {
  Code2,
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

/**
 * @param {any} item
 * @returns {string[]}
 */
function getItemImages(item) {
  if (Array.isArray(item?.images) && item.images.length > 0) {
    return item.images;
  }
  return item?.image ? [item.image] : [];
}

/**
 * @param {{ item: any, wrapClassName?: string }} props
 */
function ImageCarousel({ item, wrapClassName = 'project-thumb-wrap' }) {
  const images = getItemImages(item);
  const [activeIndex, setActiveIndex] = useState(0);

  /**
   * @param {any} e
   * @param {number} direction
   */
  const changeImage = (e, direction) => {
    e.stopPropagation();
    sfx.playSwitch();

    setActiveIndex((/** @type {number} */ current) =>
      (current + direction + images.length) % images.length
    );
  };

  return (
    <div className={wrapClassName}>
      <img
        key={images[activeIndex]}
        src={images[activeIndex]}
        alt={`${item.title} - gambar ${activeIndex + 1}`}
        loading="lazy"
      />

      {images.length > 1 && (
        <div className="project-image-controls">
          <button
            type="button"
            className="project-image-arrow prev"
            aria-label="Gambar sebelumnya"
            onClick={(/** @type {any} */ e) => changeImage(e, -1)}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="project-image-arrow next"
            aria-label="Gambar selanjutnya"
            onClick={(/** @type {any} */ e) => changeImage(e, 1)}
          >
            <ChevronRight size={18} />
          </button>

          <div className="project-image-pagination">
            {images.map((/** @type {string} */ _, /** @type {number} */ index) => (
              <button
                key={index}
                type="button"
                aria-label={`Lihat gambar ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`project-image-dot ${
                  activeIndex === index ? 'active' : ''
                }`}
                onClick={(/** @type {any} */ e) => {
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

/**
 * @param {{
 *   activeTab: string,
 *   onTabChange: (tabId: string) => void,
 *   onOpenProject: (project: any) => void,
 *   onOpenLeadership?: (item: any) => void
 * }} props
 */
export default function PortfolioSection({
  activeTab,
  onTabChange,
  onOpenProject,
  onOpenLeadership,
}) {
  /** @type {[any, any]} */
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const modalImages = selectedCertificate ? getItemImages(selectedCertificate) : [];

  useEffect(() => {
    setModalImageIndex(0);
  }, [selectedCertificate]);

  useEffect(() => {
    /** @param {KeyboardEvent} e */
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  /** @param {any} item */
  const handleSelectLeadership = (item) => {
    sfx.playClick();
    if (typeof onOpenLeadership === 'function') {
      onOpenLeadership(item);
    } else {
      setSelectedCertificate(item);
    }
  };

  /** @param {number} direction */
  const changeModalImage = (direction) => {
    if (modalImages.length <= 1) return;
    sfx.playSwitch();
    setModalImageIndex(
      (/** @type {number} */ current) =>
        (current + direction + modalImages.length) % modalImages.length
    );
  };

  return (
    <section id="Portofolio" className="section-container">
      <div className="section-header-center gs-reveal">
        <h2 className="section-display-title">
          <span className="grad-vi">Portfolio</span>
        </h2>
        <p className="section-subtitle">
          Eksplorasi proyek aplikasi, sertifikat kompetensi, pengalaman organisasi &amp; volunteer, serta teknologi yang saya gunakan.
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
          {portfolioData.projects.map((/** @type {any} */ project) => (
            <article
              key={project.slug}
              className="dark-glass-card project-card"
              onClick={() => {
                sfx.playClick();
                onOpenProject(project);
              }}
            >
              <ImageCarousel item={project} />
              <div className="project-card-head">
                <h3 className="project-title">{project.title}</h3>
                <button
                  type="button"
                  className="project-icon-btn project-details-btn"
                  aria-label={`Lihat detail ${project.title}`}
                  onClick={(/** @type {any} */ e) => {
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
                {(project.tech || []).slice(0, 4).map((/** @type {string} */ tech) => (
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
          {portfolioData.certificates.map((/** @type {any} */ cert) => (
            <div
              key={cert.id}
              className="dark-glass-card cert-card"
              role="button"
              tabIndex={0}
              onClick={() => {
                sfx.playClick();
                setSelectedCertificate(cert);
              }}
              onKeyDown={(/** @type {any} */ e) => {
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
          {portfolioData.leadership.map((/** @type {any} */ item) => (
            <div
              key={item.id}
              className="dark-glass-card cert-card"
              role="button"
              tabIndex={0}
              onClick={() => handleSelectLeadership(item)}
              onKeyDown={(/** @type {any} */ e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelectLeadership(item);
                }
              }}
            >
              <ImageCarousel item={item} wrapClassName="cert-img-wrap" />
              <div className="cert-meta">
                <div className="cert-title">{item.title}</div>
                <div className="cert-issuer">
                  {item.organization} • {item.date}
                </div>
                {(item.shortDesc || item.description) && (
                  <p className="leadership-desc">
                    {item.shortDesc || item.description}
                  </p>
                )}
                {item.skills?.length > 0 && (
                  <div className="leadership-skills">
                    {item.skills.map((/** @type {string} */ skill) => (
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
          {portfolioData.techStack.map((/** @type {any} */ tech) => (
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
          <div
            className="dark-glass-card cert-modal-box"
            onClick={(/** @type {any} */ e) => e.stopPropagation()}
          >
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

            <div style={{ position: 'relative' }}>
              <img
                src={modalImages[modalImageIndex] || selectedCertificate.image}
                alt={`${selectedCertificate.title} - gambar ${modalImageIndex + 1}`}
                className="cert-modal-img"
              />

              {modalImages.length > 1 && (
                <div className="project-image-controls" style={{ opacity: 1, pointerEvents: 'auto' }}>
                  <button
                    type="button"
                    className="project-image-arrow prev"
                    aria-label="Gambar sebelumnya"
                    onClick={() => changeModalImage(-1)}
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    type="button"
                    className="project-image-arrow next"
                    aria-label="Gambar selanjutnya"
                    onClick={() => changeModalImage(1)}
                  >
                    <ChevronRight size={18} />
                  </button>

                  <div className="project-image-pagination">
                    {modalImages.map((/** @type {string} */ _, /** @type {number} */ index) => (
                      <button
                        key={index}
                        type="button"
                        aria-label={`Lihat gambar ${index + 1}`}
                        aria-current={modalImageIndex === index ? 'true' : undefined}
                        className={`project-image-dot ${
                          modalImageIndex === index ? 'active' : ''
                        }`}
                        onClick={() => {
                          setModalImageIndex(index);
                          sfx.playSwitch();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 14, textAlign: 'center' }}>
              <div className="cert-title">{selectedCertificate.title}</div>
              <div className="cert-issuer">
                {selectedCertificate.issuer || selectedCertificate.organization} • {selectedCertificate.date}
              </div>
              {(selectedCertificate.fullDesc || selectedCertificate.description || selectedCertificate.shortDesc) && (
                <p className="leadership-modal-desc">
                  {selectedCertificate.fullDesc || selectedCertificate.description || selectedCertificate.shortDesc}
                </p>
              )}
              {(selectedCertificate.pdfUrl || selectedCertificate.docUrl) && (
                <a
                  href={selectedCertificate.pdfUrl || selectedCertificate.docUrl}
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