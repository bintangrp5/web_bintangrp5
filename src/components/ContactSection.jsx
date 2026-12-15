import { useState } from 'react';
import { ArrowUpRight, Mail, MessageSquare, Send, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { SocialBrandIcon } from './SocialIcons';

const CONTACT_SOCIAL_ORDER = ['linkedin', 'github', 'instagram', 'gmail'];
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const orderedSocials = [...portfolioData.socials].sort(
    (/** @type {any} */ a, /** @type {any} */ b) =>
      CONTACT_SOCIAL_ORDER.indexOf(a.id) - CONTACT_SOCIAL_ORDER.indexOf(b.id)
  );

  /** @param {any} e */
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setContactStatus('Access Key Web3Forms belum terbaca. Cek file .env lalu restart server.');
      setTimeout(() => setContactStatus(''), 5000);
      return;
    }

    setIsSending(true);
    setContactStatus('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Pesan Portfolio dari ${contactForm.name}`,
          from_name: contactForm.name,
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        sfx.playSuccess();
        setContactStatus('Pesan berhasil dikirim! Terima kasih sudah menghubungi.');
        setContactForm({ name: '', email: '', message: '' });
      } else {
        throw new Error(result.message || 'Gagal mengirim pesan');
      }
    } catch {
      setContactStatus('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setIsSending(false);
      setTimeout(() => setContactStatus(''), 5000);
    }
  };

  return (
    <section id="Contact" className="section-container">
      <div className="section-header-center gs-reveal">
        <h2 className="section-display-title">Hubungi saya</h2>
      </div>

      <div className="contact-grid gs-reveal">
        {/* Left Card: Contact Form */}
        <div className="dark-glass-card contact-panel">
          <h3 className="panel-heading-blue">Hubungi</h3>
          <p className="panel-subcopy">
            Ada yang mau didiskusikan? Langsung kirim pesan aja ya...
          </p>

          <form onSubmit={handleContactSubmit}>
            <div className="field-group">
              <label className="field-label" htmlFor="contact-name">
                Nama
              </label>
              <div className="input-icon-wrap">
                <User size={16} className="input-left-icon" />
                <input
                  id="contact-name"
                  type="text"
                  required
                  disabled={isSending}
                  placeholder="Nama Anda"
                  className="dark-input"
                  value={contactForm.name}
                  onChange={(/** @type {any} */ e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="contact-email">
                Email
              </label>
              <div className="input-icon-wrap">
                <Mail size={16} className="input-left-icon" />
                <input
                  id="contact-email"
                  type="email"
                  required
                  disabled={isSending}
                  placeholder="Email Anda"
                  className="dark-input"
                  value={contactForm.email}
                  onChange={(/** @type {any} */ e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="contact-message">
                Pesan
              </label>
              <div className="input-icon-wrap">
                <MessageSquare size={16} className="textarea-left-icon" />
                <textarea
                  id="contact-message"
                  required
                  disabled={isSending}
                  placeholder="Pesan Anda"
                  className="dark-textarea"
                  value={contactForm.message}
                  onChange={(/** @type {any} */ e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                />
              </div>
            </div>

            <button
              type="submit"
              className="full-blue-btn"
              disabled={isSending}
            >
              <Send size={16} />
              <span>{isSending ? 'Mengirim...' : 'Kirim Pesan'}</span>
            </button>

            {contactStatus && <div className="toast-banner">{contactStatus}</div>}
          </form>
        </div>

        {/* Right Card: Find Me Social Links */}
        <div className="dark-glass-card contact-panel">
          <h3 className="panel-heading-blue">Find Me</h3>
          <p className="panel-subcopy">
            Terhubung langsung melalui sosial media dan GitHub saya di bawah ini.
          </p>

          <div className="social-stacked-list" style={{ marginTop: 8 }}>
            {orderedSocials.map((item) => {
              const isMail = item.url.startsWith('mailto:');
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                  className="social-stacked-card"
                  onClick={() => sfx.playClick()}
                >
                  <div className="social-stacked-left">
                    <SocialBrandIcon id={item.id} size={18} colored />
                    <div>
                      <div className="social-stacked-name">{item.name}</div>
                      <div className="social-stacked-handle">{item.handle}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} color="#94a3b8" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}