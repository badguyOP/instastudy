// ============================================================
// Annotated SVG Diagrams — Track 9: Money (25 custom diagrams)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 8, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#047857') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="mn-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 12.6, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#047857') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#mn-arr-${color.slice(1)})"/>`;

const cmp = (title, lH, lL, rH, rL, foot, lC = '#dc2626', rC = '#059669') =>
  wrap(title, `
    ${box(28, 56, 240, 178, '#fff', lC, 10, 1.7)}
    ${txt(148, 82, lH, 10, lC, 700, 'middle', FONT_MONO)}
    ${lL.map((l, i) => txt(148, 114 + i * 28, l, 9.7, '#334155', 500)).join('')}
    ${box(292, 56, 240, 178, '#fff', rC, 10, 1.7)}
    ${txt(412, 82, rH, 10, rC, 700, 'middle', FONT_MONO)}
    ${rL.map((l, i) => txt(412, 114 + i * 28, l, 9.7, '#064e3b', 600)).join('')}
    ${txt(280, 268, foot, 10, '#5f5b52', 600)}
  `, rC);

const flow = (title, steps, foot, accent = '#047857') => {
  const n = steps.length, gap = 14, bw = Math.floor((508 - gap * (n - 1)) / n);
  const pal = ['#ecfdf5', '#f0f9ff', '#fffbeb', '#eef2ff'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = 26 + i * (bw + gap);
      return `${box(x, 86, bw, 98, pal[i % pal.length], accent, 9)}
              ${txt(x + bw / 2, 126, a, 10.3, accent, 700)}
              ${txt(x + bw / 2, 148, b, 9.2, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 135, x + bw + gap - 2, 135, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 50, '#fff', '#e5dfd3', 9)}
    ${txt(280, 243, foot, 10, '#334155', 600)}
  `, accent);
};

const stk = (title, items, foot, accent = '#047857') =>
  wrap(title, `
    ${items.map(([k, v, col, bg], i) => {
      const y = 50 + i * Math.floor(194 / items.length);
      const h = Math.min(44, Math.floor(170 / items.length));
      return `${box(34, y, 492, h, bg, col, 8)}
              ${txt(52, y + h / 2 + 4, k, 10.1, col, 700, 'start', FONT_MONO)}
              ${txt(508, y + h / 2 + 4, v, 9.6, '#334155', 600, 'end')}`;
    }).join('')}
    ${txt(280, 276, foot, 9.9, '#5f5b52', 600)}
  `, accent);

