// ============================================================
// InstaStudy Interactive Card Simulators — Sizing Lab & FMVA
// 14 compact, swipe-safe labs (pure vanilla JS, zero deps).
// ============================================================

export const SIMS_MAP = {
  'sz-1':     { simId: 'sim-fermi-bound',   title: 'Try it: Fermi Bounds & Geometric Mean' },
  'sz-2':     { simId: 'sim-units-fast',    title: 'Try it: Lakh / Crore / M / B Converter' },
  'sz-3':     { simId: 'sim-mece-check',    title: 'Try it: MECE 100% Share Checker' },
  'sz-9':     { simId: 'sim-littles-law',   title: 'Try it: Little’s Law Queue Lab' },
  'sz-15':    { simId: 'sim-tdbu-gap',      title: 'Try it: Top-Down vs Bottom-Up Check' },
  'sz-20':    { simId: 'sim-retention',     title: 'Try it: Churn & Retention Curve' },
  'sz-22':    { simId: 'sim-payback-churn', title: 'Try it: Simple vs Real Payback' },
  'sz-23':    { simId: 'sim-breakeven',     title: 'Try it: Break-Even & Stay-Flat Acq' },
  'sz-25':    { simId: 'sim-pricing-elast', title: 'Try it: Price vs Volume Leverage' },
  'sz-26':    { simId: 'sim-discount-vol',  title: 'Try it: Discount Break-Even Volume' },
  'sz-27':    { simId: 'sim-saas-metrics',  title: 'Try it: SaaS NRR, GRR & Burn Lab' },
  'sz-30':    { simId: 'sim-cagr-72',       title: 'Try it: CAGR & Rule of 72' },
  'sz-34':    { simId: 'sim-capture-recap', title: 'Try it: Capture-Recapture & Owned TAM' },
  'fmva-3-1': { simId: 'sim-fmva-scenario', title: 'Try it: Bear / Base / Bull Stress Test' }
};

