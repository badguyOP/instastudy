// ============================================================
// Combined Cover Patterns & Annotated SVG Diagram Registry
// ============================================================
import { BACKEND_DIAGRAMS } from './diagrams-backend.js';
import { P2P_DIAGRAMS } from './diagrams-p2p.js';
import { PROMPT_DIAGRAMS } from './diagrams-prompt.js';
import { FMVA_DIAGRAMS } from './diagrams-fmva.js';
import { SIZING_DIAGRAMS } from './diagrams-sizing.js';
import { LIFE_DIAGRAMS } from './diagrams-life.js';
import { INNER_DIAGRAMS } from './diagrams-inner.js';
import { SQL_DIAGRAMS } from './diagrams-sql.js';
import { MONEY_DIAGRAMS } from './diagrams-money.js';
import { MARKETING_DIAGRAMS } from './diagrams-marketing.js';

export function renderCoverPattern(pattern, accentGlow = '#c084fc') {
  switch (pattern) {
    case 'orbits':
      return `
        <svg class="cover-pattern" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="orb-glow" cx="72%" cy="28%" r="42%">
              <stop offset="0%" stop-color="${accentGlow}" stop-opacity="0.72" />
              <stop offset="45%" stop-color="${accentGlow}" stop-opacity="0.16" />
              <stop offset="100%" stop-color="${accentGlow}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#orb-glow)" />
          <g transform="translate(285,140) rotate(-18)" fill="none" stroke="rgba(255,255,255,0.2)">
            <ellipse cx="0" cy="0" rx="64" ry="30" />
            <ellipse cx="0" cy="0" rx="108" ry="50" />
            <ellipse cx="0" cy="0" rx="154" ry="72" stroke-opacity="0.13" />
            <ellipse cx="0" cy="0" rx="205" ry="96" stroke-opacity="0.09" />
            <circle cx="-104" cy="-14" r="3.5" fill="rgba(255,255,255,0.9)" stroke="none" />
            <circle cx="48" cy="44" r="3" fill="rgba(255,255,255,0.7)" stroke="none" />
            <circle cx="-62" cy="66" r="4" fill="rgba(255,255,255,0.55)" stroke="none" />
          </g>
        </svg>`;

    case 'contours':
      return `
        <svg class="cover-pattern" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="cnt-glow" cx="65%" cy="26%" r="50%">
              <stop offset="0%" stop-color="${accentGlow}" stop-opacity="0.45" />
              <stop offset="100%" stop-color="${accentGlow}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#cnt-glow)" />
          <g fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.2">
            <path d="M-20,160 C80,90 190,210 310,130 C360,96 390,115 430,100" />
            <path d="M-20,192 C90,122 200,240 318,162 C368,128 394,145 430,132" />
            <path d="M-20,226 C100,158 212,268 326,196 C374,164 398,178 430,168" stroke-opacity="0.12" />
            <ellipse cx="290" cy="128" rx="34" ry="20" transform="rotate(-14 290 128)" />
            <ellipse cx="290" cy="128" rx="68" ry="40" transform="rotate(-14 290 128)" stroke-opacity="0.14" />
            <ellipse cx="290" cy="128" rx="108" ry="62" transform="rotate(-14 290 128)" stroke-opacity="0.09" />
            <circle cx="290" cy="128" r="4" fill="#fde68a" stroke="none" opacity="0.85" />
          </g>
        </svg>`;

    case 'waves':
      return `
        <svg class="cover-pattern" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="wav-glow" cx="32%" cy="22%" r="50%">
              <stop offset="0%" stop-color="${accentGlow}" stop-opacity="0.48" />
              <stop offset="100%" stop-color="${accentGlow}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#wav-glow)" />
          <g fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.3">
            <path d="M-20,120 Q90,70 200,120 T420,120" />
            <path d="M-20,148 Q90,98 200,148 T420,148" />
            <path d="M-20,176 Q90,126 200,176 T420,176" stroke-opacity="0.13" />
            <path d="M-20,204 Q90,154 200,204 T420,204" stroke-opacity="0.1" />
            <path d="M-20,232 Q90,182 200,232 T420,232" stroke-opacity="0.07" />
          </g>
          <circle cx="132" cy="112" r="5" fill="#99f6e4" opacity="0.7" />
          <circle cx="275" cy="164" r="3.5" fill="rgba(255,255,255,0.55)" />
        </svg>`;

    case 'grid':
      return `
        <svg class="cover-pattern" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="grd-glow" cx="72%" cy="24%" r="48%">
              <stop offset="0%" stop-color="${accentGlow}" stop-opacity="0.42" />
              <stop offset="100%" stop-color="${accentGlow}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#grd-glow)" />
          <g stroke="rgba(255,255,255,0.11)" stroke-width="1" fill="none">
            ${[60,110,160,210,260].map((y) => `<line x1="0" y1="${y}" x2="400" y2="${y}"/>`).join('')}
            ${[50,110,170,230,290,350].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="310"/>`).join('')}
          </g>
          <rect x="230" y="110" width="60" height="50" fill="rgba(255,255,255,0.09)" />
          <rect x="290" y="60" width="60" height="50" fill="rgba(255,255,255,0.06)" />
        </svg>`;

    case 'dots':
    default: {
      let dots = '';
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 9; c++) {
          const x = 150 + c * 30;
          const y = 60 + r * 28;
          const dist = Math.hypot(x - 290, y - 125);
          const rad = Math.max(1.2, 4.4 - dist / 46);
          const op = Math.max(0.08, 0.55 - dist / 260);
          dots += `<circle cx="${x}" cy="${y}" r="${rad.toFixed(1)}" fill="rgba(255,255,255,${op.toFixed(2)})" />`;
        }
      }
      return `
        <svg class="cover-pattern" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="dot-glow" cx="72%" cy="25%" r="45%">
              <stop offset="0%" stop-color="${accentGlow}" stop-opacity="0.48" />
              <stop offset="100%" stop-color="${accentGlow}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#dot-glow)" />
          ${dots}
        </svg>`;
    }
  }
}

export const DIAGRAM_BUILDERS = {
  ...BACKEND_DIAGRAMS,
  ...P2P_DIAGRAMS,
  ...PROMPT_DIAGRAMS,
  ...FMVA_DIAGRAMS,
  ...SIZING_DIAGRAMS,
  ...LIFE_DIAGRAMS,
  ...INNER_DIAGRAMS,
  ...SQL_DIAGRAMS,
  ...MONEY_DIAGRAMS,
  ...MARKETING_DIAGRAMS
};