export const MONEY_DIAGRAMS = {
  // Module 1: Wealth Foundations
  'mn-01': () => wrap('Linear Saving vs. Compound Returns (₹10k/mo @ 12%)', `
    <line x1="56" y1="236" x2="516" y2="236" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="56" y1="54" x2="56" y2="236" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M56 236 L500 184" fill="none" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6 4"/>
    <path d="M56 236 Q240 228 340 190 T500 62" fill="none" stroke="#059669" stroke-width="3.2"/>
    <circle cx="500" cy="62" r="5" fill="#059669"/>
    <circle cx="500" cy="184" r="4" fill="#64748b"/>
    ${txt(486, 56, '₹3.5 Cr (30 yrs)', 9.6, '#065f46', 700, 'end', FONT_MONO)}
    ${txt(486, 174, '₹36 L contributed', 9.2, '#475569', 600, 'end', FONT_MONO)}
    <line x1="352" y1="236" x2="352" y2="184" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
    ${txt(352, 252, 'Year 20 elbow', 9, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(148, 252, 'Early years feel flat', 9, '#64748b', 500)}
    ${txt(280, 278, 'Time is the exponent — interrupting compounding resets the steepest curve.', 9.8, '#5f5b52', 600)}
  `, '#059669'),

  'mn-02': () => wrap('Time Value of Money: Why ₹100 Today > ₹100 Later', `
    ${box(38, 70, 128, 126, '#ecfdf5', '#059669', 10, 1.8)}
    ${txt(102, 108, 'TODAY', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(102, 140, '₹100', 22, '#047857', 700, 'middle', FONT_MONO)}
    ${txt(102, 168, 'Earns 10%/yr', 9.3, '#065f46', 500)}
    ${arrow(172, 118, 282, 118, '#059669')}
    ${txt(227, 108, '× (1 + r)ⁿ', 9.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${arrow(282, 150, 172, 150, '#b45309')}
    ${txt(227, 168, '÷ (1 + r)ⁿ', 9.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${box(288, 70, 110, 126, '#fffbeb', '#d97706', 10, 1.6)}
    ${txt(343, 108, 'YR 5 FV', 9.8, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(343, 140, '₹161', 20, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(343, 168, 'Compounded', 9, '#92400e', 500)}
    ${box(412, 70, 110, 126, '#fef2f2', '#dc2626', 10, 1.6)}
    ${txt(467, 108, '₹100 IN YR 5', 9.1, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(467, 140, '₹62', 20, '#dc2626', 700, 'middle', FONT_MONO)}
    ${txt(467, 168, 'Worth today', 9, '#991b1b', 500)}
    ${box(38, 218, 484, 44, '#fff', '#e5dfd3', 8)}
    ${txt(280, 244, 'Future money must be discounted for time, risk & missed interest.', 9.9, '#334155', 600)}
  `, '#059669'),

  'mn-03': () => wrap('Inflation Silently Erodes Purchasing Power (6%/yr)', `
    ${box(50, 96, 86, 134, '#059669', '#065f46', 6, 1.2)}
    ${txt(93, 86, '₹100', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(93, 248, 'Today', 9.5, '#334155', 600)}
    ${box(176, 131, 86, 99, '#10b981', '#047857', 6, 1.2)}
    ${txt(219, 121, '₹75', 10.5, '#047857', 700, 'middle', FONT_MONO)}
    ${txt(219, 248, '5 Years', 9.5, '#334155', 600)}
    ${box(302, 155, 86, 75, '#f59e0b', '#b45309', 6, 1.2)}
    ${txt(345, 145, '₹56', 10.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(345, 248, '10 Years', 9.5, '#334155', 600)}
    ${box(428, 188, 86, 42, '#dc2626', '#991b1b', 6, 1.2)}
    ${txt(471, 178, '₹31', 10.5, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(471, 248, '20 Years', 9.5, '#334155', 600)}
    ${txt(280, 278, 'Idle cash keeps the same number printed on it — while buying ~70% less.', 9.8, '#5f5b52', 600)}
  `, '#dc2626'),

  'mn-04': () => cmp('High Income vs. True Wealth',
    'HIGH INCOME (FLOW)',
    ['₹60L salary · ₹58L spend', 'Looks rich: car, watch, rent', 'Stops the day work stops', 'Fragile to 1 layoff/shock'],
    'TRUE WEALTH (STOCK)',
    ['₹40L salary · ₹15L spend', 'Invests surplus in assets', 'Assets pay living costs', 'Buys time & walk-away power'],
    'Income is what you earn; wealth is what remains unspent and compounding.', '#d97706', '#059669'),

  'mn-05': () => wrap('Lifestyle Inflation Trap vs. Savings Gap', `
    <line x1="58" y1="232" x2="510" y2="232" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M58 205 L200 165 L350 120 L500 72" fill="none" stroke="#059669" stroke-width="3"/>
    <path d="M58 212 L200 174 L350 130 L500 84" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>
    <path d="M58 212 L500 190" fill="none" stroke="#0284c7" stroke-width="2.5"/>
    ${txt(496, 62, 'Income ↑', 9.5, '#065f46', 700, 'end', FONT_MONO)}
    ${txt(496, 102, 'Inflated spend ↑ (zero gap!)', 9.1, '#991b1b', 600, 'end', FONT_MONO)}
    ${txt(496, 208, 'Capped spend (freedom gap)', 9.2, '#0369a1', 700, 'end', FONT_MONO)}
    ${arrow(412, 188, 412, 108, '#0284c7')}
    ${txt(402, 152, 'Wealth gap', 9.1, '#0369a1', 700, 'end')}
    ${txt(280, 274, 'Raise living standards slower than income — bank 50%+ of every raise.', 9.8, '#5f5b52', 600)}
  `, '#0284c7'),

  // Module 2: Value Investing Masters
  'mn-06': () => wrap('Benjamin Graham’s Margin of Safety Bridge', `
    ${box(50, 74, 460, 44, '#ecfdf5', '#059669', 8, 1.8)}
    ${txt(280, 101, 'INTRINSIC VALUE ESTIMATE = ₹1,000', 10.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${box(50, 134, 460, 44, '#fef3c7', '#d97706', 8, 1.6)}
    ${txt(280, 161, '35% MARGIN OF SAFETY BUFFER  (₹350 cushion for errors!)', 10.1, '#92400e', 700, 'middle', FONT_MONO)}
    ${box(50, 194, 460, 44, '#eef2ff', '#4338ca', 8, 1.8)}
    ${txt(280, 221, 'YOUR BUY PRICE = ₹650  (built to survive wrong forecasts)', 10.4, '#3730a3', 700, 'middle', FONT_MONO)}
    ${txt(280, 272, 'If a bridge must carry 10 tonnes, engineers build it to carry 30 tonnes.', 9.8, '#5f5b52', 600)}
  `, '#4338ca'),

  'mn-07': () => wrap('Warren Buffett’s Circle of Competence', `
    <circle cx="280" cy="144" r="100" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>
    <circle cx="280" cy="144" r="56" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
    ${txt(280, 140, 'INSIDE', 11, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(280, 158, 'Bet with conviction', 9.2, '#047857', 600)}
    ${txt(280, 68, 'OUTSIDE: Too Hard Pile (Pass!)', 9.9, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(280, 222, 'Hot tips · hype · black boxes', 9, '#991b1b', 500)}
    ${txt(280, 274, 'Knowing the exact perimeter beats having a giant circle you fake.', 9.9, '#5f5b52', 600)}
  `, '#059669'),

  'mn-08': () => stk('The 5 Classic Economic Moats (Castle Defense)', [
    ['Network Effects', 'Every new user makes product harder to quit', '#4338ca', '#eef2ff'],
    ['Switching Costs', 'Moving banks/ERP hurts time & money', '#0f766e', '#ccfbf1'],
    ['Brand / Trust', 'Customers pay extra without thinking', '#b45309', '#fffbeb'],
    ['Cost Advantage', 'Scale or location lets you price lowest', '#059669', '#ecfdf5'],
    ['Intangible / Legal', 'Patents, licenses & regulatory barriers', '#6d28d9', '#f5f3ff']
  ], 'A moat protects high returns on capital from copycat competitors.', '#047857'),

  'mn-09': () => cmp('Howard Marks: 1st-Level vs. 2nd-Level Thinking',
    'FIRST-LEVEL (CONSENSUS)',
    ['“Great company → buy stock!”', '“Growth slowed → sell now!”', 'Looks only at headline facts', 'Matches average market return'],
    'SECOND-LEVEL (EDGE)',
    ['“Great co, ALREADY priced for', 'perfection → avoid or wait!”', 'Asks: What’s priced in today?', 'Beats market via non-consensus'],
    'To beat the market, be BOTH right AND different from consensus.', '#64748b', '#4338ca'),

  'mn-10': () => flow('Charlie Munger: Think Backward (Inversion)', [
    ['1. Goal', 'Long-term wealth'],
    ['2. Invert', 'How to go broke?'],
    ['3. List Traps', 'Debt · hype · panic'],
    ['4. Avoid All', 'Win by surviving!']
  ], 'Avoiding ruin and unforced errors consistently outperforms chasing genius.', '#b45309'),

  // Module 3: Risk, Probability & Cycles
  'mn-11': () => wrap('Asymmetric Risk & Return (Convex Payoff)', `
    <line x1="60" y1="168" x2="500" y2="168" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="280" y1="54" x2="280" y2="236" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M80 186 Q200 186 280 168 Q360 144 480 62" fill="none" stroke="#059669" stroke-width="3.2"/>
    <path d="M80 232 Q240 168 380 156 L480 152" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>
    ${txt(145, 206, 'Capped loss (−1×)', 9.4, '#065f46', 700)}
    ${txt(410, 82, 'Open upside (+10×)', 9.4, '#065f46', 700)}
    ${txt(140, 224, 'Fragile: huge downside!', 9, '#991b1b', 600)}
    ${txt(280, 274, 'Cap the downside so survival is certain; leave upside uncapped.', 9.9, '#5f5b52', 600)}
  `, '#059669'),

  'mn-12': () => cmp('Risk vs. Uncertainty (Frank Knight)',
    'MEASURABLE RISK',
    ['Known odds & distribution', 'Example: roulette, dice, life tables', 'Priceable via insurance/math', 'Models work inside bell curve'],
    'TRUE UNCERTAINTY',
    ['Unknown odds & rare shocks', 'Example: pandemics, AI shifts, wars', 'Cannot compute exact probability', 'Survive via cash, diversity & humility'],
    'The biggest blowups happen when people treat uncertainty like clean risk.', '#0284c7', '#b45309'),

  'mn-13': () => wrap('Reversion to the Mean (Cycles Pull Extremes Back)', `
    <line x1="56" y1="146" x2="508" y2="146" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 4"/>
    ${txt(504, 136, 'Long-run average', 9, '#0f766e', 700, 'end', FONT_MONO)}
    <path d="M58 146 C100 42, 160 44, 210 146 S310 250, 365 146 S445 64, 504 146" fill="none" stroke="#4338ca" stroke-width="3"/>
    <circle cx="132" cy="70" r="4.5" fill="#dc2626"/>
    ${txt(132, 56, 'Euphoria (overvalued)', 9, '#991b1b', 700)}
    <circle cx="288" cy="222" r="4.5" fill="#059669"/>
    ${txt(288, 240, 'Panic (undervalued)', 9, '#065f46', 700)}
    ${txt(280, 276, 'Unsustainably hot returns invite competition; depressed valuations sow rebounds.', 9.6, '#5f5b52', 600)}
  `, '#4338ca'),

  'mn-14': () => wrap('Ray Dalio’s Debt Cycle (Productivity vs. Credit)', `
    <line x1="54" y1="226" x2="510" y2="110" stroke="#059669" stroke-width="2.6"/>
    ${txt(506, 98, 'Productivity line', 9.2, '#065f46', 700, 'end', FONT_MONO)}
    <path d="M54 226 C110 160, 150 238, 210 176 C270 112, 310 198, 370 128 C430 62, 465 146, 510 100" fill="none" stroke="#b45309" stroke-width="2.8"/>
    ${txt(280, 56, 'Short-term cycles (5–8 yrs) ride inside long-term cycle (50–75 yrs)', 9.6, '#92400e', 600)}
    ${txt(122, 168, 'Expansion', 8.8, '#b45309', 700)}
    ${txt(206, 224, 'Deleveraging', 8.8, '#dc2626', 700)}
    ${txt(280, 276, 'Borrowing pulls future spending into today — and must be repaid later.', 9.8, '#5f5b52', 600)}
  `, '#b45309'),

  'mn-15': () => wrap('Pareto Principle (80/20 Skew in Wealth & Returns)', `
    ${box(56, 70, 88, 160, '#059669', '#065f46', 6)}
    ${txt(100, 146, 'Top 20%', 10.5, '#fff', 700, 'middle', FONT_MONO)}
    ${txt(100, 164, 'of bets', 9.2, '#d1fae5', 500)}
    ${arrow(152, 150, 226, 150, '#059669')}
    ${box(234, 70, 268, 160, '#ecfdf5', '#059669', 8, 1.8)}
    ${txt(368, 138, '~80% OF GAINS', 15, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(368, 166, 'Outlier winners drive indexes & careers', 9.6, '#047857', 600)}
    ${txt(280, 268, 'Don’t cut winners early — a handful of holdings produce most lifetime return.', 9.7, '#5f5b52', 600)}
  `, '#059669'),

  // Module 4: Economic Trade-Offs
  'mn-16': () => cmp('Opportunity Cost: The Hidden Price Tag',
    'STICKER PRICE',
    ['₹1,00,000 spent on impulse', 'Looks like a one-time cost', 'Stops the math at checkout'],
    'TRUE OPPORTUNITY COST',
    ['₹1L @ 12% for 20 yrs = ₹9.6L', 'Plus skills/time forgone', 'Compares vs next-best use'],
    'Every “yes” to one spend is a silent “no” to your best alternative.', '#64748b', '#0f766e'),

  'mn-17': () => cmp('Sunk Cost Fallacy vs. Forward-Only Math',
    'TRAPPED BY PAST',
    ['“I already lost 40% holding”', '“Spent 3 yrs in this bad job”', 'Throws good money after bad'],
    'CLEAN RESET (DAY ZERO)',
    ['“Would I buy this TODAY?”', '“If no, exit & redeploy”', 'Only future value counts'],
    'The market does not know or care what price you originally paid.', '#dc2626', '#059669'),

  'mn-18': () => wrap('Diminishing Marginal Utility of Spending', `
    <line x1="56" y1="232" x2="508" y2="232" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="56" y1="54" x2="56" y2="232" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M56 232 Q118 88 260 72 T504 62" fill="none" stroke="#0f766e" stroke-width="3.2"/>
    <circle cx="110" cy="144" r="4.5" fill="#059669"/>
    ${txt(116, 152, 'Basics (huge jump ↑)', 9.2, '#065f46', 700, 'start')}
    <circle cx="380" cy="68" r="4.5" fill="#b45309"/>
    ${txt(380, 90, 'Luxury upgrades (flat!)', 9.2, '#92400e', 700)}
    ${txt(280, 274, 'The first ₹50k buys shelter & peace; the 10th ₹50k buys tiny extra joy.', 9.8, '#5f5b52', 600)}
  `, '#0f766e'),

  'mn-19': () => cmp('Instant vs. Delayed Gratification',
    'SHORT-TERM IMPULSE',
    ['EMI for status gadget today', 'High interest drains cash flow', 'Brief spike, long regret'],
    'DELAYED PAYOFF',
    ['Save & invest before splurge', 'Assets fund treats guilt-free', 'Compound freedom tomorrow'],
    'Patience is a competitive advantage when everyone wants it immediately.', '#dc2626', '#059669'),

  'mn-20': () => stk('Why Smart People Make Irrational Money Moves', [
    ['Fear & Greed', 'Panic-sell bottoms, FOMO-buy tops', '#dc2626', '#fef2f2'],
    ['Status & Envy', 'Buying things to impress strangers', '#b45309', '#fffbeb'],
    ['Present Bias', 'Brain values today far over future self', '#6d28d9', '#f5f3ff'],
    ['Noise & Dopamine', 'Apps turn investing into a casino', '#0284c7', '#f0f9ff']
  ], 'Behavior beats IQ — good systems protect you from your own emotions.', '#6d28d9'),

  // Module 5: Behavioral Biases in Markets
  'mn-21': () => wrap('Loss Aversion (Prospect Theory S-Curve)', `
    <line x1="60" y1="138" x2="500" y2="138" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="280" y1="48" x2="280" y2="242" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M280 138 Q350 96 472 86" fill="none" stroke="#059669" stroke-width="3"/>
    <path d="M280 138 Q228 214 140 232" fill="none" stroke="#dc2626" stroke-width="3.2"/>
    ${txt(390, 74, '+₹10k gain (+1× joy)', 9.4, '#065f46', 700)}
    ${txt(176, 200, '−₹10k loss (~2.25× pain!)', 9.4, '#991b1b', 700)}
    ${txt(280, 274, 'Losses hurt ~2× more than equal gains feel good — driving panic selling.', 9.7, '#5f5b52', 600)}
  `, '#dc2626'),

  'mn-22': () => cmp('Mental Accounting vs. Fungible Money',
    'SILOED BUCKETS (TRAP)',
    ['“Bonus money = splurge!”', 'Keeps ₹1L FD @ 6% while', 'paying 36% credit-card APR'],
    'ONE NET WORTH (CLEAR)',
    ['Every ₹ is 100% identical', 'Kill 36% debt with 6% cash', 'Optimize total balance sheet'],
    'Money has no memory of how you earned it — every rupee works the same.', '#d97706', '#059669'),

  'mn-23': () => flow('Anchoring Effect in Pricing & Stocks', [
    ['1. Anchor', '₹2,000 old price'],
    ['2. Hook', '“Now ₹1,200!”'],
    ['3. Bias', 'Feels like a steal'],
    ['4. Reality', 'Worth only ₹600?']
  ], 'Judge every asset strictly by intrinsic value — never its past high or MRP.', '#6d28d9'),

  'mn-24': () => wrap('Herd Mentality & Market Bubble Loop', `
    ${box(36, 134, 108, 66, '#eef2ff', '#4338ca', 8)} ${txt(90, 162, '1. Early Move', 9.7, '#3730a3', 700)} ${txt(90, 179, 'Quiet value', 8.8, '#475569', 500)}
    ${arrow(144, 167, 168, 167, '#4338ca')}
    ${box(170, 96, 114, 72, '#fffbeb', '#d97706', 8)} ${txt(227, 126, '2. Envy / FOMO', 9.7, '#92400e', 700)} ${txt(227, 144, 'Neighbors brag!', 8.8, '#475569', 500)}
    ${arrow(284, 132, 308, 118, '#d97706')}
    ${box(310, 62, 108, 72, '#fef2f2', '#dc2626', 8)} ${txt(364, 92, '3. Crowded Top', 9.7, '#991b1b', 700)} ${txt(364, 110, 'Max hype, max price', 8.6, '#475569', 500)}
    ${arrow(418, 98, 434, 152, '#dc2626')}
    ${box(428, 156, 98, 72, '#fee2e2', '#991b1b', 8)} ${txt(477, 186, '4. Stampede', 9.7, '#991b1b', 700)} ${txt(477, 204, 'Panic sell low', 8.6, '#475569', 500)}
    ${txt(280, 274, 'Crowd comfort peaks right when prices are highest and safest returns lowest.', 9.6, '#5f5b52', 600)}
  `, '#dc2626'),

  'mn-25': () => wrap('Survivorship Bias: The Hidden Graveyard', `
    ${box(34, 62, 210, 168, '#ecfdf5', '#059669', 10, 1.8)}
    ${txt(139, 90, 'VISIBLE WINNERS (5%)', 9.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(139, 128, '“I went all-in & got rich!”', 9.6, '#047857', 600)}
    ${txt(139, 156, 'Podcasts · books · tweets', 9.2, '#334155', 500)}
    ${txt(139, 184, 'Loudest survivorship stories', 9.2, '#334155', 500)}
    ${box(272, 62, 254, 168, '#f1f5f9', '#64748b', 10, 1.6)}
    ${txt(399, 90, 'INVISIBLE GRAVEYARD (95%)', 9.8, '#475569', 700, 'middle', FONT_MONO)}
    ${txt(399, 128, 'Same exact reckless bet → wiped out', 9.4, '#334155', 500)}
    ${txt(399, 156, 'Delisted funds & failed startups', 9.2, '#64748b', 500)}
    ${txt(399, 184, 'Nobody writes books about going broke', 9.2, '#64748b', 500)}
    ${txt(280, 270, 'Always ask: What is the denominator — how many tried this and vanished?', 9.7, '#5f5b52', 600)}
  `, '#64748b')
};
