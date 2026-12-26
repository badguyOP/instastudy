// ============================================================
// Annotated SVG Diagrams — Track 10: Marketing (9 custom diagrams)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 8, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#be123c') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="mkt-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 12.6, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#be123c') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#mkt-arr-${color.slice(1)})"/>`;

const cmp = (title, lH, lL, rH, rL, foot, lC = '#64748b', rC = '#be123c') =>
  wrap(title, `
    ${box(28, 56, 240, 178, '#fff', lC, 10, 1.7)}
    ${txt(148, 82, lH, 10, lC, 700, 'middle', FONT_MONO)}
    ${lL.map((l, i) => txt(148, 114 + i * 28, l, 9.6, '#334155', 500)).join('')}
    ${box(292, 56, 240, 178, '#fff', rC, 10, 1.7)}
    ${txt(412, 82, rH, 10, rC, 700, 'middle', FONT_MONO)}
    ${rL.map((l, i) => txt(412, 114 + i * 28, l, 9.6, '#1b1a17', 600)).join('')}
    ${txt(280, 268, foot, 9.8, '#5f5b52', 600)}
  `, rC);

const flow = (title, steps, foot, accent = '#be123c') => {
  const n = steps.length, gap = 14, bw = Math.floor((508 - gap * (n - 1)) / n);
  const pal = ['#ecfdf5', '#fffbeb', '#fff1f2', '#eef2ff'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = 26 + i * (bw + gap);
      return `${box(x, 86, bw, 98, pal[i % pal.length], accent, 9)}
              ${txt(x + bw / 2, 126, a, 10.2, accent, 700)}
              ${txt(x + bw / 2, 148, b, 9.1, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 135, x + bw + gap - 2, 135, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 50, '#fff', '#e5dfd3', 9)}
    ${txt(280, 243, foot, 9.9, '#334155', 600)}
  `, accent);
};

