import {
  ArrowLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  BookOpen,
  Smartphone,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { sfx } from '../utils/sfx';

/**
 * @param {{ project: any, onBack: () => void }} props
 */
export default function ProjectDetail({ project, onBack }) {
  if (!project) return null;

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
          <span>Projects</span>
          <ChevronRight size={15} />
          <strong>{project.title}</strong>
        </nav>
      </div>

      <div className="detail-grid">
        <div>
          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-desc">{project.fullDesc}</p>

          <div className="hero-actions" style={{ marginBottom: 32 }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-primary"
                onClick={() => sfx.playClick()}
              >
                <ExternalLink size={17} />
                <span>Live Demo</span>
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-primary"
                onClick={() => sfx.playClick()}
              >
                <Smartphone size={17} />
                <span>Google Play</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-secondary"
                onClick={() => sfx.playClick()}
              >
                <GitHubIcon size={17} />
                <span>Source Code</span>
              </a>
            )}
            {project.journalUrl && (
              <a
                href={project.journalUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn-secondary"
                onClick={() => sfx.playClick()}
              >
                <BookOpen size={17} />
                <span>Lihat Jurnal</span>
              </a>
            )}
          </div>

          {!project.journalUrl && project.tech?.length > 0 && (
            <>
              <h2 className="sub-block-title">
                <Code2 size={20} color="#60a5fa" />
                <span>Technologies Used</span>
              </h2>

              <div className="detail-tech-pills">
                {project.tech.map((/** @type {string} */ tech) => (
                  <span key={tech} className="detail-tech-pill">
                    <Layers size={14} color="#38bdf8" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div>
          <div className="dark-glass-card detail-preview-frame">
            <img src={project.image} alt={project.title} />
          </div>

          {project.features && project.features.length > 0 && (
            <div className="dark-glass-card detail-features-box">
              <h3 className="sub-block-title" style={{ marginBottom: 8 }}>
                <span>Key Features</span>
              </h3>
              <ul className="detail-features-list">
                {project.features.map((/** @type {string} */ feat, /** @type {number} */ idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}