// Generates crisp, self-contained SVG data-URI previews for placeholder projects and certificates
// Replace with real image paths (e.g., /images/project-1.webp) anytime in portfolioData.js

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function svgToDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export function createProjectThumbnail({ title, subtitle, accent = '#2c67ed', accent2 = '#38bdf8', badge = 'WEB APP' }) {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle);
  const safeBadge = escapeXml(badge);

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#050816"/>
          <stop offset="100%" stop-color="#0a122e"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="20%" r="65%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="${accent2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#bg)"/>
      <rect width="800" height="450" fill="url(#glow)"/>
      <g opacity="0.14" stroke="#94a3b8" stroke-width="1">
        <path d="M0 90H800M0 180H800M0 270H800M0 360H800"/>
        <path d="M160 0V450M320 0V450M480 0V450M640 0V450"/>
      </g>
      <rect x="64" y="48" width="672" height="354" rx="18" fill="#070c1e" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
      <rect x="64" y="48" width="672" height="42" rx="18" fill="rgba(255,255,255,0.03)"/>
      <circle cx="92" cy="69" r="5.5" fill="#ef4444" opacity="0.8"/>
      <circle cx="112" cy="69" r="5.5" fill="#f59e0b" opacity="0.8"/>
      <circle cx="132" cy="69" r="5.5" fill="#10b981" opacity="0.8"/>
      <rect x="168" y="59" width="240" height="20" rx="10" fill="rgba(255,255,255,0.06)"/>
      <rect x="96" y="120" width="118" height="26" rx="13" fill="rgba(44,103,237,0.22)" stroke="${accent2}" stroke-opacity="0.45"/>
      <text x="155" y="137" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-size="12" font-weight="700">${safeBadge}</text>
      <text x="96" y="192" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="800">${safeTitle}</text>
      <text x="96" y="226" fill="#94a3b8" font-family="sans-serif" font-size="17">${safeSubtitle}</text>
      <rect x="96" y="264" width="280" height="106" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)"/>
      <rect x="116" y="286" width="120" height="10" rx="5" fill="url(#line)"/>
      <rect x="116" y="310" width="220" height="8" rx="4" fill="rgba(148,163,184,0.35)"/>
      <rect x="116" y="330" width="180" height="8" rx="4" fill="rgba(148,163,184,0.22)"/>
      <rect x="396" y="264" width="308" height="106" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)"/>
      <path d="M420 346 L472 308 L524 326 L584 282 L640 310 L682 276" stroke="url(#line)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="584" cy="282" r="5" fill="${accent2}"/>
      <circle cx="682" cy="276" r="5" fill="#ffffff"/>
    </svg>
  `);
}

export function createCertificatePreview({ title, issuer, date, category = 'CERTIFICATE', accent = '#2c67ed' }) {
  const safeTitle = escapeXml(title);
  const safeIssuer = escapeXml(issuer);
  const safeDate = escapeXml(date);
  const safeCategory = escapeXml(category);

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" fill="none">
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="800" y2="550" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#060918"/>
          <stop offset="100%" stop-color="#0b1430"/>
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#cbg)"/>
      <rect x="28" y="28" width="744" height="494" rx="18" fill="#070b1c" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
      <rect x="44" y="44" width="712" height="462" rx="12" stroke="rgba(255,255,255,0.08)" stroke-dasharray="6 6"/>
      <circle cx="400" cy="112" r="32" fill="rgba(44,103,237,0.18)" stroke="${accent}" stroke-width="2"/>
      <path d="M388 112l8 8 16-18" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="400" y="176" text-anchor="middle" fill="#60a5fa" font-family="monospace" font-size="14" font-weight="700" letter-spacing="4">${safeCategory}</text>
      <text x="400" y="236" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="800">${safeTitle}</text>
      <text x="400" y="276" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="17">Diberikan kepada Bintang Pratama</text>
      <line x1="220" y1="322" x2="580" y2="322" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
      <text x="400" y="366" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="18" font-weight="600">${safeIssuer}</text>
      <text x="400" y="400" text-anchor="middle" fill="#60a5fa" font-family="monospace" font-size="14">${safeDate}</text>
      <rect x="330" y="438" width="140" height="28" rx="14" fill="rgba(44,103,237,0.18)" stroke="rgba(56,189,248,0.35)"/>
      <text x="400" y="457" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-size="12" font-weight="700">VERIFIED</text>
    </svg>
  `);
}
