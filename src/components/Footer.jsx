import { ArrowUp, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { SocialBrandIcon } from './SocialIcons';

/**
 * @param {{ onNavigate: (section: string) => void }} props
 */
export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    sfx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          <div>
            <div className="footer-brand">
              <Terminal size={19} color="#ffffff" />
              <span>{portfolioData.brand.terminalName}</span>
            </div>
            <p className="footer-tagline">
              Merancang web interaktif yang bersih, responsif, dan terasa hidup.
            </p>
          </div>

          <div>
            <h4 className="footer-col-title">NAVIGASI</h4>
            <div className="footer-nav-list">
              {[
                { id: 'Home', label: 'Beranda' },
                { id: 'About', label: 'Tentang Saya' },
                { id: 'Portofolio', label: 'Portofolio' },
                { id: 'Contact', label: 'Kontak' },
              ].map((nav) => (
                <a
                  key={nav.id}
                  href={`/#${nav.id}`}
                  className="footer-nav-link"
                  onClick={(/** @type {any} */ e) => {
                    e.preventDefault();
                    sfx.playClick();
                    onNavigate(nav.id);
                  }}
                >
                  {nav.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">TERHUBUNG</h4>
            <div className="social-square-row">
              {portfolioData.socials.map((/** @type {any} */ item) => {
                const isMail = item.url.startsWith('mailto:');
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noreferrer'}
                    className="social-square-btn footer-social-btn"
                    aria-label={item.name}
                    onClick={() => sfx.playClick()}
                  >
                    <SocialBrandIcon id={item.id} size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>{portfolioData.brand.copyright}</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
          >
            <span>Kembali ke Atas</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}