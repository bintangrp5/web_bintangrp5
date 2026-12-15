import { useEffect, useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import Lanyard3D from './Lanyard3D';
import { SocialBrandIcon } from './SocialIcons';

/**
 * @param {{ onNavigate: (section: string) => void }} props
 */
export default function HeroSection({ onNavigate }) {
  const roles = portfolioData.hero.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex] || '';
    /** @type {any} */
    let timeout;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 72);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((/** @type {number} */ prev) => (prev + 1) % roles.length);
      }, 90);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles]);

  return (
    <section id="Home" className="hero-section">
      {/* Full-width 3D Lanyard stage so card never clips at column borders */}
      <Lanyard3D />

      <div className="hero-inner">
        <div className="hero-grid">
          <div className="hero-text-col gs-reveal">
            <h1 className="hero-title">
              <span className="hero-h1-gradient">{portfolioData.hero.titleLine1}</span>
              <span className="hero-h1-solid">{portfolioData.hero.titleLine2}</span>
            </h1>

            <div className="hero-typing-row" aria-live="polite">
              <span>{typedText}</span>
              <span className="typing-cursor" aria-hidden="true">|</span>
            </div>

            <p className="hero-bio">{portfolioData.hero.bio}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="hero-btn-primary"
                onClick={() => {
                  sfx.playClick();
                  onNavigate('Portofolio');
                }}
              >
                <span>Lihat Projek</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="hero-btn-secondary"
                onClick={() => {
                  sfx.playClick();
                  onNavigate('Contact');
                }}
              >
                <span>Hubungi Saya</span>
                <Send size={16} />
              </button>
            </div>

            <div className="hero-find-me-row">
              <div className="find-me-label">FIND ME</div>
              <div className="social-square-row">
                {portfolioData.socials.map((/** @type {any} */ item) => {
                  const isMail = item.url.startsWith('mailto:');
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noreferrer'}
                      className="social-square-btn"
                      aria-label={item.name}
                      title={`${item.name} (${item.handle})`}
                      onClick={() => sfx.playClick()}
                    >
                      <SocialBrandIcon id={item.id} size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="hero-lanyard-spacer" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}