import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Award,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { sfx } from '../utils/sfx';

/**
 * @typedef {Object} LeadershipItem
 * @property {string=} id
 * @property {string=} slug
 * @property {string} title
 * @property {string} organization
 * @property {string=} roleType
 * @property {string=} date
 * @property {string=} description
 * @property {string=} shortDesc
 * @property {string=} fullDesc
 * @property {string[]=} skills
 * @property {string[]=} highlights
 * @property {string[]=} features
 * @property {string=} image
 * @property {string[]=} images
 * @property {string=} docUrl
 */

/**
 * @param {LeadershipItem | null | undefined} item
 * @returns {string[]}
 */
function getGalleryImages(item) {
  if (Array.isArray(item?.images) && item.images.length > 0) {
    return item.images;
  }
  return item?.image ? [item.image] : [];
}

/**
 * @param {{ item: LeadershipItem | null | undefined, onBack: () => void }} props
 */
export default function LeadershipDetail({ item, onBack }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [item]);

  if (!item) return null;

  const images = getGalleryImages(item);
  const currentImage = images[activeIndex] || item.image || '';
  const points = item.highlights || item.features || [];
  const tags = item.skills || [];
  const descriptionText =
    item.fullDesc || item.description || item.shortDesc || '';

  return (
    <main className="project-detail-page">
      <div className="detail-top-bar">
        <button
          type="button"
          className="back-pill-btn"
          onClick={() => {
            sfx.playClick();
            onBack();
          }}
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <span>Leadership &amp; Community</span>
          <ChevronRight size={15} />
          <strong>{item.title}</strong>
        </nav>
      </div>

      <div className="detail-grid">
        <div>
          <h1 className="detail-title">{item.title}</h1>
          <p className="detail-desc">{descriptionText}</p>

          {(item.organization || item.roleType || item.date) && (
            <p className="detail-desc" style={{ marginTop: -12, opacity: 0.85 }}>
              {[item.organization, item.roleType, item.date]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}

          {item.docUrl && (
            <div className="hero-actions" style={{ marginBottom: 32 }}>
              <a
                href={item.docUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-secondary"
                onClick={() => sfx.playClick()}
              >
                <ExternalLink size={17} />
                <span>Lihat Dokumen / Sertifikat</span>
              </a>
            </div>
          )}

          {tags.length > 0 && (
            <>
              <h2 className="sub-block-title">
                <Award size={20} color="#60a5fa" />
                <span>Focus &amp; Competencies</span>
              </h2>

              <div className="detail-tech-pills">
                {tags.map((/** @type {string} */ tag) => (
                  <span key={tag} className="detail-tech-pill">
                    <Layers size={14} color="#38bdf8" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div>
          {currentImage && (
            <div className="dark-glass-card detail-preview-frame">
              <img
                key={currentImage}
                src={currentImage}
                alt={`${item.title} - foto ${activeIndex + 1}`}
              />
            </div>
          )}

          {images.length > 1 && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 10,
                marginTop: 12,
                marginBottom: 20,
              }}
            >
              {images.map((/** @type {string} */ imgSrc, /** @type {number} */ idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={`${idx}-${imgSrc}`}
                    type="button"
                    aria-label={`Pilih foto ${idx + 1} dari ${item.title}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      sfx.playSwitch();
                      setActiveIndex(idx);
                    }}
                    style={{
                      width: 72,
                      height: 52,
                      padding: 0,
                      borderRadius: 10,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: isSelected
                        ? '2px solid #38bdf8'
                        : '1px solid rgba(255, 255, 255, 0.16)',
                      opacity: isSelected ? 1 : 0.72,
                      background: 'rgba(15, 23, 42, 0.65)',
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={`${item.title} thumbnail ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </button>
                );
              })}
            </div>
          )}

          {points.length > 0 && (
            <div className="dark-glass-card detail-features-box">
              <h3 className="sub-block-title" style={{ marginBottom: 8 }}>
                <span>Key Contributions</span>
              </h3>
              <ul className="detail-features-list">
                {points.map((/** @type {string} */ point, /** @type {number} */ idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}