export const SIMS_PDF = {
  'sim-fermi-bound':   'Interactive lab: drag low/high Fermi bounds to compare geometric vs arithmetic mean and spread.',
  'sim-units-fast':    'Interactive lab: convert live across Lakhs, Crores, Millions, and Billions with anchor rules.',
  'sim-mece-check':    'Interactive lab: balance 3 segment shares to hit exact MECE 100% with gap/overlap diagnostics.',
  'sim-littles-law':   'Interactive lab: vary arrival rate lambda, stay time W, and peak factor for L = lambda * W.',
  'sim-tdbu-gap':      'Interactive lab: compare top-down vs bottom-up estimates against <=1.5x, 1.5-3x, and >3x rules.',
  'sim-retention':     'Interactive lab: tune monthly churn % to inspect avg lifetime 1/c and M6/M12/M24 survival.',
  'sim-payback-churn': 'Interactive lab: compare simple CAC payback vs churn-adjusted real payback months.',
  'sim-breakeven':     'Interactive lab: adjust fixed cost, CM/cust, active base, and churn for break-even & stay-flat acq.',
  'sim-pricing-elast': 'Interactive lab: test price % and volume % changes on revenue vs contribution margin delta.',
  'sim-discount-vol':  'Interactive lab: see volume multiplier m/(m-d) needed just to break even after a discount.',
  'sim-saas-metrics':  'Interactive lab: compute live SaaS NRR %, GRR %, Burn Multiple, and Magic Number.',
  'sim-cagr-72':       'Interactive lab: vary start value, growth %, and years to check Rule-of-72 doubling & FV.',
  'sim-capture-recap': 'Interactive lab: estimate total market N = n1*n2/m, missed accounts, and Owned TAM.',
  'sim-fmva-scenario': 'Interactive lab: switch Bear/Base/Bull and toggle price, churn, and CAC shocks for CM2, EBITDA & runway.'
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

const fmtInt = (n) => Math.round(n).toLocaleString('en-US');

function fmtUnit(n) {
  if (!Number.isFinite(n)) return '—';
  const a = Math.abs(n);
  if (a >= 1000) return Math.round(n).toLocaleString('en-US');
  if (a >= 100) return n.toFixed(1).replace(/\.0$/, '');
  if (a >= 1) return n.toFixed(2).replace(/\.?0+$/, '');
  if (a >= 0.01) return n.toFixed(3).replace(/\.?0+$/, '');
  if (a === 0) return '0';
  return n.toPrecision(2);
}

const fmtSignedPct = (n) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(1)}%`;

const FMVA_SCENARIOS = {
  bear: { label: 'Bear', price: 92,  vol: 820,  cogs: 34, ship: 14, cac: 220, churn: 6.5, netAdd: 25, opex: 32000, cash: 250000 },
  base: { label: 'Base', price: 100, vol: 1000, cogs: 32, ship: 13, cac: 200, churn: 4.0, netAdd: 50, opex: 32000, cash: 250000 },
  bull: { label: 'Bull', price: 108, vol: 1250, cogs: 30, ship: 12, cac: 160, churn: 2.8, netAdd: 80, opex: 36000, cash: 250000 }
};

export function renderSim(simId, cardId) {
  switch (simId) {
    case 'sim-fermi-bound':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Geom Mean</small><strong data-out="geo">300</strong></div>
          <div class="sim-kpi"><small>Arith Mean</small><strong data-out="arith">500</strong></div>
          <div class="sim-kpi"><small>Spread</small><strong data-out="spread">9.0×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Geom</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="geo" style="width:33%"></div></div><span class="sim-mini" data-out="geo-m">300</span></div>
          <div class="sim-bar-row"><span>Arith</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="arith" style="width:56%"></div></div><span class="sim-mini" data-out="arith-m">500</span></div>
        </div>
        <div class="sim-controls">
          ${slider('low', 'Low Bound', 10, 2000, 10, 100, '')}
          ${slider('high', 'High Bound', 50, 10000, 50, 900, '')}
        </div>
        <div class="sim-status warn" data-out="note">√(100 × 900) = 300. Geometric mean beats average on wide ranges!</div>`;

    case 'sim-units-fast':
      return `
        <div class="sim-kpis" style="grid-template-columns:repeat(2,minmax(0,1fr));">
          <div class="sim-kpi"><small>Lakhs (10⁵)</small><strong data-out="lakh">1,000</strong></div>
          <div class="sim-kpi accent"><small>Crores (10⁷)</small><strong data-out="crore">10</strong></div>
          <div class="sim-kpi"><small>Millions (10⁶)</small><strong data-out="million">100</strong></div>
          <div class="sim-kpi"><small>Billions (10⁹)</small><strong data-out="billion">0.1</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('val', 'Amount', 1, 500, 1, 10, '')}
          <div class="sim-toggle-row">
            <label>Input Unit:</label>
            <select data-sim-select="unit" class="sim-select">
              <option value="lakh">Lakh (10⁵)</option>
              <option value="crore" selected>Crore (10⁷)</option>
              <option value="million">Million (10⁶)</option>
              <option value="billion">Billion (10⁹)</option>
            </select>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">Anchor: 1 Cr = 10M = 100L · 1B = 100 Cr = 1,000M.</div>`;

    case 'sim-mece-check':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Sum</small><strong data-out="sum">100%</strong></div>
          <div class="sim-kpi"><small>Delta</small><strong data-out="delta">0%</strong></div>
          <div class="sim-kpi"><small>Status</small><strong data-out="state">MECE ✓</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Total</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="sum" style="width:100%"></div></div><span class="sim-mini" data-out="sum-m">100%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('s1', 'Segment A', 0, 100, 1, 45, '%')}
          ${slider('s2', 'Segment B', 0, 100, 1, 35, '%')}
          ${slider('s3', 'Segment C', 0, 100, 1, 20, '%')}
          <div class="sim-btn-row">
            <button type="button" class="sim-btn primary" data-sim-btn="mece-fix">Normalize to 100%</button>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">Exact 100% — mutually exclusive &amp; collectively exhaustive!</div>`;

    case 'sim-littles-law':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Inside (L)</small><strong data-out="lavg">30</strong></div>
          <div class="sim-kpi"><small>Peak Load</small><strong data-out="lpeak">54</strong></div>
          <div class="sim-kpi"><small>Turn / hr</small><strong data-out="turn">2.0×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Avg L</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="avg" style="width:30%"></div></div><span class="sim-mini" data-out="avg-m">30</span></div>
          <div class="sim-bar-row"><span>Peak</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="peak" style="width:54%"></div></div><span class="sim-mini" data-out="peak-m">54</span></div>
        </div>
        <div class="sim-controls">
          ${slider('lam', 'Arrivals λ/hr', 5, 200, 5, 60, '')}
          ${slider('stay', 'Stay W (hrs)', 0.1, 4, 0.1, 0.5, ' h')}
          ${slider('peak', 'Peak Factor', 1, 3.5, 0.1, 1.8, '×')}
        </div>
        <div class="sim-status ok" data-out="note">L = λ × W = 60 × 0.5 = 30 avg · 54 at peak (720/12h day).</div>`;

    case 'sim-tdbu-gap':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Hi / Lo</small><strong data-out="ratio">1.33×</strong></div>
          <div class="sim-kpi"><small>Geom Mid</small><strong data-out="mid">₹104 Cr</strong></div>
          <div class="sim-kpi"><small>Gate</small><strong data-out="gate">OK ✓</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Top-Dn</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="td" style="width:100%"></div></div><span class="sim-mini" data-out="td-m">120</span></div>
          <div class="sim-bar-row"><span>Bot-Up</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="bu" style="width:75%"></div></div><span class="sim-mini" data-out="bu-m">90</span></div>
        </div>
        <div class="sim-controls">
          ${slider('td', 'Top-Down (Cr)', 10, 500, 5, 120, '')}
          ${slider('bu', 'Bottom-Up (Cr)', 10, 500, 5, 90, '')}
        </div>
        <div class="sim-status ok" data-out="note">≤1.5× consistent · 1.5–3× revisit drivers · &gt;3× likely slip!</div>`;

    case 'sim-retention':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Avg Life</small><strong data-out="life">20.0 mo</strong></div>
          <div class="sim-kpi"><small>M12 Kept</small><strong data-out="r12">54%</strong></div>
          <div class="sim-kpi"><small>M24 Kept</small><strong data-out="r24">29%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Month 6</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="m6" style="width:74%"></div></div><span class="sim-mini" data-out="m6-m">74%</span></div>
          <div class="sim-bar-row"><span>Month 12</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="m12" style="width:54%"></div></div><span class="sim-mini" data-out="m12-m">54%</span></div>
          <div class="sim-bar-row"><span>Month 24</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="m24" style="width:29%"></div></div><span class="sim-mini" data-out="m24-m">29%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('churn', 'Mo Churn %', 1, 30, 0.5, 5, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Avg life = 1/c = 20.0 mo. Survival = (1 − c)ᵗ compounds fast.</div>`;

    case 'sim-payback-churn':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Simple Pay</small><strong data-out="simple">6.0 mo</strong></div>
          <div class="sim-kpi accent"><small>Real Pay</small><strong data-out="real">7.2 mo</strong></div>
          <div class="sim-kpi"><small>LTV (CM)</small><strong data-out="ltv">₹8,333</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Simple</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="simple" style="width:17%"></div></div><span class="sim-mini" data-out="simp-m">6.0m</span></div>
          <div class="sim-bar-row"><span>w/ Churn</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="real" style="width:20%"></div></div><span class="sim-mini" data-out="real-m">7.2m</span></div>
        </div>
        <div class="sim-controls">
          ${slider('cac', 'CAC (₹)', 500, 10000, 100, 3000, '')}
          ${slider('cm', 'Mo CM (₹)', 100, 2000, 50, 500, '')}
          ${slider('churn', 'Mo Churn %', 0.5, 25, 0.5, 6, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Churn adds +1.2 mo to real cohort payback vs naive CAC/CM.</div>`;

    case 'sim-breakeven':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Break-Even</small><strong data-out="be">1,000</strong></div>
          <div class="sim-kpi"><small>Stay-Flat</small><strong data-out="flat">40 /mo</strong></div>
          <div class="sim-kpi accent"><small>Net / mo</small><strong data-out="net">−₹1.0L</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Active</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="act" style="width:80%"></div></div><span class="sim-mini" data-out="act-m">800</span></div>
          <div class="sim-bar-row"><span>Target BE</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="be" style="width:100%"></div></div><span class="sim-mini" data-out="be-m">1000</span></div>
        </div>
        <div class="sim-controls">
          ${slider('fixed', 'Fixed (₹k/mo)', 100, 2000, 50, 500, 'k')}
          ${slider('cm', 'CM/cust (₹)', 100, 2500, 50, 500, '')}
          ${slider('active', 'Active Cust', 100, 5000, 50, 800, '')}
          ${slider('churn', 'Mo Churn %', 1, 20, 0.5, 5, '%')}
        </div>
        <div class="sim-status warn" data-out="note">Need +200 active cust to break even; 40/mo just replaces churn.</div>`;

    case 'sim-pricing-elast':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Revenue Δ</small><strong data-out="rev">+1.2%</strong></div>
          <div class="sim-kpi accent"><small>Contrib Δ</small><strong data-out="contrib">+7.3%</strong></div>
          <div class="sim-kpi"><small>Elasticity</small><strong data-out="elast">−0.80</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Rev Δ</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="rev" style="width:52%"></div></div><span class="sim-mini" data-out="rev-m">+1%</span></div>
          <div class="sim-bar-row"><span>CM Δ</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="cm" style="width:65%"></div></div><span class="sim-mini" data-out="cm-m">+7%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('dp', 'Price Δ %', -30, 30, 1, 10, '%')}
          ${slider('dv', 'Volume Δ %', -40, 40, 1, -8, '%')}
          ${slider('uc', 'Unit Cost %', 10, 85, 5, 40, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Higher price drops low-margin units and lifts total contribution!</div>`;

    case 'sim-discount-vol':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Vol Needed</small><strong data-out="mult">1.60×</strong></div>
          <div class="sim-kpi"><small>Extra Vol</small><strong data-out="extra">+60%</strong></div>
          <div class="sim-kpi"><small>New Margin</small><strong data-out="newm">25%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Base Mrgn</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="base" style="width:40%"></div></div><span class="sim-mini" data-out="base-m">40%</span></div>
          <div class="sim-bar-row"><span>After Disc</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="newm" style="width:25%"></div></div><span class="sim-mini" data-out="new-m">25%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('m', 'Gross Margin', 15, 85, 1, 40, '%')}
          ${slider('d', 'Discount %', 0, 40, 1, 15, '%')}
        </div>
        <div class="sim-status warn" data-out="note">Formula m/(m−d): 15% off a 40% margin needs +60% more units!</div>`;

    case 'sim-saas-metrics':
      return `
        <div class="sim-kpis" style="grid-template-columns:repeat(2,minmax(0,1fr));">
          <div class="sim-kpi accent"><small>NRR</small><strong data-out="nrr">120%</strong></div>
          <div class="sim-kpi"><small>GRR</small><strong data-out="grr">90%</strong></div>
          <div class="sim-kpi"><small>Burn Mult</small><strong data-out="bm">0.90×</strong></div>
          <div class="sim-kpi"><small>Magic #</small><strong data-out="magic">1.00×</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('arr', 'Start ARR ($M)', 1, 50, 1, 10, 'M')}
          ${slider('exp', 'Expansion ($M)', 0, 15, 0.2, 3, 'M')}
          ${slider('con', 'Contract ($M)', 0, 10, 0.2, 0.4, 'M')}
          ${slider('chn', 'Churn ($M)', 0, 10, 0.2, 0.6, 'M')}
          ${slider('sm', 'S&amp;M Spend ($M)', 0.5, 20, 0.5, 2, 'M')}
          ${slider('burn', 'Net Burn ($M)', 0.2, 20, 0.2, 1.8, 'M')}
        </div>
        <div class="sim-status ok" data-out="note">ΔARR +$2.0M · Elite NRR (≥110%), efficient burn (≤1.5×).</div>`;

    case 'sim-cagr-72':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Future Val</small><strong data-out="fv">₹40.5 L</strong></div>
          <div class="sim-kpi"><small>Double (72/g)</small><strong data-out="r72">4.8 yr</strong></div>
          <div class="sim-kpi"><small>Multiplier</small><strong data-out="mult">4.0×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Start</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="start" style="width:25%"></div></div><span class="sim-mini" data-out="st-m">10L</span></div>
          <div class="sim-bar-row"><span>Future</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="fv" style="width:100%"></div></div><span class="sim-mini" data-out="fv-m">40L</span></div>
        </div>
        <div class="sim-controls">
          ${slider('start', 'Start (₹L)', 1, 100, 1, 10, 'L')}
          ${slider('g', 'Growth %/yr', 1, 40, 0.5, 15, '%')}
          ${slider('yrs', 'Years (n)', 1, 30, 1, 10, ' yr')}
        </div>
        <div class="sim-status ok" data-out="note">Rule of 72: 4.8 yrs vs exact 5.0 yrs (4.05× in 10 yrs).</div>`;

    case 'sim-capture-recap':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Est Total N</small><strong data-out="n">2,000</strong></div>
          <div class="sim-kpi"><small>Missed</small><strong data-out="miss">1,360</strong></div>
          <div class="sim-kpi"><small>Owned TAM</small><strong data-out="tam">$25.0M</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Seen</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="seen" style="width:32%"></div></div><span class="sim-mini" data-out="seen-m">32%</span></div>
          <div class="sim-bar-row"><span>Missed</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="miss" style="width:68%"></div></div><span class="sim-mini" data-out="miss-m">68%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('n1', 'List 1 (n₁)', 100, 2000, 50, 400, '')}
          ${slider('n2', 'List 2 (n₂)', 100, 2000, 50, 300, '')}
          ${slider('m', 'Overlap (m)', 10, 300, 5, 60, '')}
          ${slider('icp', 'ICP Fit %', 10, 100, 5, 50, '%')}
          ${slider('acv', 'ACV ($k)', 5, 200, 5, 25, 'k')}
        </div>
        <div class="sim-status ok" data-out="note">N = n₁×n₂ / m = 2,000 accounts (640 seen, 1,360 hidden).</div>`;

    case 'sim-fmva-scenario':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>CM2 / mo</small><strong data-out="cm2">$37k (37%)</strong></div>
          <div class="sim-kpi accent"><small>EBITDA / mo</small><strong data-out="ebitda">+$5.0k</strong></div>
          <div class="sim-kpi"><small>Runway</small><strong data-out="runway">∞ Profit</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>CM2 %</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="cm2" style="width:37%"></div></div><span class="sim-mini" data-out="cm2-m">37%</span></div>
          <div class="sim-bar-row"><span>Cash Run</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="run" style="width:100%"></div></div><span class="sim-mini" data-out="run-m">∞</span></div>
        </div>
        <div class="sim-controls">
          <div class="sim-btn-row">
            <button type="button" class="sim-btn" data-sim-btn="bear">Bear</button>
            <button type="button" class="sim-btn primary" data-sim-btn="base">Base</button>
            <button type="button" class="sim-btn" data-sim-btn="bull">Bull</button>
          </div>
          <div class="sim-toggle-row" style="flex-direction:column; align-items:flex-start; gap:6px;">
            <label><input type="checkbox" data-sim-check="s-price" /> Price stress (−10% ASP)</label>
            <label><input type="checkbox" data-sim-check="s-churn" /> Churn stress (+3.0 pts/mo)</label>
            <label><input type="checkbox" data-sim-check="s-cac" /> CAC stress (+35% per acq)</label>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">Base · $100k rev · $32k OpEx · $250k cash reserve.</div>`;

    default:
      return null;
  }
}