export const MARKETING_DIAGRAMS = {
  'mkt-01': () => flow('Duolingo’s Daily Retention Habit Loop', [
    ['1. Tiny Start', '2-min quick win'],
    ['2. Streak ↑', 'Loss aversion hits'],
    ['3. Witty Ping', 'Timed nudge'],
    ['4. Freeze', 'Forgives 1 miss!']
  ], 'Lower Day-1 friction to zero, then make breaking the chain emotionally expensive.', '#059669'),

  'mkt-02': () => wrap('MrBeast’s Click → Retention Equation', `
    ${box(34, 72, 148, 120, '#fff1f2', '#be123c', 10, 1.8)}
    ${txt(108, 104, 'THUMBNAIL', 10.2, '#9f1239', 700, 'middle', FONT_MONO)}
    ${txt(108, 132, '1 clear visual story', 9.4, '#334155', 500)}
    ${txt(108, 154, 'Big face · 0–3 words', 9.2, '#334155', 500)}
    ${txt(196, 138, '+', 20, '#be123c', 700)}
    ${box(210, 72, 148, 120, '#fffbeb', '#d97706', 10, 1.8)}
    ${txt(284, 104, 'TITLE', 10.2, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(284, 132, 'Curiosity gap hook', 9.4, '#334155', 500)}
    ${txt(284, 154, 'No duplicate text!', 9.2, '#334155', 500)}
    ${arrow(364, 132, 386, 132, '#059669')}
    ${box(390, 72, 136, 120, '#ecfdf5', '#059669', 10, 1.8)}
    ${txt(458, 104, 'FIRST 5 SEC', 10, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(458, 132, 'Confirm promise', 9.4, '#064e3b', 600)}
    ${txt(458, 154, 'Raise the stakes ↑', 9.2, '#064e3b', 600)}
    ${txt(280, 240, 'Thumbnail gets the eye → Title gets the click → Intro keeps the viewer.', 10, '#334155', 600)}
    ${txt(280, 272, 'Pass the 0.2s billboard test at tiny mobile-screen size.', 9.6, '#5f5b52', 500)}
  `, '#059669'),

  'mkt-03': () => flow('Spotify Wrapped: Zero-CAC Viral Loop', [
    ['Private Data', '1 year of listens'],
    ['Identity Badge', '“Top 0.5% fan!”'],
    ['9:16 Card', '1-tap IG Story'],
    ['FOMO Wave', 'Friends download']
  ], 'People don’t share your app — they share a cooler version of themselves.', '#059669'),

  'mkt-04': () => cmp('Old Apple Ads: Spec Sheet vs. Human Identity',
    'AVERAGE TECH AD',
    ['“5 GB 1.8-inch hard drive”', '“400 Mbps FireWire port”', 'Fights on price & specs', 'Forgotten in 5 seconds'],
    'CLASSIC APPLE',
    ['“1,000 songs in your pocket”', '“Think Different” rebels', 'Clean silhouette contrast', 'Becomes a status badge'],
    'Specs talk to spreadsheets; emotional benefits and identity move people.', '#64748b', '#4338ca'),

  'mkt-05': () => wrap('Nike’s Storytelling Arc (Customer = Hero)', `
    ${box(38, 86, 138, 104, '#f1f5f9', '#475569', 9)}
    ${txt(107, 124, 'THE STRUGGLE', 9.8, '#334155', 700, 'middle', FONT_MONO)}
    ${txt(107, 148, 'Rain · doubt · 5 AM', 9.2, '#475569', 500)}
    ${arrow(180, 138, 206, 138, '#1b1a17')}
    ${box(210, 86, 140, 104, '#fffbeb', '#d97706', 9, 1.8)}
    ${txt(280, 124, 'NIKE (MENTOR)', 9.8, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(280, 148, '“Just Do It.”', 10.6, '#b45309', 700)}
    ${arrow(354, 138, 380, 138, '#059669')}
    ${box(384, 86, 138, 104, '#ecfdf5', '#059669', 9, 1.8)}
    ${txt(453, 124, 'YOU (HERO)', 9.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(453, 148, 'Break the limit ↑', 9.4, '#064e3b', 600)}
    ${txt(280, 240, 'Never make the product the hero — let it arm the customer’s victory.', 10, '#334155', 600)}
    ${txt(280, 272, 'Nike doesn’t sell rubber; it sells permission to start.', 9.6, '#5f5b52', 500)}
  `, '#059669'),

  'mkt-06': () => cmp('Liquid Death: Commodity Water → Cult Brand',
    'EVERY WATER BOTTLE',
    ['Blue mountain + clear plastic', '“Pure & refreshing” cliché', 'Awkward at concerts/bars', 'Zero organic shares'],
    'LIQUID DEATH',
    ['Matte tallboy skull can', '“Murder Your Thirst” humor', 'Looks cooler than beer!', 'Free viral PR & tattoos'],
    'In a boring aisle, extreme personality & pattern-interrupt beats “2% better.”', '#0284c7', '#1b1a17'),

  'mkt-07': () => cmp('Rented Ads vs. Red Bull’s Media Empire',
    'RENTING ATTENTION',
    ['Pay every month for clicks', 'Skip button fights you', 'Pause budget = $0 traffic', 'Zero lasting asset'],
    'OWNING MEDIA (RED BULL)',
    ['F1, space jumps, extreme sports', 'Fans watch voluntarily', 'Compounding free eyeballs', 'Can sells itself silently'],
    'Stop interrupting what people love — become the show they choose to watch.', '#64748b', '#dc2626'),

  'mkt-08': () => wrap('Hormozi’s Value Equation (Grand Slam Offer)', `
    ${box(56, 62, 208, 72, '#ecfdf5', '#059669', 9, 1.8)}
    ${txt(160, 92, 'DREAM OUTCOME ↑', 10.2, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(160, 114, 'Bigger promised result', 9.2, '#047857', 500)}
    ${txt(280, 104, '×', 20, '#1b1a17', 700)}
    ${box(296, 62, 208, 72, '#ecfdf5', '#059669', 9, 1.8)}
    ${txt(400, 92, 'LIKELIHOOD ↑', 10.2, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(400, 114, 'Proof + guarantees', 9.2, '#047857', 500)}
    <line x1="56" y1="154" x2="504" y2="154" stroke="#1b1a17" stroke-width="2.5"/>
    ${box(56, 174, 208, 72, '#fef2f2', '#dc2626', 9, 1.8)}
    ${txt(160, 204, 'TIME DELAY ↓', 10.2, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(160, 226, 'Fastest first win!', 9.2, '#991b1b', 500)}
    ${txt(280, 216, '×', 20, '#1b1a17', 700)}
    ${box(296, 174, 208, 72, '#fef2f2', '#dc2626', 9, 1.8)}
    ${txt(400, 204, 'EFFORT & PAIN ↓', 10.2, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(400, 226, 'Done-for-you ease!', 9.2, '#991b1b', 500)}
    ${txt(280, 278, 'Drive bottom two toward ZERO to charge premium without discounting.', 9.8, '#5f5b52', 600)}
  `, '#059669'),

  'mkt-09': () => flow('Direct Response Copy Stack (Ogilvy & Halbert)', [
    ['1. Crowd', 'Starving buyers'],
    ['2. Headline', '80¢ of your $'],
    ['3. Specifics', 'Facts > fluff'],
    ['4. Clear CTA', '1 frictionless ask']
  ], 'Specific proof beats clever hype — measure copy strictly by action taken.', '#b45309')
};
