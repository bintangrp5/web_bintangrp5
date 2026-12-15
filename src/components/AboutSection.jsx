import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  FileText,
  GraduationCap,
  Music2,
  Users,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';

/**
 * @param {{ onNavigate: (section: string) => void, onSelectPortfolioTab: (tab: string) => void }} props
 */
export default function AboutSection({ onNavigate, onSelectPortfolioTab }) {
  const stats = [
    {
      label: 'PROJECTS',
      value: portfolioData.stats?.projects ?? portfolioData.projects.length,
      desc: 'Karya yang dibuat',
      icon: Code2,
      tab: 'projects',
    },
    {
      label: 'CERTIFICATES',
      value: portfolioData.certificates.length,
      desc: 'Skill yang divalidasi',
      icon: Award,
      tab: 'certificates',
    },
    {
      label: 'LEADERSHIP & COMMUNITY',
      value: portfolioData.leadership.length,
      desc: 'Organisasi & volunteer',
      icon: Users,
      tab: 'leadership',
    },
  ];

  return (
    <section id="About" className="section-container">
      <div className="section-header-center gs-reveal">
        <h2 className="section-display-title">About Me</h2>
      </div>

      {/* 3-Column Desktop / 2-Column Split-Screen About Intro */}
      <div className="about-grid gs-reveal">
        <div className="about-intro-col">
          <div className="about-hi">{portfolioData.about.greeting}</div>
          <h3 className="about-name">{portfolioData.about.name}</h3>

          <button
            type="button"
            className="hero-btn-primary"
            onClick={() => {
              sfx.playClick();
              onNavigate('Contact');
            }}
          >
            <FileText size={17} />
            <span>Hubungi Saya</span>
          </button>
        </div>

        <div className="about-portrait-col">
          <div className="about-portrait-wrap">
            <div className="about-portrait-glow" aria-hidden="true" />
            <div className="about-ring about-ring-1" aria-hidden="true" />
            <div className="about-ring about-ring-2" aria-hidden="true" />
            <div className="about-portrait-figure">
              {portfolioData.about.portraitUrl ? (
                <img
                  src={portfolioData.about.portraitUrl}
                  alt={portfolioData.about.name}
                  className="about-portrait-img"
                />
              ) : (
                <svg
                  viewBox="0 0 280 350"
                  width="280"
                  height="350"
                  fill="none"
                  aria-label="Developer silhouette"
                  className="about-portrait-img"
                >
                  <defs>
                    <linearGradient id="suitGrad" x1="140" y1="150" x2="140" y2="350" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#090d1c" />
                    </linearGradient>
                    <linearGradient id="skinGrad" x1="140" y1="45" x2="140" y2="145" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                  </defs>
                  {/* Head & Hair */}
                  <circle cx="140" cy="96" r="42" fill="url(#skinGrad)" fillOpacity="0.92" />
                  <path
                    d="M96 90c2-32 22-50 44-50s42 18 44 50c-11-15-26-22-44-22s-33 7-44 22z"
                    fill="#0f172a"
                  />
                  {/* Neck & Collar */}
                  <rect x="126" y="132" width="28" height="24" rx="8" fill="#cbd5e1" fillOpacity="0.78" />
                  {/* Blazer / Jacket Silhouette */}
                  <path
                    d="M42 350c6-78 44-184 98-184s92 106 98 184H42z"
                    fill="url(#suitGrad)"
                    stroke="rgba(96,165,250,0.35)"
                    strokeWidth="2"
                  />
                  {/* Inner Shirt & Lapels */}
                  <path d="M114 166l26 62 26-62" fill="#0f172a" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                  <path d="M122 166l18 44 18-44" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Chest Emblem */}
                  <circle cx="188" cy="245" r="14" fill="rgba(44,103,237,0.22)" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="188" y="249" textAnchor="middle" fill="#93c5fd" fontFamily="monospace" fontSize="9" fontWeight="700">
                    DEV
                  </text>
                </svg>
              )}
            </div>
          </div>
        </div>

        <div className="about-bio-col">
          <div className="about-bio-copy">
            {portfolioData.about.paragraphs.map(
              (/** @type {string} */ paragraph, /** @type {number} */ idx) => (
                <p key={idx}>{paragraph}</p>
              )
            )}
          </div>

          <button
            type="button"
            className="hero-btn-secondary"
            onClick={() => {
              sfx.playClick();
              onNavigate('Portofolio');
            }}
          >
            <Code2 size={17} />
            <span>Lihat Projek</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Education & Experience */}
      <div className="edu-exp-grid gs-reveal">
        <div>
          <h3 className="sub-block-title">Education</h3>
          {portfolioData.education.map(
            (/** @type {any} */ edu, /** @type {number} */ idx) => (
              <div key={idx} className="dark-glass-card edu-card">
                <div className="edu-logo-box">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div className="edu-title">{edu.school}</div>
                  <div className="edu-sub">{edu.program}</div>
                  <div className="edu-period">{edu.period}</div>
                </div>
              </div>
            )
          )}
        </div>

        <div>
          <h3 className="sub-block-title">Experience</h3>
          {portfolioData.experience.map(
            (/** @type {any} */ exp, /** @type {number} */ idx) => (
              <div key={idx} className="dark-glass-card edu-card">
                <div className="edu-logo-box">
                  <Briefcase size={24} />
                </div>
                <div>
                  <div className="edu-title">{exp.company}</div>
                  <div className="edu-sub">{exp.role}</div>
                  <div className="edu-period">{exp.period}</div>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Portfolio Statistics */}
      <div
        className="stats-grid gs-reveal"
        style={!portfolioData.spotify?.enabled ? { marginBottom: 0 } : undefined}
      >
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={stat.label}
              className="dark-glass-card stat-card"
              role="button"
              tabIndex={0}
              onClick={() => {
                sfx.playSwitch();
                onSelectPortfolioTab(stat.tab);
                onNavigate('Portofolio');
              }}
              onKeyDown={(/** @type {any} */ e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPortfolioTab(stat.tab);
                  onNavigate('Portofolio');
                }
              }}
            >
              <div className="stat-top">
                <div className="stat-icon-box">
                  <IconComponent size={22} />
                </div>
                <div className="stat-number">{stat.value}</div>
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-desc-row">
                <span>{stat.desc}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Spotify Music Card */}
      {portfolioData.spotify?.enabled && (
        <div className="dark-glass-card spotify-card gs-reveal">
          <div>
            <h3 className="spotify-heading">
              <span className="muted">{portfolioData.spotify.headingMuted}</span>
              <span className="blue">{portfolioData.spotify.headingBlue}</span>
            </h3>
            <p className="spotify-desc">{portfolioData.spotify.description}</p>
            <a
              href={portfolioData.spotify.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="spotify-pill-link"
              onClick={() => sfx.playClick()}
            >
              <Music2 size={16} />
              <span>{portfolioData.spotify.ctaLabel}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="spotify-iframe-wrap">
            <iframe
              title="Spotify Coding Playlist"
              src={portfolioData.spotify.embedUrl}
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
}