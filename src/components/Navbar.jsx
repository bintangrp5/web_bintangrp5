import { useState } from 'react';
import { Menu, Send, Volume2, VolumeX, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';

const NAV_ITEMS = [
  { id: 'Home', label: 'Home' },
  { id: 'About', label: 'About' },
  { id: 'Portofolio', label: 'Portfolio' },
  { id: 'Contact', label: 'Contact' },
];

/**
 * @param {{ activeSection: string, onNavigate: (section: string) => void }} props
 */
export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const toggleSound = () => {
    const next = !soundOn;
    sfx.setEnabled(next);
    setSoundOn(next);
    if (next) sfx.playSwitch();
  };

  /** @param {string} sectionId */
  const handleLinkClick = (sectionId) => {
    sfx.playClick();
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="navbar-fixed-wrap">
      <nav className="navbar-pill glass-surface" aria-label="Main navigation">
        {/* Desktop Pill */}
        <div className="navbar-desktop-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-item${activeSection === item.id ? ' is-active' : ''}`}
              style={{ border: 'none', background: activeSection === item.id ? undefined : 'transparent' }}
              onClick={() => handleLinkClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-divider" aria-hidden="true" />

        <button
          type="button"
          className={`sfx-toggle-btn navbar-desktop-sfx${soundOn ? '' : ' is-muted'}`}
          onClick={toggleSound}
          aria-label={soundOn ? 'Matikan suara' : 'Nyalakan suara'}
          title={soundOn ? 'Matikan suara' : 'Nyalakan suara'}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Mobile Pill */}
        <div className="navbar-mobile-bar">
          <button
            type="button"
            className={`sfx-toggle-btn${soundOn ? '' : ' is-muted'}`}
            onClick={toggleSound}
            aria-label={soundOn ? 'Matikan suara' : 'Nyalakan suara'}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <a
            href="#Home"
            className="navbar-mobile-brand"
            onClick={(/** @type {any} */ e) => {
              e.preventDefault();
              handleLinkClick('Home');
            }}
          >
            {portfolioData.brand.shortName.replace('.', '')}
            <span>.</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => {
              sfx.playClick();
              setMobileOpen((/** @type {boolean} */ prev) => !prev);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mobile-dropdown glass-surface">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                style={{ border: isActive ? undefined : 'none', background: isActive ? undefined : 'transparent' }}
                onClick={() => handleLinkClick(item.id)}
              >
                <span>{item.label}</span>
                {isActive && <span className="mobile-active-dot" />}
              </button>
            );
          })}
          <button
            type="button"
            className="full-blue-btn"
            style={{ marginTop: 6 }}
            onClick={() => handleLinkClick('Contact')}
          >
            <span>Hubungi Saya</span>
            <Send size={15} />
          </button>
        </div>
      )}
    </header>
  );
}