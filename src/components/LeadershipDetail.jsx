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
 * @param {{ item: LeadershipItem | null | undefined, onBack: () => void }} props
 */
export default function LeadershipDetail({ item, onBack }) {
  if (!item) return null;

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
          <div className="dark-glass-card detail-preview-frame">
            <img src={item.image} alt={item.title} />
          </div>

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