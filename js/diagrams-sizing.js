// ============================================================
// Annotated SVG Diagrams — Track 5: Sizing Lab (42 lessons)
// Clean reusable visual archetypes tailored to every lesson
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 8, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#4338ca') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="sz-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 13, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#4338ca', dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#sz-arr-${color.slice(1)})"/>`;

// Reusable flow template
const flow = (title, steps, foot, accent = '#4338ca') => {
  const n = steps.length;
  const gap = 14;
  const totalW = 508;
  const bw = Math.floor((totalW - gap * (n - 1)) / n);
  const startX = 26;
  const palette = ['#eef2ff', '#f0f9ff', '#ecfdf5', '#fffbeb', '#f5f3ff', '#fff1f2'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = startX + i * (bw + gap);
      return `${box(x, 90, bw, 96, palette[i % palette.length], accent, 9)}
              ${txt(x + bw / 2, 128, a, bw < 85 ? 9.2 : 10.5, accent, 700)}
              ${txt(x + bw / 2, 148, b, bw < 85 ? 8.1 : 9.2, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 138, x + bw + gap - 2, 138, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 52, '#fff', '#e5dfd3', 9)}
    ${txt(280, 244, foot, 10.1, '#334155', 600, 'middle', FONT_MONO)}
  `, accent);
};

// Reusable two-column comparison template
const compare = (title, lHead, lLines, rHead, rLines, foot, lCol = '#dc2626', rCol = '#059669') =>
  wrap(title, `
    ${box(28, 58, 240, 178, '#fff', lCol, 10, 1.7)}
    ${txt(148, 84, lHead, 10.2, lCol, 700, 'middle', FONT_MONO)}
    ${lLines.map((l, i) => txt(148, 118 + i * 28, l, 9.8, '#334155', 500)).join('')}
    ${box(292, 58, 240, 178, '#fff', rCol, 10, 1.7)}
    ${txt(412, 84, rHead, 10.2, rCol, 700, 'middle', FONT_MONO)}
    ${rLines.map((l, i) => txt(412, 118 + i * 28, l, 9.8, '#064e3b', 600)).join('')}
    ${txt(280, 268, foot, 10.1, '#5f5b52', 600)}
  `, rCol);

// Reusable horizontal bar chart / tornado template
const bars = (title, rows, foot, accent = '#0f766e') =>
  wrap(title, `
    ${rows.map(([lbl, w, val, col], i) => {
      const y = 58 + i * 38;
      return `${txt(172, y + 18, lbl, 9.8, '#1b1a17', 600, 'end')}
              <rect x="184" y="${y + 3}" width="${w}" height="22" rx="5" fill="${col}"/>
              ${txt(192 + w, y + 18, val, 9.6, col, 700, 'start', FONT_MONO)}`;
    }).join('')}
    ${txt(280, 274, foot, 10, '#5f5b52', 500)}
  `, accent);

// Reusable formula card / metric stack
const stack = (title, items, foot, accent = '#4338ca') =>
  wrap(title, `
    ${items.map(([k, v, col, bg], i) => {
      const y = 50 + i * Math.floor(196 / items.length);
      const h = Math.min(44, Math.floor(172 / items.length));
      return `${box(34, y, 492, h, bg, col, 8)}
              ${txt(54, y + h / 2 + 4, k, 10.4, col, 700, 'start', FONT_MONO)}
              ${txt(508, y + h / 2 + 4, v, 9.8, '#334155', 600, 'end')}`;
    }).join('')}
    ${txt(280, 276, foot, 10, '#5f5b52', 600)}
  `, accent);