export function updateSim(simId, el, h) {
  const { getNum, getSel, getChk, setOut, setNoteClass, setBar, stateMap } = h;

  switch (simId) {
    case 'sim-fermi-bound': {
      const a = getNum('low', 100);
      const b = getNum('high', 900);
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const geo = Math.sqrt(lo * hi);
      const arith = (lo + hi) / 2;
      const spread = hi / Math.max(lo, 1);
      setOut('geo', fmtInt(geo));
      setOut('arith', fmtInt(arith));
      setOut('spread', `${spread.toFixed(1)}×`);
      setOut('geo-m', fmtInt(geo));
      setOut('arith-m', fmtInt(arith));
      setBar('geo', (geo / Math.max(hi, 1)) * 100, 'green');
      setBar('arith', (arith / Math.max(hi, 1)) * 100, 'amber');
      const swap = a > b ? ' (swapped low/high)' : '';
      if (spread <= 3) {
        setOut('note', `Tight bracket${swap}: √(${lo}×${hi}) = ${fmtInt(geo)}. Ready to cite.`);
        setNoteClass('ok');
      } else if (spread <= 10) {
        setOut('note', `Wide ${spread.toFixed(1)}× spread${swap}: geom ${fmtInt(geo)} vs arith ${fmtInt(arith)}.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Huge ${spread.toFixed(1)}× gap${swap} — split this driver into sub-factors!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-units-fast': {
      const val = getNum('val', 10);
      const unit = getSel('unit', 'crore');
      const factor = { lakh: 1e5, crore: 1e7, million: 1e6, billion: 1e9 }[unit] || 1e7;
      const raw = val * factor;
      setOut('lakh', fmtUnit(raw / 1e5));
      setOut('crore', fmtUnit(raw / 1e7));
      setOut('million', fmtUnit(raw / 1e6));
      setOut('billion', fmtUnit(raw / 1e9));
      const hints = {
        lakh: '100 Lakhs = 1 Crore = 10 Million.',
        crore: '1 Crore = 10 Million = 100 Lakhs.',
        million: '10 Million = 1 Crore · 1,000 Million = 1 Billion.',
        billion: '1 Billion = 100 Crores = 1,000 Million.'
      };
      setOut('note', `Anchor: ${hints[unit] || hints.crore}`);
      setNoteClass('ok');
      return true;
    }

    case 'sim-mece-check': {
      const s1 = getNum('s1', 45);
      const s2 = getNum('s2', 35);
      const s3 = getNum('s3', 20);
      const sum = s1 + s2 + s3;
      const diff = sum - 100;
      setOut('sum', `${sum}%`);
      setOut('sum-m', `${sum}%`);
      setOut('delta', diff === 0 ? '0%' : (diff > 0 ? `+${diff}%` : `${diff}%`));
      if (diff === 0) {
        setOut('state', 'MECE ✓');
        setBar('sum', 100, 'green');
        setOut('note', 'Exact 100% — mutually exclusive & collectively exhaustive!');
        setNoteClass('ok');
      } else if (diff < 0) {
        setOut('state', 'GAP');
        setBar('sum', sum, 'amber');
        setOut('note', `Gap of ${-diff}% missing — add an "Other" bucket or check definitions.`);
        setNoteClass('warn');
      } else {
        setOut('state', 'OVERLAP');
        setBar('sum', 100, 'red');
        setOut('note', `Overlap of +${diff}% double-counted — make segments mutually exclusive!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-littles-law': {
      const lam = getNum('lam', 60);
      const stay = getNum('stay', 0.5);
      const peakF = getNum('peak', 1.8);
      const L = lam * stay;
      const Lp = L * peakF;
      const turn = 1 / Math.max(stay, 0.05);
      const scale = Math.max(100, Lp * 1.1);
      setOut('lavg', L < 10 ? L.toFixed(1) : fmtInt(L));
      setOut('lpeak', Lp < 10 ? Lp.toFixed(1) : fmtInt(Lp));
      setOut('turn', `${turn.toFixed(1)}×`);
      setOut('avg-m', L < 10 ? L.toFixed(1) : fmtInt(L));
      setOut('peak-m', Lp < 10 ? Lp.toFixed(1) : fmtInt(Lp));
      setBar('avg', (L / scale) * 100, 'teal');
      setBar('peak', (Lp / scale) * 100, peakF >= 2.5 ? 'red' : peakF >= 1.8 ? 'amber' : 'green');
      setOut('note', `L = λ×W = ${lam}×${stay} = ${L.toFixed(1)} avg · ${Lp.toFixed(1)} peak (${fmtInt(lam * 12)}/12h).`);
      setNoteClass(peakF >= 2.5 ? 'bad' : peakF >= 1.8 ? 'warn' : 'ok');
      return true;
    }

    case 'sim-tdbu-gap': {
      const td = getNum('td', 120);
      const bu = getNum('bu', 90);
      const hi = Math.max(td, bu);
      const lo = Math.max(Math.min(td, bu), 1);
      const ratio = hi / lo;
      const mid = Math.sqrt(td * bu);
      setOut('ratio', `${ratio.toFixed(2)}×`);
      setOut('mid', `₹${fmtInt(mid)} Cr`);
      setOut('td-m', fmtInt(td));
      setOut('bu-m', fmtInt(bu));
      setBar('td', (td / hi) * 100, 'teal');
      setBar('bu', (bu / hi) * 100, ratio <= 1.5 ? 'green' : ratio <= 3 ? 'amber' : 'red');
      if (ratio <= 1.5) {
        setOut('gate', 'OK ✓');
        setOut('note', `Ratio ${ratio.toFixed(2)}× ≤ 1.5× — top-down & bottom-up agree!`);
        setNoteClass('ok');
      } else if (ratio <= 3) {
        setOut('gate', 'REVISIT');
        setOut('note', `Ratio ${ratio.toFixed(2)}× (1.5–3×) — revisit segment & adoption rates.`);
        setNoteClass('warn');
      } else {
        setOut('gate', 'SLIP!');
        setOut('note', `Ratio ${ratio.toFixed(2)}× > 3× — likely missing factor or unit mismatch!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-retention': {
      const churn = getNum('churn', 5);
      const c = churn / 100;
      const life = 1 / Math.max(c, 0.001);
      const r6 = Math.pow(1 - c, 6) * 100;
      const r12 = Math.pow(1 - c, 12) * 100;
      const r24 = Math.pow(1 - c, 24) * 100;
      setOut('life', `${life.toFixed(1)} mo`);
      setOut('r12', `${Math.round(r12)}%`);
      setOut('r24', `${Math.round(r24)}%`);
      setOut('m6-m', `${Math.round(r6)}%`);
      setOut('m12-m', `${Math.round(r12)}%`);
      setOut('m24-m', `${Math.round(r24)}%`);
      setBar('m6', r6, r6 >= 60 ? 'teal' : 'amber');
      setBar('m12', r12, r12 >= 50 ? 'green' : r12 >= 25 ? 'amber' : 'red');
      setBar('m24', r24, r24 >= 30 ? 'green' : r24 >= 12 ? 'amber' : 'red');
      if (churn <= 5) {
        setOut('note', `Strong retention: avg life 1/c = ${life.toFixed(1)} mo · ${Math.round(r12)}% left at M12.`);
        setNoteClass('ok');
      } else if (churn <= 10) {
        setOut('note', `Moderate leak: ${Math.round(100 - r12)}% gone in Year 1 (avg life ${life.toFixed(1)} mo).`);
        setNoteClass('warn');
      } else {
        setOut('note', `Leaky bucket! Only ${Math.round(r12)}% survive M12 (${Math.round(r24)}% at M24).`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-payback-churn': {
      const cac = getNum('cac', 3000);
      const cm = getNum('cm', 500);
      const churn = getNum('churn', 6);
      const c = churn / 100;
      const simple = cac / Math.max(cm, 1);
      const ltv = cm / Math.max(c, 0.001);
      const never = cac * c >= cm;
      const real = never ? Infinity : Math.log(1 - (cac * c) / cm) / Math.log(1 - c);
      setOut('simple', `${simple.toFixed(1)} mo`);
      setOut('real', never ? '∞ NEVER' : `${real.toFixed(1)} mo`);
      setOut('ltv', `₹${fmtInt(ltv)}`);
      setOut('simp-m', `${simple.toFixed(1)}m`);
      setOut('real-m', never ? '∞' : `${real.toFixed(1)}m`);
      setBar('simple', (simple / 36) * 100, 'teal');
      setBar('real', never ? 100 : (real / 36) * 100, never || real > 24 ? 'red' : real > 12 ? 'amber' : 'green');
      if (never) {
        setOut('note', `CAC (₹${fmtInt(cac)}) ≥ LTV (₹${fmtInt(ltv)}) — churn kills payback forever!`);
        setNoteClass('bad');
      } else {
        const extra = real - simple;
        setOut('note', `Churn adds +${extra.toFixed(1)} mo vs naive CAC/CM (LTV:CAC ${(ltv / cac).toFixed(1)}×).`);
        setNoteClass(real > 24 ? 'bad' : real > 12 ? 'warn' : 'ok');
      }
      return true;
    }

    case 'sim-breakeven': {
      const fixed = getNum('fixed', 500) * 1000;
      const cm = getNum('cm', 500);
      const active = getNum('active', 800);
      const churn = getNum('churn', 5);
      const be = Math.ceil(fixed / Math.max(cm, 1));
      const flat = Math.ceil(active * (churn / 100));
      const net = active * cm - fixed;
      const gap = be - active;
      const scale = Math.max(active, be, 1);
      setOut('be', fmtInt(be));
      setOut('flat', `${fmtInt(flat)} /mo`);
      setOut('net', `${net >= 0 ? '+' : '−'}₹${(Math.abs(net) / 1e5).toFixed(1)}L`);
      setOut('act-m', fmtInt(active));
      setOut('be-m', fmtInt(be));
      setBar('act', (active / scale) * 100, net >= 0 ? 'green' : active >= be * 0.8 ? 'amber' : 'red');
      setBar('be', (be / scale) * 100, 'teal');
      if (net >= 0) {
        setOut('note', `Above BE by +${fmtInt(-gap)} cust. Acquire ${fmtInt(flat)}/mo just to stay flat.`);
        setNoteClass('ok');
      } else {
        setOut('note', `Need +${fmtInt(gap)} active cust to break even; ${fmtInt(flat)}/mo replaces churn.`);
        setNoteClass(active >= be * 0.8 ? 'warn' : 'bad');
      }
      return true;
    }

    case 'sim-pricing-elast': {
      const dp = getNum('dp', 10);
      const dv = getNum('dv', -8);
      const uc = getNum('uc', 40) / 100;
      const p = 1 + dp / 100;
      const v = 1 + dv / 100;
      const revDelta = (p * v - 1) * 100;
      const cm0 = Math.max(1 - uc, 0.01);
      const cm1 = p - uc;
      const cmDelta = ((cm1 * v) / cm0 - 1) * 100;
      const elast = dp === 0 ? '—' : `${(dv / dp).toFixed(2)}`;
      setOut('rev', fmtSignedPct(revDelta));
      setOut('contrib', fmtSignedPct(cmDelta));
      setOut('elast', elast);
      setOut('rev-m', `${revDelta >= 0 ? '+' : '−'}${Math.abs(Math.round(revDelta))}%`);
      setOut('cm-m', `${cmDelta >= 0 ? '+' : '−'}${Math.abs(Math.round(cmDelta))}%`);
      setBar('rev', 50 + revDelta, revDelta >= 0 ? 'teal' : 'amber');
      setBar('cm', 50 + cmDelta, cmDelta >= 0 ? 'green' : 'red');
      if (cmDelta >= 0 && cmDelta > revDelta) {
        setOut('note', `Margin leverage: CM beats revenue by +${(cmDelta - revDelta).toFixed(1)} pts!`);
        setNoteClass('ok');
      } else if (cmDelta >= 0) {
        setOut('note', `Positive contribution (${fmtSignedPct(cmDelta)}), modest margin leverage.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Contribution falls ${fmtSignedPct(cmDelta)} — price/volume mix hurts profit!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-discount-vol': {
      const m = getNum('m', 40);
      const d = getNum('d', 15);
      const newM = m - d;
      setOut('newm', `${newM}%`);
      setOut('base-m', `${m}%`);
      setOut('new-m', `${newM}%`);
      setBar('base', m, 'teal');
      setBar('newm', Math.max(0, newM), newM <= 0 ? 'red' : m / newM >= 1.5 ? 'amber' : 'green');
      if (newM <= 0) {
        setOut('mult', '∞ NEVER');
        setOut('extra', 'LOSS/UNIT');
        setOut('note', `Discount (${d}%) wipes out ${m}% margin — every extra unit loses cash!`);
        setNoteClass('bad');
      } else {
        const mult = m / newM;
        const extra = (mult - 1) * 100;
        setOut('mult', `${mult.toFixed(2)}×`);
        setOut('extra', `+${Math.round(extra)}%`);
        setOut('note', `m/(m−d) = ${m}/${newM}: ${d}% off needs ${mult.toFixed(2)}× (+${Math.round(extra)}%) volume to break even!`);
        setNoteClass(mult >= 2.5 ? 'bad' : mult >= 1.5 ? 'warn' : 'ok');
      }
      return true;
    }

    case 'sim-saas-metrics': {
      const arr = getNum('arr', 10);
      const exp = getNum('exp', 3);
      const con = getNum('con', 0.4);
      const chn = getNum('chn', 0.6);
      const sm = getNum('sm', 2);
      const burn = getNum('burn', 1.8);
      const netNew = exp - con - chn;
      const nrr = ((arr + netNew) / Math.max(arr, 0.1)) * 100;
      const grr = Math.max(0, ((arr - con - chn) / Math.max(arr, 0.1)) * 100);
      const bm = netNew > 0 ? burn / netNew : Infinity;
      const magic = netNew / Math.max(sm, 0.1);
      setOut('nrr', `${Math.round(nrr)}%`);
      setOut('grr', `${Math.round(grr)}%`);
      setOut('bm', Number.isFinite(bm) ? `${bm.toFixed(2)}×` : '∞');
      setOut('magic', `${magic.toFixed(2)}×`);
      const sign = netNew >= 0 ? '+' : '−';
      if (nrr >= 110 && grr >= 88 && bm <= 1.5 && magic >= 0.75) {
        setOut('note', `ΔARR ${sign}$${Math.abs(netNew).toFixed(1)}M · Elite NRR (≥110%) & efficient burn (≤1.5×).`);
        setNoteClass('ok');
      } else if (netNew > 0 && nrr >= 95 && bm <= 2.5) {
        setOut('note', `ΔARR ${sign}$${Math.abs(netNew).toFixed(1)}M · Solid base; push Magic # ≥0.75× or trim burn.`);
        setNoteClass('warn');
      } else {
        setOut('note', `ΔARR ${sign}$${Math.abs(netNew).toFixed(1)}M · Fix churn/contraction or cut burn before scaling!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-cagr-72': {
      const start = getNum('start', 10);
      const g = getNum('g', 15);
      const yrs = getNum('yrs', 10);
      const mult = Math.pow(1 + g / 100, yrs);
      const fv = start * mult;
      const r72 = 72 / Math.max(g, 0.5);
      const exactD = Math.log(2) / Math.log(1 + g / 100);
      const fmtVal = (v) => v >= 100 ? `₹${(v / 100).toFixed(2)} Cr` : `₹${v.toFixed(1)} L`;
      setOut('fv', fmtVal(fv));
      setOut('r72', `${r72.toFixed(1)} yr`);
      setOut('mult', `${mult.toFixed(1)}×`);
      setOut('st-m', `${fmtInt(start)}L`);
      setOut('fv-m', fv >= 100 ? `${(fv / 100).toFixed(1)}Cr` : `${fmtInt(fv)}L`);
      setBar('start', (1 / Math.max(mult, 1)) * 100, 'teal');
      setBar('fv', 100, mult >= 4 ? 'green' : 'amber');
      setOut('note', `Rule of 72: ${r72.toFixed(1)} yrs vs exact ${exactD.toFixed(1)} yrs (${mult.toFixed(2)}× in ${yrs} yrs).`);
      setNoteClass(mult >= 3 ? 'ok' : 'warn');
      return true;
    }

    case 'sim-capture-recap': {
      const n1 = getNum('n1', 400);
      const n2 = getNum('n2', 300);
      const mRaw = getNum('m', 60);
      const icp = getNum('icp', 50) / 100;
      const acv = getNum('acv', 25);
      const mMax = Math.min(n1, n2);
      const m = Math.min(Math.max(mRaw, 1), mMax);
      const N = Math.round((n1 * n2) / m);
      const seen = n1 + n2 - m;
      const miss = Math.max(0, N - seen);
      const seenPct = (seen / Math.max(N, 1)) * 100;
      const missPct = Math.max(0, 100 - seenPct);
      const tamK = N * icp * acv;
      const tamStr = tamK >= 1000 ? `$${(tamK / 1000).toFixed(1)}M` : `$${fmtInt(tamK)}k`;
      setOut('n', fmtInt(N));
      setOut('miss', fmtInt(miss));
      setOut('tam', tamStr);
      setOut('seen-m', `${Math.round(seenPct)}%`);
      setOut('miss-m', `${Math.round(missPct)}%`);
      setBar('seen', seenPct, 'teal');
      setBar('miss', missPct, missPct > 60 ? 'amber' : 'green');
      const clampMsg = mRaw > mMax ? ` (m capped at ${mMax})` : '';
      if (m < 20) {
        setOut('note', `Low overlap (m=${m})${clampMsg} — noisy N estimate; sample more accounts.`);
        setNoteClass('warn');
      } else {
        setOut('note', `N = ${n1}×${n2}/${m} = ${fmtInt(N)}${clampMsg} (${fmtInt(seen)} seen, ${fmtInt(miss)} missed).`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-fmva-scenario': {
      let st = stateMap.get(el);
      if (!st) { st = { scen: 'base' }; stateMap.set(el, st); }
      const sc = FMVA_SCENARIOS[st.scen] || FMVA_SCENARIOS.base;
      const sPrice = getChk('s-price');
      const sChurn = getChk('s-churn');
      const sCac = getChk('s-cac');
      const price = sc.price * (sPrice ? 0.9 : 1);
      const churn = sc.churn + (sChurn ? 3.0 : 0);
      const cac = sc.cac * (sCac ? 1.35 : 1);
      const rev = sc.vol * price;
      const acq = Math.round(sc.vol * (churn / 100) + sc.netAdd);
      const cm2 = rev - sc.vol * sc.cogs - sc.vol * sc.ship - acq * cac;
      const cm2Pct = (cm2 / Math.max(rev, 1)) * 100;
      const ebitda = cm2 - sc.opex;
      const runway = ebitda >= 0 ? Infinity : sc.cash / (-ebitda);

      el.querySelectorAll('[data-sim-btn]').forEach((btn) => {
        btn.classList.toggle('primary', btn.getAttribute('data-sim-btn') === st.scen);
      });

      const cm2k = cm2 / 1000;
      const ebk = ebitda / 1000;
      setOut('cm2', `${cm2k >= 0 ? '' : '−'}$${Math.abs(cm2k).toFixed(0)}k (${Math.round(cm2Pct)}%)`);
      setOut('ebitda', `${ebk >= 0 ? '+' : '−'}$${Math.abs(ebk).toFixed(1)}k`);
      setOut('runway', Number.isFinite(runway) ? `${runway.toFixed(1)} mo` : '∞ Profit');
      setOut('cm2-m', `${Math.round(cm2Pct)}%`);
      setOut('run-m', Number.isFinite(runway) ? `${Math.round(runway)}m` : '∞');
      setBar('cm2', Math.max(0, cm2Pct), cm2Pct >= 30 ? 'green' : cm2Pct >= 15 ? 'amber' : 'red');
      setBar('run', Number.isFinite(runway) ? (runway / 36) * 100 : 100, !Number.isFinite(runway) || runway >= 18 ? 'teal' : runway >= 12 ? 'amber' : 'red');

      const shocks = [sPrice ? '−10% P' : '', sChurn ? '+3% Chn' : '', sCac ? '+35% CAC' : ''].filter(Boolean);
      const shockTxt = shocks.length ? ` + [${shocks.join(', ')}]` : '';
      if (!Number.isFinite(runway)) {
        setOut('note', `${sc.label}${shockTxt} · $${(rev / 1000).toFixed(0)}k rev · Cash-positive vs $${sc.opex / 1000}k OpEx.`);
        setNoteClass('ok');
      } else if (runway >= 12) {
        setOut('note', `${sc.label}${shockTxt} · Burning $${Math.abs(ebk).toFixed(1)}k/mo on $250k cash → ${runway.toFixed(1)} mo runway.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Cash alert! ${sc.label}${shockTxt} cuts runway to ${runway.toFixed(1)} mo (<12 mo danger!).`);
        setNoteClass('bad');
      }
      return true;
    }

    default:
      return false;
  }
}

export function clickSim(simId, el, btnAction, h) {
  if (simId === 'sim-mece-check' && btnAction === 'mece-fix') {
    const keys = ['s1', 's2', 's3'];
    const vals = keys.map((k) => Number(el.querySelector(`[data-sim-input="${k}"]`)?.value ?? 0));
    const total = vals[0] + vals[1] + vals[2];
    const next = total <= 0
      ? [34, 33, 33]
      : vals.map((v) => Math.round((v / total) * 100));
    next[0] += 100 - (next[0] + next[1] + next[2]);
    keys.forEach((k, i) => {
      const inp = el.querySelector(`[data-sim-input="${k}"]`);
      if (inp) inp.value = String(Math.max(0, Math.min(100, next[i])));
      const lbl = el.querySelector(`[data-sim-val="${k}"]`);
      if (lbl && inp) lbl.textContent = `${inp.value}%`;
    });
    updateSim(simId, el, h);
    return true;
  }

  if (simId === 'sim-fmva-scenario' && (btnAction === 'bear' || btnAction === 'base' || btnAction === 'bull')) {
    h.stateMap.set(el, { scen: btnAction });
    updateSim(simId, el, h);
    return true;
  }

  return false;
}
