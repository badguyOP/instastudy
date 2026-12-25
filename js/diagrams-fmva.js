// ============================================================
// Annotated SVG Diagrams — Track 4: CFI FMVA Playbook (12)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 9, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11.5, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#b45309') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="fmva-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 13, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#b45309', dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#fmva-arr-${color.slice(1)})"/>`;

export const FMVA_DIAGRAMS = {
  'fmva-80-20': () => wrap('Selective Extraction (20% Effort → 80% Hiring ROI)', `
    ${box(28, 60, 240, 184, '#ecfdf5', '#059669', 10)}
    ${txt(148, 86, 'DO: 7 Core + 3 Electives', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(148, 120, '• Modeling Guidelines (3h)', 9.8, '#064e3b', 600)}
    ${txt(148, 142, '• Operational Modeling (8h)', 9.8, '#064e3b', 700)}
    ${txt(148, 164, '• 3-Stmt + Auditing (9h)', 9.8, '#064e3b', 600)}
    ${txt(148, 186, '• Scenarios + Dashboards (4.5h)', 9.8, '#064e3b', 600)}
    ${txt(148, 208, '• Monthly CF + Startup Model', 9.8, '#059669', 700)}
    ${box(292, 60, 240, 184, '#fef2f2', '#dc2626', 10)}
    ${txt(412, 86, 'SKIP: Low ROI for BizOps', 10.5, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(412, 124, '• DCF / Comps / Pitchbooks', 9.8, '#7f1d1d', 500)}
    ${txt(412, 150, '• Mining / Real Estate / Banks', 9.8, '#7f1d1d', 500)}
    ${txt(412, 176, '• Accounting / Ethics basics', 9.8, '#7f1d1d', 500)}
    ${txt(412, 202, '• Final exam badge grinding', 9.8, '#b91c1c', 600)}
    ${txt(280, 276, 'Proof of work (1 shipped audited model) beats collecting another certificate.', 10.2, '#5f5b52', 600)}
  `, '#059669'),

  'fmva-guidelines': () => wrap('Institutional Excel Color-Coding & Tab Flow', `
    ${[
      ['BLUE FONT', 'Hardcoded inputs & assumptions', '#1d4ed8', '#dbeafe'],
      ['BLACK FONT', 'Same-sheet formulas & totals', '#111827', '#f1f5f9'],
      ['GREEN FONT', 'Cross-sheet formula links', '#047857', '#d1fae5']
    ].map(([lbl, d, col, bg], i) => {
      const x = 28 + i * 174;
      return `${box(x, 58, 158, 72, bg, col, 10, 1.8)}
              ${txt(x + 79, 88, lbl, 11, col, 700, 'middle', FONT_MONO)}
              ${txt(x + 79, 110, d, 9.2, '#334155', 500)}`;
    }).join('')}
    ${box(28, 158, 504, 96, '#fffbeb', '#b45309', 10)}
    ${txt(280, 182, 'CLEAN TAB ARCHITECTURE (LEFT → RIGHT)', 10.2, '#92400e', 700, 'middle', FONT_MONO)}
    ${['Cover', 'Exec Sum', 'Inputs', 'Schedules', '3-Stmt', 'Checks'].map((t, i) => {
      const x = 44 + i * 80;
      return `${box(x, 198, 68, 36, '#fff', '#d97706', 6)} ${txt(x + 34, 220, t, 9.2, '#78350f', 700)} ${i < 5 ? arrow(x + 68, 216, x + 78, 216, '#b45309') : ''}`;
    }).join('')}
  `, '#b45309'),

  'fmva-operational': () => wrap('Driver-Based Operational Model (CM1 & CM2)', `
    ${box(28, 74, 130, 146, '#dbeafe', '#1d4ed8', 10)}
    ${txt(93, 98, 'DRIVERS', 10.2, '#1e3a8a', 700, 'middle', FONT_MONO)}
    ${txt(93, 128, 'Orders / Units', 9.6, '#1e3a8a', 600)}
    ${txt(93, 152, 'Avg Price (ASP)', 9.6, '#1e3a8a', 600)}
    ${txt(93, 176, 'COGS / Unit', 9.6, '#1e3a8a', 600)}
    ${txt(93, 200, 'Shipping / Fee', 9.6, '#1e3a8a', 600)}
    ${arrow(158, 147, 196, 147, '#b45309')}
    ${box(200, 62, 166, 170, '#fff', '#b45309', 10, 1.8)}
    ${txt(283, 86, 'UNIT MARGIN WATERFALL', 9.4, '#92400e', 700, 'middle', FONT_MONO)}
    ${box(216, 100, 134, 30, '#f1f5f9', '#cbd5e1', 5)} ${txt(283, 119, 'Revenue = Units × ASP', 9.2, '#1e293b', 600, 'middle', FONT_MONO)}
    ${box(216, 140, 134, 30, '#fef3c7', '#f59e0b', 5)} ${txt(283, 159, 'CM1 = Rev − Direct COGS', 9.2, '#78350f', 700, 'middle', FONT_MONO)}
    ${box(216, 180, 134, 30, '#d1fae5', '#059669', 5)} ${txt(283, 199, 'CM2 = CM1 − Ship/CAC', 9.2, '#065f46', 700, 'middle', FONT_MONO)}
    ${arrow(366, 147, 404, 147, '#059669')}
    ${box(408, 74, 124, 146, '#ecfdf5', '#059669', 10)}
    ${txt(470, 98, 'SCHEDULES', 10, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(470, 130, 'Working Capital', 9.6, '#064e3b', 600)}
    ${txt(470, 156, 'CapEx & D&A', 9.6, '#064e3b', 600)}
    ${txt(470, 182, 'Headcount', 9.6, '#064e3b', 600)}
    ${txt(280, 266, 'Never hardcode “% of revenue” when you can model real volume × cost drivers.', 10.2, '#5f5b52', 500)}
  `, '#059669'),

  'fmva-3stmt': () => wrap('Dynamic 3-Statement Linking Engine', `
    ${box(28, 70, 148, 126, '#eef2ff', '#4338ca', 10)}
    ${txt(102, 96, 'INCOME STMT', 10.5, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(102, 126, 'Revenue → CM1/2', 9.5, '#334155', 500)}
    ${txt(102, 148, 'EBITDA − D&A', 9.5, '#334155', 500)}
    ${txt(102, 174, 'Net Income', 10, '#4338ca', 700, 'middle', FONT_MONO)}
    ${arrow(176, 168, 212, 114, '#059669')}
    ${arrow(176, 174, 382, 114, '#4338ca', '4 3')}
    ${box(216, 70, 148, 126, '#ecfdf5', '#059669', 10)}
    ${txt(290, 96, 'CASH FLOW STMT', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(290, 126, 'Net Income + D&A', 9.5, '#064e3b', 600)}
    ${txt(290, 148, 'Δ Working Cap', 9.5, '#064e3b', 600)}
    ${txt(290, 174, 'Ending Cash ↑', 10, '#059669', 700, 'middle', FONT_MONO)}
    ${arrow(364, 172, 386, 172, '#059669')}
    ${box(390, 70, 142, 126, '#fff7ed', '#d97706', 10)}
    ${txt(461, 96, 'BALANCE SHEET', 10.5, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(461, 126, 'Cash (from CFS)', 9.5, '#78350f', 600)}
    ${txt(461, 148, 'AR / Inv / AP / PPE', 9.2, '#78350f', 500)}
    ${txt(461, 174, 'Ret. Earnings', 9.8, '#b45309', 700, 'middle', FONT_MONO)}
    ${box(96, 222, 368, 44, '#1e1b4b', '#4338ca', 9)}
    ${txt(280, 249, 'CHECK:  Assets − (Liabilities + Equity) = 0.00  every period', 10.2, '#6ee7b7', 700, 'middle', FONT_MONO)}
  `, '#059669'),

  'fmva-audit': () => wrap('Automated Checks & Alerts Strip', `
    ${[
      ['Balance Sheet Check', 'A − (L + E) = 0.00', 'OK ✓', '#059669', '#ecfdf5'],
      ['Cash Flow Tie-Out', 'CFS Cash = BS Cash', 'OK ✓', '#059669', '#ecfdf5'],
      ['Negative Cash Alert', 'Min Cash < 0?', 'FLAG!', '#dc2626', '#fef2f2'],
      ['Runway Threshold', 'Runway < 6 months', 'WARN', '#d97706', '#fffbeb']
    ].map(([n, f, st, col, bg], i) => {
      const y = 56 + i * 52;
      return `${box(36, y, 488, 42, bg, col, 8)}
              ${txt(56, y + 25, n, 10.6, '#1b1a17', 700, 'start')}
              ${txt(312, y + 25, f, 9.8, '#475569', 600, 'middle', FONT_MONO)}
              ${box(436, y + 9, 72, 24, col, col, 12)}
              ${txt(472, y + 25, st, 9.2, '#fff', 700, 'middle', FONT_MONO)}`;
    }).join('')}
    ${txt(280, 276, 'Put a master =IF(MAX(ABS(checks))>0.01,"ERROR","OK") banner on row 1 of EVERY tab.', 9.8, '#5f5b52', 600)}
  `, '#b45309'),

  'fmva-forecast': () => wrap('Driver-Based Forecasting vs. Arbitrary %', `
    ${box(28, 66, 232, 174, '#fef2f2', '#dc2626', 10)}
    ${txt(144, 92, 'ARBITRARY GROWTH ×', 10, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(144, 132, 'Rev_t = Rev_(t-1) × 1.30', 9.6, '#7f1d1d', 600, 'middle', FONT_MONO)}
    ${txt(144, 162, '“We just grow 30% a year.”', 9.8, '#7f1d1d', 500)}
    ${txt(144, 196, 'Cannot defend in interviews!', 9.6, '#dc2626', 700)}
    ${box(296, 66, 236, 174, '#ecfdf5', '#059669', 10)}
    ${txt(414, 92, 'DRIVER PROJECTION ✓', 10, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(414, 126, 'Leads × Conv% × Price', 9.6, '#064e3b', 700, 'middle', FONT_MONO)}
    ${txt(414, 152, '− Churn × Active Base', 9.6, '#064e3b', 600, 'middle', FONT_MONO)}
    ${txt(414, 178, '+ Historical trend anchor', 9.6, '#047857', 500)}
    ${txt(414, 206, 'Defensible Base / Up / Down ↑', 9.6, '#059669', 700)}
    ${txt(280, 272, 'Founders trust models where every growth bump links to an operational lever.', 10.2, '#5f5b52', 500)}
  `, '#059669'),

  'fmva-scenarios': () => wrap('Best / Base / Worst + Two-Way Sensitivity', `
    ${box(28, 56, 224, 186, '#eef2ff', '#4338ca', 10)}
    ${txt(140, 82, 'SCENARIO SWITCH', 10.2, '#312e81', 700, 'middle', FONT_MONO)}
    ${box(48, 98, 184, 34, '#fff', '#4338ca', 7)} ${txt(140, 119, 'Toggle = 2 (Base Case)', 9.8, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(140, 156, '=CHOOSE(toggle,', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(140, 176, '  Best, Base, Worst)', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(140, 212, 'Updates entire workbook!', 9.6, '#059669', 700)}
    ${arrow(252, 148, 286, 148, '#b45309')}
    ${box(290, 56, 242, 186, '#fff', '#b45309', 10)}
    ${txt(411, 80, 'CM2% MATRIX (Price × CAC)', 9.6, '#92400e', 700, 'middle', FONT_MONO)}
    ${[
      ['', 'CAC $20', 'CAC $35', 'CAC $50'],
      ['$100', '34% ↑', '19%', '4% ↓'],
      ['$120', '42% ↑', '29%', '17%'],
      ['$140', '48% ↑', '37%', '26%']
    ].map((row, r) => row.map((cell, c) => {
      const x = 304 + c * 54;
      const y = 94 + r * 34;
      const bg = r === 0 || c === 0 ? '#f5f2eb' : (r === 2 && c === 2 ? '#fef3c7' : '#fff');
      return `${box(x, y, 50, 30, bg, '#e5dfd3', 4, 1)} ${txt(x + 25, y + 19, cell, 8.8, r === 0 || c === 0 ? '#475569' : '#1b1a17', r === 0 || c === 0 || (r === 2 && c === 2) ? 700 : 500, 'middle', FONT_MONO)}`;
    }).join('')).join('')}
    ${txt(280, 272, 'Two-way Excel Data Tables show instantly which lever moves runway the most.', 10.2, '#5f5b52', 500)}
  `, '#b45309'),

  'fmva-dashboard': () => wrap('1-Page Founder / Executive Dashboard Layout', `
    ${box(36, 48, 488, 224, '#fff', '#b45309', 12, 1.8)}
    ${['CASH RUNWAY\n14.2 mo', 'MONTHLY BURN\n$42k', 'CM2 MARGIN\n29% ↑', 'MODEL CHECK\nALL OK ✓'].map((k, i) => {
      const [a, b] = k.split('\n');
      const x = 52 + i * 116;
      const col = i === 3 ? '#059669' : '#b45309';
      return `${box(x, 62, 108, 46, i === 3 ? '#ecfdf5' : '#fffbeb', col, 7)}
              ${txt(x + 54, 80, a, 7.8, '#64748b', 700, 'middle', FONT_MONO)}
              ${txt(x + 54, 98, b, 11.5, col, 700, 'middle', FONT_MONO)}`;
    }).join('')}
    ${box(52, 120, 226, 136, '#faf8f4', '#e5dfd3', 8)}
    ${txt(165, 138, 'Cash Balance (12-mo Base vs Worst)', 9, '#334155', 700)}
    <polyline points="68,162 110,174 152,186 194,200 236,210 264,218" fill="none" stroke="#059669" stroke-width="2.4"/>
    <polyline points="68,162 110,188 152,208 194,226 236,242 264,248" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
    ${box(290, 120, 218, 136, '#faf8f4', '#e5dfd3', 8)}
    ${txt(399, 138, 'Top Sensitivity Levers (Runway Δ)', 9, '#334155', 700)}
    ${[['Pricing +10%', 112, '#059669'], ['AR Days −15', 86, '#0284c7'], ['CAC −20%', 68, '#b45309'], ['Churn −2%', 54, '#6d28d9']].map(([l, w, c], i) => {
      const y = 156 + i * 24;
      return `${txt(362, y + 12, l, 8.6, '#334155', 600, 'end')} <rect x="368" y="${y}" width="${w}" height="14" rx="3" fill="${c}"/>`;
    }).join('')}
  `, '#b45309'),

  'fmva-monthly-cf': () => wrap('Why Annual Profit ≠ Monthly Cash Survival', `
    ${box(32, 62, 496, 82, '#fff7ed', '#d97706', 10)}
    ${txt(280, 86, 'TIMING GAP (WORKING CAPITAL LAG)', 10.2, '#92400e', 700, 'middle', FONT_MONO)}
    ${['Month 1: Pay Parts\n(−$180k cash)', 'Month 2: Build/Ship\n(−$90k payroll)', 'Month 3: Invoice\n($0 cash yet!)', 'Month 4: Collect\n(+$320k cash)'].map((s, i) => {
      const x = 44 + i * 120;
      const [a, b] = s.split('\n');
      const col = i === 3 ? '#059669' : '#b45309';
      return `${box(x, 98, 112, 36, '#fff', col, 6)} ${txt(x + 56, 113, a, 7.8, col, 700)} ${txt(x + 56, 126, b, 7.8, '#475569', 600, 'middle', FONT_MONO)}`;
    }).join('')}
    ${box(32, 166, 496, 86, '#fef2f2', '#dc2626', 10)}
    ${txt(280, 194, 'Cash Conversion Cycle = DIO + DSO − DPO', 11.5, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(280, 222, 'Profitable on annual P&L can STILL hit $0 bank balance in Month 3!', 10.2, '#7f1d1d', 600)}
  `, '#dc2626'),

  'fmva-unit-econ': () => wrap('Startup Unit Economics Loop (CM1 → LTV:CAC)', `
    ${[
      ['CAC', 'Marketing + Sales ÷ New Customers', '#be123c', '#fff1f2'],
      ['CM1', 'Revenue − Direct COGS (product)', '#b45309', '#fffbeb'],
      ['CM2', 'CM1 − Shipping, Support, Pay Fees', '#0284c7', '#f0f9ff'],
      ['LTV', 'CM2 per mo ÷ Monthly Churn %', '#059669', '#ecfdf5']
    ].map(([k, d, col, bg], i) => {
      const y = 52 + i * 54;
      return `${box(36, y, 488, 44, bg, col, 9)}
              ${txt(76, y + 27, k, 12, col, 700, 'middle', FONT_MONO)}
              ${txt(504, y + 27, d, 10.2, '#334155', 600, 'end')}`;
    }).join('')}
    ${txt(280, 278, 'Healthy target benchmark: LTV : CAC ≥ 3×  and  CAC payback ≤ 12 months.', 10.2, '#065f46', 700)}
  `, '#059669'),

  'fmva-elective-map': () => wrap('2026 FMVA Strategic Elective Choice', `
    ${box(28, 60, 238, 180, '#ecfdf5', '#059669', 10)}
    ${txt(147, 86, 'PICK THESE 3 ELECTIVES ✓', 9.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(147, 122, '1. Monthly Cash Flow Model', 10, '#064e3b', 700)}
    ${txt(147, 148, '2. Startup / e-Comm Model', 10, '#064e3b', 700)}
    ${txt(147, 174, '3. Corporate Strategy OR', 10, '#064e3b', 700)}
    ${txt(147, 194, '   Finance Comms Skills', 9.8, '#047857', 600)}
    ${box(294, 60, 238, 180, '#fef2f2', '#dc2626', 10)}
    ${txt(413, 86, 'SKIP LOW-FIT ELECTIVES ×', 9.8, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(413, 126, '• Mining Valuation', 10, '#7f1d1d', 500)}
    ${txt(413, 152, '• Real Estate Modeling', 10, '#7f1d1d', 500)}
    ${txt(413, 178, '• Bank Valuation / Comps', 10, '#7f1d1d', 500)}
    ${txt(413, 204, '• Normalizing IS (IB/PE)', 10, '#7f1d1d', 500)}
    ${txt(280, 272, 'Align every hour spent to BizOps, Financial Analyst & Founder’s Office proof of work.', 10, '#5f5b52', 500)}
  `, '#059669'),

  'fmva-template-first': () => wrap('6-Step Template-First Execution Workflow', `
    ${[
      ['1', 'Pick 1 module', 'From the 7 Core + 3 Elective list'],
      ['2', 'Open finished .xlsx', 'BEFORE watching any video'],
      ['3', 'Audit architecture', 'Inputs → Schedules → 3-Stmt → Checks'],
      ['4', 'Watch on-demand', 'Only unfamiliar formulas / switches'],
      ['5', 'Port to flagship', 'Live Unit Econ & Cash Control Model'],
      ['6', 'Log talking points', 'Top lever, error checks, trade-offs']
    ].map(([n, t, d], i) => {
      const col = i < 3 ? '#b45309' : '#059669';
      const y = 44 + i * 40;
      return `<circle cx="56" cy="${y + 17}" r="13" fill="${col}"/>
              ${txt(56, y + 21, n, 10, '#fff', 700, 'middle', FONT_MONO)}
              ${box(82, y + 2, 444, 30, '#fff', '#e5dfd3', 6)}
              ${txt(98, y + 21, t, 10.2, col, 700, 'start')}
              ${txt(510, y + 21, d, 9.5, '#475569', 500, 'end')}`;
    }).join('')}
  `, '#059669')
};