export const SIZING_DIAGRAMS = {
  // ===== LEVEL 1: FOUNDATIONS (4) =====
  'sz-fermi': () => flow('6-Step Fermi Method Pipeline',
    [['1. Clarify', 'Scope & unit'], ['2. Anchor', 'Known fact'], ['3. Split', 'MECE pieces'], ['4. Compute', 'Round fast'], ['5. Check', 'Sanity!']],
    'No chain? Bound it → √(low × high)   ·   Errors partly cancel!', '#4338ca'),

  'sz-anchors': () => stack('Essential India & US Anchor Numbers', [
    ['1 lakh = 10⁵', '1 crore = 10⁷ = 10 million', '#4338ca', '#eef2ff'],
    ['India population', '≈ 146 crore (1.46B)', '#0f766e', '#ccfbf1'],
    ['US population', '≈ 341 million (34 crore)', '#0284c7', '#f0f9ff'],
    ['World population', '≈ 8.2 billion (820 crore)', '#b45309', '#fffbeb']
  ], 'Split every number into small digit × power of 10 before multiplying.', '#4338ca'),

  'sz-mece': () => compare('MECE Check: Mutually Exclusive, Collectively Exhaustive',
    'NOT MECE (Broken ×)', ['Students + Families', '+ Delivery users', '(Overlaps! 1 person = all 3)', 'Shares ≠ 100%'],
    'MECE (Clean ✓)', ['Dine-in (45%)', 'Takeaway (25%)', 'Delivery (30%)', 'Sum = EXACTLY 100%!'],
    'One axis per split level: who, what, where, when, how, or how often.', '#dc2626', '#059669'),

  'sz-tree': () => wrap('Driver Sizing Tree (Multiply Down · Add Across)', `
    ${box(198, 48, 164, 40, '#1e1b4b', '#4338ca', 8)} ${txt(280, 72, 'Pune Eating Out / yr', 10.5, '#fff', 700)}
    ${arrow(240, 88, 150, 128, '#4338ca')} ${arrow(320, 88, 410, 128, '#4338ca')}
    ${box(64, 130, 172, 42, '#eef2ff', '#4338ca', 8)} ${txt(150, 155, 'Households = 70L ÷ 4', 10, '#312e81', 700, 'middle', FONT_MONO)}
    ${box(324, 130, 172, 42, '#ecfdf5', '#059669', 8)} ${txt(410, 155, 'Annual Spend / HH', 10, '#065f46', 700, 'middle', FONT_MONO)}
    ${arrow(150, 172, 150, 206, '#4338ca')} ${arrow(410, 172, 410, 206, '#059669')}
    ${box(64, 208, 172, 36, '#fff', '#c7d2fe', 7)} ${txt(150, 230, '17.5 lakh HH', 10, '#4338ca', 700, 'middle', FONT_MONO)}
    ${box(324, 208, 172, 36, '#fff', '#a7f3d0', 7)} ${txt(410, 230, '₹3,000 × 12 = ₹36k', 10, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(280, 276, '17.5L × ₹36,000 = ₹6,300 crore / year  ·  Write units on every node!', 10.2, '#1e1b4b', 700, 'middle', FONT_MONO)}
  `, '#4338ca'),

  // ===== LEVEL 2: GUESSTIMATES (6) =====
  'sz-gcount': () => stack('3 Ways to Count People & Things', [
    ['Population Share', 'people × % who are X', '#0f766e', '#ccfbf1'],
    ['Ownership (Stock÷Life)', 'total units ÷ replacement years', '#4338ca', '#eef2ff'],
    ['Age Cohort', 'population ÷ life expectancy', '#b45309', '#fffbeb']
  ], 'India weddings: 146 Cr ÷ 72 × 90% ÷ 2 ≈ 90 lakh / year.', '#0f766e'),

  'sz-gcons': () => flow('Consumption Demand Chain',
    [['People', '2 Cr'], ['% Users', '× 80%'], ['Freq/day', '× 2 cups'], ['Total', '3.2 Cr/day']],
    'Always put the time period on every row · Cross-check vs per-person ceiling!', '#0f766e'),

  'sz-gsupply': () => compare('Demand-Side vs. Supply-Side Cross-Check',
    'DEMAND SIDE', ['US population: 34.1 Cr', '× 1.3 dental visits/yr', '≈ 44 Cr visits / year'],
    'SUPPLY SIDE', ['1 dentist ≈ 2,300 visits/yr', '44 Cr ÷ 2,300 visits', '≈ 1.9 lakh US dentists ✓'],
    'Estimate BOTH sides; explain any gap instead of blindly averaging it away.', '#0284c7', '#059669'),

  'sz-gspace': () => wrap('Space & Volume Packing (Golf Balls in Bus)', `
    ${box(36, 72, 200, 128, '#eef2ff', '#4338ca', 10)}
    ${txt(136, 102, 'Bus Interior Volume', 10.8, '#312e81', 700)}
    ${txt(136, 130, '4.3 crore cm³', 12, '#4338ca', 700, 'middle', FONT_MONO)}
    ${txt(136, 158, '× 70% usable space', 9.8, '#475569', 600, 'middle', FONT_MONO)}
    ${txt(136, 178, '× 64% random packing', 9.8, '#059669', 700, 'middle', FONT_MONO)}
    ${arrow(236, 136, 294, 136, '#4338ca')}
    ${box(298, 72, 226, 128, '#ecfdf5', '#059669', 10)}
    ${txt(411, 102, '÷ Golf Ball Volume', 10.8, '#065f46', 700)}
    ${txt(411, 130, '≈ 0.52 × d³ = 41 cm³', 11.2, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(411, 166, 'Result ≈ 4.7 lakh balls', 11.5, '#064e3b', 700, 'middle', FONT_MONO)}
    ${txt(280, 246, '1 m³ = 10 lakh cm³  ·  Sphere ≈ half its bounding cube  ·  Poured pack ≈ 64%.', 10, '#5f5b52', 600, 'middle', FONT_MONO)}
  `, '#4338ca'),

  'sz-grate': () => wrap('Little’s Law: L = λ × W (Mall at 6 pm)', `
    ${box(32, 92, 138, 84, '#eef2ff', '#4338ca', 10)}
    ${txt(101, 124, 'Arrival Rate λ', 10.5, '#312e81', 700)}
    ${txt(101, 148, '7,500 / hr', 12, '#4338ca', 700, 'middle', FONT_MONO)}
    ${txt(188, 140, '×', 22, '#64748b', 700)}
    ${box(208, 92, 138, 84, '#fff7ed', '#d97706', 10)}
    ${txt(277, 124, 'Avg Stay W', 10.5, '#92400e', 700)}
    ${txt(277, 148, '2.5 hours', 12, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(364, 140, '=', 22, '#64748b', 700)}
    ${box(384, 92, 146, 84, '#ecfdf5', '#059669', 10)}
    ${txt(457, 124, 'Inside Now L', 10.5, '#065f46', 700)}
    ${txt(457, 148, '≈ 19,000', 12.5, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(280, 232, 'Time constants:  1 yr ≈ 365 d ≈ 8,760 hrs ≈ 3.15 Cr sec  ·  1 day = 86,400 sec', 9.5, '#475569', 600, 'middle', FONT_MONO)}
    ${txt(280, 258, 'Always apply a peak factor if the question asks about rush hour!', 10, '#5f5b52', 500)}
  `, '#059669'),

  'sz-gmoney': () => stack('Weighted Average Price → Revenue (Toll Plaza)', [
    ['Cars (60%)', '× ₹100  →  ₹60 contribution', '#0284c7', '#f0f9ff'],
    ['Trucks (30%)', '× ₹250  →  ₹75 contribution', '#b45309', '#fffbeb'],
    ['Buses (10%)', '× ₹180  →  ₹18 contribution', '#6d28d9', '#f5f3ff'],
    ['Weighted Avg', '₹153 × 30,000 = ₹46 lakh / day', '#059669', '#ecfdf5']
  ], 'TAM = money guesstimate for an entire category per year.', '#059669'),

  // ===== LEVEL 3: MARKET SIZING (7) =====
  'sz-picture': () => wrap('Nested Market Sizing: TAM ⊃ SAM ⊃ SOM', `
    <circle cx="176" cy="156" r="106" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
    <circle cx="176" cy="176" r="72" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
    <circle cx="176" cy="196" r="36" fill="#059669" stroke="#065f46" stroke-width="2"/>
    ${txt(176, 86, 'TAM', 12, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(176, 134, 'SAM', 11.5, '#134e4a', 700, 'middle', FONT_MONO)}
    ${txt(176, 201, 'SOM', 10.5, '#fff', 700, 'middle', FONT_MONO)}
    ${txt(320, 96, 'TAM  ₹16,800 Cr', 11, '#312e81', 700, 'start', FONT_MONO)}
    ${txt(320, 114, 'All Bengaluru eating out / yr', 9.5, '#475569', 500, 'start')}
    ${txt(320, 154, 'SAM  ₹100 Cr', 11, '#0f766e', 700, 'start', FONT_MONO)}
    ${txt(320, 172, 'Casual North Indian within 5 km', 9.5, '#475569', 500, 'start')}
    ${txt(320, 212, 'SOM  ₹2 Cr', 11, '#059669', 700, 'start', FONT_MONO)}
    ${txt(320, 230, 'What 80 seats can realistically sell', 9.5, '#475569', 500, 'start')}
  `, '#0f766e'),

  'sz-tam': () => stack('3 Independent Ways to Calculate TAM', [
    ['Bottom-Up', 'total units × price per year (preferred!)', '#059669', '#ecfdf5'],
    ['Top-Down', 'broad macro market × category share', '#4338ca', '#eef2ff'],
    ['Value Created', 'value saved × % captured × customers', '#b45309', '#fffbeb']
  ], 'TAM = category demand per year (not your product, not a one-time stock).', '#4338ca'),

  'sz-sam': () => bars('Narrowing TAM → SAM Step by Step', [
    ['TAM (Bengaluru food)', 300, '₹16,800 Cr', '#4338ca'],
    ['× Casual dine-in (25%)', 165, '₹4,200 Cr', '#0284c7'],
    ['× 5 km catchment (8%)', 72, '₹336 Cr', '#0f766e'],
    ['× North Indian (30%)', 38, '₹100 Cr', '#059669']
  ], 'Apply each filter as a share of WHAT IS LEFT—watch correlated filters!', '#0f766e'),

  'sz-som': () => compare('SOM = Lower of Demand Share vs. Capacity',
    'DEMAND CEILING', ['SAM × realistic share', 'Fair share ≈ 1 ÷ competitors', '>10% needs 1-sentence reason'],
    'CAPACITY CEILING (60 seats)', ['60 × 2.5 turns × 50% = 75/day', '× ₹500 × 360 days', '≈ ₹1.35 Cr / year cap ✓'],
    'SOM = min(SAM × realistic share, physical delivery capacity).', '#4338ca', '#059669'),

  'sz-tdbu': () => wrap('Top-Down vs. Bottom-Up Gap Check', `
    ${box(36, 70, 146, 86, '#eef2ff', '#4338ca', 10)} ${txt(109, 104, 'Top-Down', 11, '#312e81', 700)} ${txt(109, 128, '₹80 Cr', 13, '#4338ca', 700, 'middle', FONT_MONO)}
    ${txt(214, 120, '÷', 22, '#64748b', 700)}
    ${box(240, 70, 146, 86, '#ecfdf5', '#059669', 10)} ${txt(313, 104, 'Bottom-Up', 11, '#065f46', 700)} ${txt(313, 128, '₹60 Cr', 13, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(412, 120, '=', 22, '#64748b', 700)}
    ${box(436, 70, 96, 86, '#d1fae5', '#059669', 10)} ${txt(484, 104, 'Gap', 10.5, '#065f46', 700)} ${txt(484, 128, '1.33× ✓', 12.5, '#064e3b', 700, 'middle', FONT_MONO)}
    ${box(36, 184, 158, 66, '#ecfdf5', '#059669', 8)} ${txt(115, 210, '≤ 1.5×', 12, '#059669', 700, 'middle', FONT_MONO)} ${txt(115, 230, 'Consistent ✓', 9.5, '#064e3b', 600)}
    ${box(204, 184, 158, 66, '#fffbeb', '#d97706', 8)} ${txt(283, 210, '1.5× – 3×', 12, '#b45309', 700, 'middle', FONT_MONO)} ${txt(283, 230, 'Revisit assumptions', 9.5, '#78350f', 600)}
    ${box(372, 184, 158, 66, '#fef2f2', '#dc2626', 8)} ${txt(451, 210, '> 3×', 12, '#dc2626', 700, 'middle', FONT_MONO)} ${txt(451, 230, 'Unit / scope error!', 9.5, '#7f1d1d', 600)}
  `, '#059669'),

  'sz-checks': () => stack('3 Instant Sanity Checks Before Answering', [
    ['1. Per-Person Check', 'total ÷ people ÷ 12 (₹60k/yr coffee = absurd!)', '#dc2626', '#fef2f2'],
    ['2. Capacity Check', 'Could real stores/staff physically deliver this?', '#d97706', '#fffbeb'],
    ['3. Units Aloud', 'crore vs million · monthly × 12 = annual · ₹ vs $', '#059669', '#ecfdf5']
  ], 'Catching 10× unit slips in 5 seconds wins interviews immediately.', '#dc2626'),

  'sz-deliver': () => flow('5-Beat Interview Delivery Structure',
    [['Clarify', 'Metric/time'], ['Structure', 'MECE tree'], ['Assume', 'Round + why'], ['Compute', 'Clean math'], ['Range', '+ So what']],
    'End with: “~₹2 Cr/yr (₹1.3–3 Cr range). Biggest uncertainty: occupancy.”', '#4338ca'),

  // ===== LEVEL 4: UNIT ECONOMICS (11) =====
  'sz-ue-unit': () => bars('Order → Contribution Margin Waterfall (₹1,000)', [
    ['List Price', 310, '₹1,000', '#4338ca'],
    ['Net Rev (disc/ref)', 270, '₹873', '#0284c7'],
    ['Gross Profit (−COGS)', 178, '₹573', '#0f766e'],
    ['Contribution (−var)', 140, '₹450 (52%)', '#059669']
  ], 'Contribution—NOT revenue or gross margin—pays CAC & fixed costs.', '#059669'),

  'sz-ue-cac': () => stack('3 Definitions of CAC (Same Period!)', [
    ['Marketing CAC', 'ad spend ÷ new customers  (₹400)', '#0284c7', '#f0f9ff'],
    ['Fully Loaded CAC', '(media + people + tools) ÷ new  (₹600)', '#4338ca', '#eef2ff'],
    ['Marginal CAC', 'Δ spend ÷ Δ new customers (next ₹!)', '#be123c', '#fff1f2']
  ], 'Blended CAC flatters paid growth—always split by channel!', '#4338ca'),

  'sz-ue-ret': () => wrap('5% Monthly Churn → Decay Curve (Lifetime = 20 mo)', `
    <line x1="60" y1="226" x2="508" y2="226" stroke="#64748b" stroke-width="1.5"/>
    <line x1="60" y1="226" x2="60" y2="56" stroke="#64748b" stroke-width="1.5"/>
    <path d="M68 68 Q180 124 300 158 T500 198" fill="none" stroke="#0f766e" stroke-width="3"/>
    <circle cx="68" cy="68" r="5" fill="#0f766e"/> ${txt(88, 66, '100% (M0)', 9.5, '#0f766e', 700, 'start', FONT_MONO)}
    <circle cx="280" cy="152" r="5" fill="#b45309"/> ${txt(280, 140, '54% left at M12', 9.5, '#92400e', 700, 'middle', FONT_MONO)}
    <circle cx="492" cy="197" r="5" fill="#059669"/> ${txt(438, 185, 'Curve flattens?', 9.5, '#065f46', 700, 'middle')}
    ${txt(280, 260, 'Annual retention = (1 − 0.05)¹² = 54%   ·   Avg lifetime ≈ 1 ÷ 0.05 = 20 mo', 9.8, '#334155', 600, 'middle', FONT_MONO)}
  `, '#0f766e'),

  'sz-ue-ltv': () => flow('Contribution-Based LTV : CAC Check',
    [['Monthly CM', '₹450'], ['÷ Churn', '÷ 6%'], ['= LTV', '₹7,500'], ['÷ Loaded CAC', '÷ ₹2,500'], ['Ratio', '3.0×']],
    '3:1 is a convention, NOT a law—cap horizon & discount far-off cash!', '#059669'),

  'sz-ue-pay': () => compare('Simple Payback vs. Churn-Adjusted Payback',
    'SIMPLE PAYBACK', ['CAC ₹2,400 ÷ ₹300/mo', '= 8.0 months', 'Ignores churn & cash lag'],
    'WITH 10% CHURN', ['Effective recovery slows', 'Real payback ≈ 16 months!', 'Check Runway = Cash ÷ Burn'],
    'Prepayment & payment terms change how much cash growth consumes.', '#d97706', '#059669'),

  'sz-ue-be': () => wrap('Break-Even Customers & Stay-Flat Acquisition', `
    ${box(34, 72, 236, 118, '#eef2ff', '#4338ca', 10)}
    ${txt(152, 102, 'Break-Even Active Base', 10.5, '#312e81', 700)}
    ${txt(152, 132, '₹18L fixed ÷ ₹450 CM', 10.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(152, 162, '= 4,000 customers', 12, '#1e1b4b', 700, 'middle', FONT_MONO)}
    ${box(290, 72, 236, 118, '#fff7ed', '#d97706', 10)}
    ${txt(408, 102, 'Stay-Flat Acquisition / mo', 10.5, '#92400e', 700)}
    ${txt(408, 132, 'active × monthly churn', 10.2, '#b45309', 600, 'middle', FONT_MONO)}
    ${txt(408, 162, '4,000 × 6% = 240 / mo', 11.5, '#78350f', 700, 'middle', FONT_MONO)}
    ${box(74, 214, 412, 46, '#fef2f2', '#dc2626', 8)}
    ${txt(280, 241, 'Negative unit contribution? Growth multiplies losses—fix unit first!', 10.2, '#991b1b', 700)}
  `, '#4338ca'),

  'sz-ue-fin': () => flow('Leafline Tea 24-Mo Roll-Forward Engine',
    [['S₀ Start', '6,000'], ['× (1 − c)', '× 0.94'], ['+ New n', '+ 2,100'], ['= S₁ End', '7,740']],
    'Steady state = n ÷ c  ·  Profit = CM − Marketing − Fixed  ·  Cash ≠ Profit!', '#0f766e'),

  'sz-ue-price': () => bars('Gabor-Granger: Maximise Contribution, Not Revenue!', [
    ['₹299 (high conv)', 210, 'Rev ok / low CM', '#64748b'],
    ['₹399 (peak Rev)', 260, 'Max Revenue', '#0284c7'],
    ['₹499 (peak CM ↑)', 295, 'Max Contribution ✓', '#059669'],
    ['₹699 (low conv)', 120, 'Volume drops hard', '#dc2626']
  ], 'Floor = unit cost · Ceiling = value vs alternative · Test price with real cash!', '#059669'),

  'sz-ue-mkt': () => stack('Two-Sided Marketplace Unit Economics (₹1,200 GMV)', [
    ['Gross Take (20%)', '₹240 revenue per booking', '#4338ca', '#eef2ff'],
    ['− Payments & Support', '− ₹24 payments − ₹20 support', '#d97706', '#fffbeb'],
    ['− Incentives / Promos', '− ₹60 buyer/supply subsidies', '#dc2626', '#fef2f2'],
    ['Net Contribution', '= ₹136 per booking (+ check BOTH CACs)', '#059669', '#ecfdf5']
  ], 'Discount d on margin m requires m ÷ (m − d) × the order volume!', '#059669'),

  'sz-ue-saas': () => stack('Core SaaS Metrics Cheat Sheet', [
    ['NRR (105% ↑)', '(start + exp − contract − churn) ÷ start', '#059669', '#ecfdf5'],
    ['GRR (90% ≤100%)', '(start − contract − churn) ÷ start', '#0284c7', '#f0f9ff'],
    ['GM Payback', 'CAC ÷ (MRR × gross margin)', '#4338ca', '#eef2ff'],
    ['Burn Multiple', 'net burn ÷ net new ARR  (lower = better)', '#b45309', '#fffbeb']
  ], 'Magic Number = ΔQ rev × 4 ÷ prior Q S&M  ·  New logos count in neither NRR nor GRR.', '#4338ca'),

  'sz-ue-scale': () => bars('±20% Sensitivity Impact (Base LTV:CAC = 3.0)', [
    ['Churn +20% (LTV)', 260, '₹6k → ₹5k', '#dc2626'],
    ['CAC +20% (Ratio)', 210, '3.0 → 2.5', '#d97706'],
    ['Price +20% (CM↑)', 305, 'Highest lift ↑', '#059669']
  ], 'Scale channels on MARGINAL LTV:CAC and headroom—never blended averages.', '#059669'),

  // ===== LEVEL 5: ADVANCED (10) =====
  'sz-sens': () => bars('Tornado Chart: What Moves Restaurant SOM Most?', [
    ['Occupancy (40–70%)', 298, '±₹1.1 Cr (#1 lever!)', '#dc2626'],
    ['Avg Ticket (₹450–550)', 180, '±₹0.45 Cr', '#d97706'],
    ['Seat Turns (2–2.8)', 140, '±₹0.35 Cr', '#0284c7'],
    ['Days Open (350–365)', 58, '±₹0.08 Cr', '#64748b']
  ], 'Research the top bar of the tornado FIRST—ignore tiny bars.', '#dc2626'),

  'sz-growth': () => wrap('Compound Growth & Rule of 72', `
    ${box(34, 68, 224, 146, '#eef2ff', '#4338ca', 10)}
    ${txt(146, 100, 'Compounding Example', 10.5, '#312e81', 700)}
    ${txt(146, 130, '₹500 Cr × (1.20)³', 11.5, '#4338ca', 700, 'middle', FONT_MONO)}
    ${txt(146, 160, '= ₹864 Cr', 14, '#1e1b4b', 700, 'middle', FONT_MONO)}
    ${box(294, 68, 232, 146, '#ecfdf5', '#059669', 10)}
    ${txt(410, 100, 'Rule of 72 (Doubling Time)', 10.5, '#065f46', 700)}
    ${txt(410, 132, '10% / yr → ~7.2 yrs', 10.5, '#064e3b', 600, 'middle', FONT_MONO)}
    ${txt(410, 158, '20% / yr → ~3.6 yrs', 10.5, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(410, 184, '36% / yr → ~2.0 yrs', 10.5, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(280, 256, 'CAGR = (end ÷ start)^(1/n) − 1  ·  Separate market growth from share shift.', 10, '#5f5b52', 600, 'middle', FONT_MONO)}
  `, '#059669'),

  'sz-data': () => stack('Evidence Ladder (Strongest → Weakest)', [
    ['1. Official Stats', 'Census, RBI, MoSPI, SIAM', '#059669', '#ecfdf5'],
    ['2. Company Filings', '10-K, DRHP, audited annual reports', '#0284c7', '#f0f9ff'],
    ['3. Industry Reports', 'Verify year, scope & definition!', '#d97706', '#fffbeb'],
    ['4. Own Primary Data', 'Mystery counts, calls, surveys', '#6d28d9', '#f5f3ff']
  ], 'Tag EVERY number: [sourced] · [derived] · [estimated].', '#059669'),

  'sz-survey': () => compare('Sample Size & Stated-Intent Discounting',
    'MARGIN OF ERROR (95%)', ['n = 100  →  ±10 pts', 'n = 400  →  ±5 pts', 'n = 1,000 → ±3 pts', '4× n cuts error in half!'],
    'DISCOUNT STATED INTENT', ['75% × “Definitely buy”', '+ 25% × “Probably buy”', '× % aware × % available', 'Sample size ≠ bias fix!'],
    '500 survey: (12%×.75 + 20%×.25) = 14% × 40% × 50% = 2.8% real triers.', '#4338ca', '#059669'),

  'sz-patterns': () => stack('Size in the Unit the Business Earns', [
    ['Marketplace', 'GMV × take rate', '#059669', '#ecfdf5'],
    ['SaaS / Sub', 'avg paying accounts × seats × price × 12', '#4338ca', '#eef2ff'],
    ['Ads Network', 'users × ads/day × 365 × CPM ÷ 1,000', '#b45309', '#fffbeb'],
    ['Usage / HW+Refill', 'customers × units × price (+ consumables)', '#0284c7', '#f0f9ff']
  ], 'Example: ₹3,000 Cr food GMV × 22% take rate = ₹660 Cr revenue.', '#4338ca'),

  'sz-gtm-tam': () => flow('Owned TAM & Capture–Recapture',
    [['List A (n₁)', '4,200'], ['List B (n₂)', '3,600'], ['Overlap (m)', '÷ 2,800'], ['Total N', '5,400']],
    '5,400 clinics × 60% ICP × ₹36k ACV ≈ ₹11.7 Cr  ·  Qualify before enriching!', '#0f766e'),

  'sz-gtm-signal': () => bars('Weighted Fading Signal Score (Re-score 90d)', [
    ['Hiring SDR/Ops', 220, '+25 pts', '#059669'],
    ['New Exec (fading)', 135, '+13.3 pts', '#0284c7'],
    ['Review Spike', 92, '+9 pts', '#b45309'],
    ['Paid Ad Launch', 102, '+10 pts', '#6d28d9']
  ], 'Firmographics say WHO · Signals say WHEN (rank, don’t shrink the list).', '#059669'),

  'sz-gtm-funnel': () => compare('Outbound Funnel: Email vs. Phone Routing',
    'COLD EMAIL (41,150)', ['Found × valid × (1−gateway)', '× reply × book rate', '→ 20 meetings', '(~2,058 emails / meeting)'],
    'PHONE DIALS (32,577)', ['Route security-gateway', 'contacts straight to phone!', '→ 33 meetings', '(~987 dials / meeting ↑)'],
    'Waterfall coverage ≤ 1 − (1−c₁)(1−c₂)(1−c₃) due to overlapping sources.', '#4338ca', '#059669'),

  'sz-gtm-test': () => compare('Testing Offers Without Crowning Lucky Losers',
    'PEEKING / TOO MANY', ['20 variants at α = 5%', 'False-winner chance =', '64% FAKE WINNER! ×', 'Crown lucky noise'],
    'DISCIPLINED TEST ✓', ['Test offers before copy', '1% vs 1.5% → 7,750 each', 'Bonferroni kill line:', 'α ÷ k comparisons'],
    'Never call a test early—respect minimum sample size & correction.', '#dc2626', '#059669'),

  'sz-calib': () => wrap('Calibration: 90% Confidence Ranges (Gate 5)', `
    ${box(36, 62, 232, 164, '#fef2f2', '#dc2626', 10)}
    ${txt(152, 92, 'UNTRAINED (Overconfident)', 9.8, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(152, 134, '~11 / 20 hit rate', 14, '#dc2626', 700, 'middle', FONT_MONO)}
    ${txt(152, 166, 'Ranges way too narrow!', 10, '#7f1d1d', 500)}
    <line x1="92" y1="196" x2="212" y2="196" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
    ${box(292, 62, 232, 164, '#ecfdf5', '#059669', 10)}
    ${txt(408, 92, 'CALIBRATED (Gate 5 Pass)', 9.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(408, 134, '≥ 16 / 20 (80–90%)', 14, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(408, 166, 'Set low/high via bet test', 10, '#064e3b', 600)}
    <line x1="322" y1="196" x2="494" y2="196" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
    ${txt(280, 260, 'Think: “Would I bet against truth landing outside this bound?”', 10.2, '#5f5b52', 600)}
  `, '#059669'),

  // ===== LEVEL 6: EXPERT (4) =====
  'sz-judge': () => stack('Market Expansion Judgement (Damodaran vs. Gurley)', [
    ['Probable → Base Case', 'Existing demand & proven conversion', '#059669', '#ecfdf5'],
    ['Plausible → Upside', 'Adjacent expansion (e.g., Uber vs taxi)', '#0284c7', '#f0f9ff'],
    ['Possible → Mention Only', 'Speculative moonshots outside base', '#b45309', '#fffbeb']
  ], 'Test switching cost, barriers & incumbent response before buying the upside.', '#059669'),

  'sz-audience': () => stack('Match One Sizing to Three Different Audiences', [
    ['Interview', 'Lead with approach & assumptions first', '#4338ca', '#eef2ff'],
    ['Investor Pitch', 'Bottom-up SOM (never “1% of $250B!”)', '#0f766e', '#ccfbf1'],
    ['Board Memo', 'Decision → Number → Range → Top Risk', '#b45309', '#fffbeb']
  ], '“Recommend entering Pune: ₹2 Cr base (₹1.3–3 Cr). Main risk: occupancy.”', '#4338ca'),

  'sz-critique': () => wrap('8 Red Flags on a Weak TAM Slide', `
    ${[
      '1. No math shown', '2. Top-down only',
      '3. Wrong category', '4. No scope / time',
      '5. SOM = 1% of TAM', '6. Bad place / FX',
      '7. Stale multi-yr data', '8. SOM > SAM!'
    ].map((f, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 36 + col * 252;
      const y = 52 + row * 48;
      return `${box(x, y, 236, 38, '#fef2f2', '#dc2626', 7)} ${txt(x + 16, y + 23, `⚠  ${f}`, 10, '#991b1b', 700, 'start')}`;
    }).join('')}
    ${txt(280, 268, 'Fix: rebuild SOM bottom-up with consistent geography, currency & year.', 10.2, '#065f46', 700)}
  `, '#dc2626'),

  'sz-capstone': () => flow('Expert Capstone & Final Exam Flow',
    [['Decision', 'Real market'], ['MECE Tree', '+ sources'], ['Low/Base/Hi', '+ risk'], ['Memo', 'Revise']],
    'Final Exam: Gates 1–5 + Expert + 6 Core Cases · Pass 70% + live timed sizing!', '#059669')
};
