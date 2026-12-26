// ============================================================
// InstaStudy Interactive Card Simulators (78 labs across 10 tracks)
// Pure vanilla JS, zero dependencies, instant live feedback.
// ============================================================
import { SIMS_MAP as BE_PE_MAP, SIMS_PDF as BE_PE_PDF, renderSim as renderBePe, updateSim as updateBePe, clickSim as clickBePe } from './sim-backend-prompt.js';
import { SIMS_MAP as P2P_SQL_MAP, SIMS_PDF as P2P_SQL_PDF, renderSim as renderP2pSql, updateSim as updateP2pSql, clickSim as clickP2pSql } from './sim-p2p-sql.js';
import { SIMS_MAP as SZ_FMVA_MAP, SIMS_PDF as SZ_FMVA_PDF, renderSim as renderSzFmva, updateSim as updateSzFmva, clickSim as clickSzFmva } from './sim-sizing-fmva.js';
import { SIMS_MAP as LIFE_INNER_MAP, SIMS_PDF as LIFE_INNER_PDF, renderSim as renderLifeInner, updateSim as updateLifeInner, clickSim as clickLifeInner } from './sim-life-inner.js';
import { SIMS_MAP as MONEY_MAP, SIMS_PDF as MONEY_PDF, renderSim as renderMoney, updateSim as updateMoney, clickSim as clickMoney } from './sim-money.js';
import { SIMS_MAP as MKT_MAP, SIMS_PDF as MKT_PDF, renderSim as renderMkt, updateSim as updateMkt, clickSim as clickMkt } from './sim-marketing.js';

export const CARD_SIMS = {
  'sz-11':  { simId: 'sim-tam-sam-som', title: 'Try it: Live TAM → SAM → SOM Filter' },
  'sz-21':  { simId: 'sim-unit-econ',   title: 'Try it: Unit Economics & LTV:CAC Sandbox' },
  'sz-32':  { simId: 'sim-survey-moe',  title: 'Try it: Survey Sample Size & Intent Lab' },
  'fmva-2-1': { simId: 'sim-cm-waterfall', title: 'Try it: CM1 / CM2 Margin Leak Finder' },
  'fmva-4-1': { simId: 'sim-ccc-runway',   title: 'Try it: Cash Conversion Cycle & Cash Tied Up' },
  'p2p-1-3':  { simId: 'sim-kv-vram',      title: 'Try it: RTX 5060 (8 GB) VRAM & KV Budget' },
  'p2p-3-1':  { simId: 'sim-pp-vs-tp',     title: 'Try it: Pipeline vs. Tensor Hop Latency' },
  'be-2-3':   { simId: 'sim-rate-limit',   title: 'Try it: Rate Limiter Burst Simulator' },
  'pe-5-3':   { simId: 'sim-prompt-cache', title: 'Try it: Prompt Caching Cost Calculator' },
  'life-2':   { simId: 'sim-prisoner',     title: 'Try it: Prisoner’s Dilemma (Repeated Game)' },
  'life-41':  { simId: 'sim-asymmetric',   title: 'Try it: Asymmetric Risk & EV Lab' },
  'life-43':  { simId: 'sim-compound',     title: 'Try it: Compound Interest Curve' },
  'sql-18':   { simId: 'sim-sql-pipeline', title: 'Try it: Big-Company Date → Type → Identity Pipeline' },
  ...BE_PE_MAP,
  ...P2P_SQL_MAP,
  ...SZ_FMVA_MAP,
  ...LIFE_INNER_MAP,
  ...MONEY_MAP,
  ...MKT_MAP
};

export const SIM_PDF_SUMMARY = {
  'sim-tam-sam-som': 'Interactive lab: tune Geo %, Segment %, Fit % and Capacity Cap to see live TAM -> SAM -> SOM.',
  'sim-unit-econ':   'Interactive lab: adjust ARPU, CM%, Churn% and Loaded CAC to compute LTV, LTV:CAC, and Payback.',
  'sim-survey-moe':  'Interactive lab: change sample size n, top/2nd box %, awareness and availability for +/-MoE & triers.',
  'sim-cm-waterfall':'Interactive lab: adjust ASP, COGS, Shipping/Fees and CAC/order to spot CM1 vs CM2 leaks.',
  'sim-ccc-runway':  'Interactive lab: vary DIO, DSO, DPO and monthly spend to see CCC = DIO+DSO-DPO and cash tied up.',
  'sim-kv-vram':     'Interactive lab: size weights + KV cache against RTX 5060 8 GB VRAM across quant, GQA, context S, batch B.',
  'sim-pp-vs-tp':    'Interactive lab: compare Tensor (2 All-Reduce/layer) vs Pipeline (1 hop/stage) ms/token across RTT ping.',
  'sim-rate-limit':  'Interactive lab: burst requests across 1 vs 4 servers comparing In-Memory RAM vs Shared Redis (429s).',
  'sim-prompt-cache':'Interactive lab: estimate monthly savings from static-first prefix caching vs a line-1 cache-buster.',
  'sim-prisoner':    'Interactive lab: play repeated Prisoner’s Dilemma rounds against Tit-for-Tat or Always Defect.',
  'sim-asymmetric':  'Interactive lab: test downside loss, upside gain and win odds for EV & convex vs fragile payoff.',
  'sim-compound':    'Interactive lab: vary monthly deposit, annual return % and years to see pure compounding growth.',
  'sim-sql-pipeline':'Interactive lab: toggle SARGable Date pruning, Type narrowing & Identity dedupe across 1B raw rows.',
  ...BE_PE_PDF,
  ...P2P_SQL_PDF,
  ...SZ_FMVA_PDF,
  ...LIFE_INNER_PDF,
  ...MONEY_PDF,
  ...MKT_PDF
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

export function renderSimulatorMarkup(simId, cardId) {
  let body = '';

  switch (simId) {
    case 'sim-tam-sam-som':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>TAM</small><strong data-out="tam">₹16,800 Cr</strong></div>
          <div class="sim-kpi"><small>SAM</small><strong data-out="sam">₹101 Cr</strong></div>
          <div class="sim-kpi accent"><small>SOM</small><strong data-out="som">₹2.0 Cr</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>SAM % of TAM</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="sam" style="width:12%"></div></div></div>
          <div class="sim-bar-row"><span>Cap vs Dem</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="som" style="width:20%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('seg', 'Segment %', 5, 60, 1, 25, '%')}
          ${slider('geo', 'Catchment %', 2, 40, 1, 8, '%')}
          ${slider('fit', 'Cuisine Fit %', 10, 70, 5, 30, '%')}
          ${slider('share', 'Target Share %', 1, 15, 0.5, 4, '%')}
          ${slider('cap', 'Capacity Cap (Cr)', 0.5, 10, 0.5, 2, ' Cr')}
        </div>
        <div class="sim-status" data-out="note">Capped by physical capacity (₹2.0 Cr &lt; ₹4.0 Cr demand).</div>`;
      break;

    case 'sim-unit-econ':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>LTV (CM)</small><strong data-out="ltv">₹7,500</strong></div>
          <div class="sim-kpi accent"><small>LTV : CAC</small><strong data-out="ratio">3.0×</strong></div>
          <div class="sim-kpi"><small>Payback</small><strong data-out="pay">5.6 mo</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('arpu', 'ARPU (₹/mo)', 200, 2000, 50, 750, '')}
          ${slider('cm', 'CM Margin %', 20, 85, 1, 60, '%')}
          ${slider('churn', 'Mo Churn %', 2, 20, 0.5, 6, '%')}
          ${slider('cac', 'Loaded CAC (₹)', 500, 6000, 100, 2500, '')}
        </div>
        <div class="sim-status ok" data-out="note">₹450/mo CM · 48% left at M12 · Healthy ≥3× ratio.</div>`;
      break;

    case 'sim-survey-moe':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>MoE (95%)</small><strong data-out="moe">±4.4 pts</strong></div>
          <div class="sim-kpi"><small>Real Intent</small><strong data-out="intent">14.0%</strong></div>
          <div class="sim-kpi accent"><small>Triers / 1L</small><strong data-out="triers">2,800</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('n', 'Sample Size (n)', 100, 2000, 50, 500, '')}
          ${slider('top', 'Definitely %', 0, 50, 1, 12, '%')}
          ${slider('sec', 'Probably %', 0, 50, 1, 20, '%')}
          ${slider('aware', 'Aware %', 10, 100, 5, 40, '%')}
          ${slider('avail', 'Available %', 10, 100, 5, 50, '%')}
        </div>
        <div class="sim-status" data-out="note">Formula: (0.75×Top + 0.25×2nd) × Aware × Avail.</div>`;
      break;

    case 'sim-cm-waterfall':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>CM1</small><strong data-out="cm1">$45 (45%)</strong></div>
          <div class="sim-kpi accent"><small>CM2 / order</small><strong data-out="cm2">−$4 (−4%)</strong></div>
          <div class="sim-kpi"><small>Status</small><strong data-out="status">LEAK!</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>CM1</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="cm1" style="width:45%"></div></div></div>
          <div class="sim-bar-row"><span>CM2</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="cm2" style="width:6%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('asp', 'ASP ($)', 50, 220, 5, 100, '')}
          ${slider('cogs', 'Direct COGS ($)', 10, 120, 5, 55, '')}
          ${slider('ship', 'Ship + Fees ($)', 0, 45, 1, 18, '')}
          ${slider('cac', 'Var CAC ($)', 0, 70, 1, 31, '')}
        </div>
        <div class="sim-status bad" data-out="note">Scaling volume loses $4/order — cut CAC or raise ASP!</div>`;
      break;

    case 'sim-ccc-runway':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>CCC Cycle</small><strong data-out="ccc">75 days</strong></div>
          <div class="sim-kpi"><small>Cash Tied Up</small><strong data-out="tied">$250k</strong></div>
          <div class="sim-kpi"><small>vs 30d Base</small><strong data-out="delta">+$150k</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('dio', 'Inventory DIO', 0, 90, 5, 45, ' d')}
          ${slider('dso', 'Receiv. DSO', 0, 90, 5, 60, ' d')}
          ${slider('dpo', 'Payables DPO', 0, 90, 5, 30, ' d')}
          ${slider('spend', 'Spend ($k/mo)', 20, 300, 10, 100, 'k')}
        </div>
        <div class="sim-status" data-out="note">CCC = DIO + DSO − DPO. Cut DSO 15d to unlock cash!</div>`;
      break;

    case 'sim-kv-vram':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>KV Cache</small><strong data-out="kv">1.00 GB</strong></div>
          <div class="sim-kpi accent"><small>Total VRAM</small><strong data-out="tot">6.80 GB</strong></div>
          <div class="sim-kpi"><small>RTX 5060</small><strong data-out="fit">FITS ✓</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>8 GB cap</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="vram" style="width:85%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('ctx', 'Context (k tok)', 1, 32, 1, 8, 'k')}
          ${slider('batch', 'Batch Size (B)', 1, 8, 1, 1, '')}
          <div class="sim-toggle-row">
            <label><input type="checkbox" data-sim-check="gqa" checked /> GQA (8 vs 32 Hkv)</label>
            <label><input type="checkbox" data-sim-check="q8kv" /> INT8 KV cache</label>
          </div>
          <div class="sim-toggle-row">
            <label>Weights:</label>
            <select data-sim-select="weights" class="sim-select">
              <option value="4.8" selected>8B Q4_K_M (~4.8 GB)</option>
              <option value="2.2">3B Q4_K_M (~2.2 GB)</option>
              <option value="7.8">8B Q8_0 (~7.8 GB)</option>
            </select>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">Includes ~1.0 GB CUDA scratch buffer vs 8.0 GB limit.</div>`;
      break;

    case 'sim-pp-vs-tp':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Pipeline / tok</small><strong data-out="pp">50 ms</strong></div>
          <div class="sim-kpi"><small>Tensor / tok</small><strong data-out="tp">3,200 ms</strong></div>
          <div class="sim-kpi"><small>Speedup</small><strong data-out="x">64×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Pipeline</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="pp" style="width:4%"></div></div></div>
          <div class="sim-bar-row"><span>Tensor</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="tp" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('layers', 'Model Layers', 16, 80, 4, 32, '')}
          ${slider('rtt', 'Ping RTT (ms)', 1, 120, 1, 50, ' ms')}
          ${slider('stages', 'PP Stages', 2, 6, 1, 2, '')}
        </div>
        <div class="sim-status ok" data-out="note">TP syncs 2× per layer! PP only hops between stages.</div>`;
      break;

    case 'sim-rate-limit':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>200 OK</small><strong data-out="ok">0</strong></div>
          <div class="sim-kpi accent"><small>429 Limited</small><strong data-out="lim">0</strong></div>
          <div class="sim-kpi"><small>Cap / srv</small><strong data-out="cap">5</strong></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Servers:</label>
            <select data-sim-select="servers" class="sim-select">
              <option value="1">1 server</option>
              <option value="4" selected>4 behind LB</option>
            </select>
            <label>Store:</label>
            <select data-sim-select="store" class="sim-select">
              <option value="ram" selected>In-Memory RAM</option>
              <option value="redis">Shared Redis</option>
            </select>
          </div>
          <div class="sim-bars" data-out="srvbars"></div>
          <div class="sim-btn-row">
            <button type="button" class="sim-btn" data-sim-btn="one">Send 1</button>
            <button type="button" class="sim-btn primary" data-sim-btn="burst">Burst ×6</button>
            <button type="button" class="sim-btn" data-sim-btn="reset">Reset</button>
          </div>
        </div>
        <div class="sim-status bad" data-out="note">Limit = 5 req. Watch 4 RAM servers allow up to 20!</div>`;
      break;

    case 'sim-prompt-cache':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Hit Rate</small><strong data-out="hit">91%</strong></div>
          <div class="sim-kpi"><small>Mo Cost</small><strong data-out="cost">$24</strong></div>
          <div class="sim-kpi accent"><small>Saved / mo</small><strong data-out="save">$162</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('prefix', 'Static Prefix (k)', 1, 20, 1, 10, 'k')}
          ${slider('dyn', 'Dynamic Tail (k)', 0.5, 5, 0.5, 1, 'k')}
          ${slider('reqs', 'Calls / day', 100, 5000, 100, 1000, '')}
          <div class="sim-toggle-row">
            <label><input type="checkbox" data-sim-check="buster" /> Put timestamp on line 1 (cache-buster!)</label>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">Static prefix cached at 90% discount ($0.06/1M vs $0.60/1M).</div>`;
      break;

    case 'sim-prisoner':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Your Score</small><strong data-out="you">0</strong></div>
          <div class="sim-kpi"><small>Opponent</small><strong data-out="opp">0</strong></div>
          <div class="sim-kpi"><small>Rounds</small><strong data-out="rnd">0</strong></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Opponent:</label>
            <select data-sim-select="strategy" class="sim-select">
              <option value="tft" selected>Tit-for-Tat (mirrors last)</option>
              <option value="defect">Always Defect</option>
              <option value="coop">Always Cooperate</option>
            </select>
          </div>
          <div class="sim-btn-row">
            <button type="button" class="sim-btn primary" data-sim-btn="pd-coop">Cooperate</button>
            <button type="button" class="sim-btn" data-sim-btn="pd-defect">Defect</button>
            <button type="button" class="sim-btn" data-sim-btn="pd-reset">Reset</button>
          </div>
        </div>
        <div class="sim-status" data-out="note">Both Coop = +3/+3 · You Defect/Opp Coop = +5/0 · Both Defect = +1/+1.</div>`;
      break;

    case 'sim-asymmetric':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Expected Val</small><strong data-out="ev">+$2,400</strong></div>
          <div class="sim-kpi"><small>Upside / Loss</small><strong data-out="mult">25×</strong></div>
          <div class="sim-kpi"><small>Profile</small><strong data-out="prof">CONVEX ✓</strong></div>
        </div>
        <div class="sim-controls">
          ${slider('loss', 'Max Loss ($k)', 1, 100, 1, 1, 'k')}
          ${slider('gain', 'Upside Gain ($k)', 1, 100, 1, 25, 'k')}
          ${slider('prob', 'Win Chance %', 5, 95, 5, 20, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Small capped downside + huge upside wins even at 20% odds!</div>`;
      break;

    case 'sim-compound':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Invested</small><strong data-out="inv">₹36 L</strong></div>
          <div class="sim-kpi accent"><small>Future Val</small><strong data-out="fv">₹3.5 Cr</strong></div>
          <div class="sim-kpi"><small>Growth Share</small><strong data-out="gsh">90%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Principal</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="pin" style="width:10%"></div></div></div>
          <div class="sim-bar-row"><span>Compound</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="cmp" style="width:90%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('mo', 'Monthly (₹k)', 2, 50, 2, 10, 'k')}
          ${slider('ret', 'Return % / yr', 4, 20, 1, 12, '%')}
          ${slider('yrs', 'Years (n)', 5, 40, 1, 30, ' yr')}
        </div>
        <div class="sim-status ok" data-out="note">Compounding beats your own deposits decisively over decades!</div>`;
      break;

    case 'sim-sql-pipeline':
      body = `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Rows Scanned</small><strong data-out="scan">80M</strong></div>
          <div class="sim-kpi"><small>Join Input</small><strong data-out="join">12M</strong></div>
          <div class="sim-kpi accent"><small>Output</small><strong data-out="integrity">DEDUPED ✓</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Scan / 1B</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="scan" style="width:8%"></div></div></div>
          <div class="sim-bar-row"><span>Join load</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="join" style="width:2%"></div></div></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row" style="flex-direction:column; align-items:flex-start; gap:8px;">
            <label><input type="checkbox" data-sim-check="sql-date" checked /> 1. SARGable Date Range (prunes 92% of 1B rows)</label>
            <label><input type="checkbox" data-sim-check="sql-type" checked /> 2. Type Filter: paid/completed (drops 85% noise)</label>
            <label><input type="checkbox" data-sim-check="sql-dedupe" checked /> 3. Canonical ID + ROW_NUMBER()=1 (removes 1.35× dupes)</label>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">80M scanned → 12.0M joined → 8.9M unique entities (99.1% cut, zero double-count!).</div>`;
      break;

    default:
      body = renderBePe(simId, cardId)
        ?? renderP2pSql(simId, cardId)
        ?? renderSzFmva(simId, cardId)
        ?? renderLifeInner(simId, cardId)
        ?? renderMoney(simId, cardId)
        ?? renderMkt(simId, cardId)
        ?? '<p class="slide-body-text">Simulator unavailable.</p>';
  }

  return `<div class="sim-card" data-sim-id="${simId}" data-sim-card="${cardId}">${body}</div>`;
}

// Per-instance state for stateful click simulators
const rlState = new WeakMap();

function makeSimHelpers(el) {
  const getNum = (k, def = 0) => Number(el.querySelector(`[data-sim-input="${k}"]`)?.value ?? def);
  const getSel = (k, def = '') => el.querySelector(`[data-sim-select="${k}"]`)?.value ?? def;
  const getChk = (k) => !!el.querySelector(`[data-sim-check="${k}"]`)?.checked;
  const setOut = (k, v) => { const n = el.querySelector(`[data-out="${k}"]`); if (n) n.textContent = v; };
  const setHtml = (k, html) => { const n = el.querySelector(`[data-out="${k}"]`); if (n) n.innerHTML = html; };
  const setNoteClass = (cls) => {
    const n = el.querySelector('[data-out="note"]');
    if (n) { n.classList.remove('ok', 'warn', 'bad'); if (cls) n.classList.add(cls); }
  };
  const setBar = (k, pct, cls) => {
    const b = el.querySelector(`[data-bar="${k}"]`);
    if (!b) return;
    b.style.width = `${Math.max(2, Math.min(100, pct))}%`;
    if (cls) { b.classList.remove('teal', 'green', 'red', 'amber'); b.classList.add(cls); }
  };
  return { getNum, getSel, getChk, setOut, setHtml, setNoteClass, setBar, stateMap: rlState };
}

export function updateSimulator(el) {
  const simId = el.getAttribute('data-sim-id');
  const helpers = makeSimHelpers(el);
  const { getNum, getSel, getChk, setOut, setNoteClass, setBar } = helpers;

  // Echo slider values
  el.querySelectorAll('[data-sim-input]').forEach((inp) => {
    const k = inp.getAttribute('data-sim-input');
    const lbl = el.querySelector(`[data-sim-val="${k}"]`);
    if (!lbl) return;
    const raw = lbl.textContent;
    const unit = raw.replace(/^[-0-9.]+/, '');
    lbl.textContent = `${inp.value}${unit}`;
  });

  switch (simId) {
    case 'sim-tam-sam-som': {
      const tam = 16800;
      const sam = tam * (getNum('seg') / 100) * (getNum('geo') / 100) * (getNum('fit') / 100);
      const demandSom = sam * (getNum('share') / 100);
      const cap = getNum('cap');
      const som = Math.min(demandSom, cap);
      setOut('tam', `₹${tam.toLocaleString()} Cr`);
      setOut('sam', `₹${Math.round(sam).toLocaleString()} Cr`);
      setOut('som', `₹${som.toFixed(1)} Cr`);
      setBar('sam', (sam / tam) * 400, 'teal');
      setBar('som', (som / Math.max(demandSom, cap, 0.1)) * 100, som < demandSom ? 'amber' : 'green');
      setOut('note', som < demandSom
        ? `Capped by capacity (₹${cap.toFixed(1)} Cr < ₹${demandSom.toFixed(1)} Cr demand).`
        : `Demand-limited: ${getNum('share')}% of SAM fits inside capacity!`);
      setNoteClass(som < demandSom ? 'warn' : 'ok');
      break;
    }

    case 'sim-unit-econ': {
      const arpu = getNum('arpu');
      const cmPct = getNum('cm') / 100;
      const c = getNum('churn') / 100;
      const cac = getNum('cac');
      const cm = arpu * cmPct;
      const ltv = cm / Math.max(c, 0.005);
      const ratio = ltv / Math.max(cac, 1);
      const pay = cac / Math.max(cm, 1);
      const annRet = Math.round(Math.pow(1 - c, 12) * 100);
      setOut('ltv', `₹${Math.round(ltv).toLocaleString()}`);
      setOut('ratio', `${ratio.toFixed(1)}×`);
      setOut('pay', `${pay.toFixed(1)} mo`);
      setOut('note', `₹${Math.round(cm)}/mo CM · ${annRet}% left at M12 · ${ratio >= 3 ? 'Healthy ≥3×' : ratio >= 1.5 ? 'Tight (1.5–3×)' : 'Underwater (<1.5×)'}`);
      setNoteClass(ratio >= 3 ? 'ok' : ratio >= 1.5 ? 'warn' : 'bad');
      break;
    }

    case 'sim-survey-moe': {
      const n = getNum('n');
      const moe = 1.96 * Math.sqrt(0.25 / n) * 100;
      const intent = (0.75 * getNum('top') + 0.25 * getNum('sec'));
      const realPct = (intent / 100) * (getNum('aware') / 100) * (getNum('avail') / 100);
      const triers = Math.round(100000 * realPct);
      setOut('moe', `±${moe.toFixed(1)} pts`);
      setOut('intent', `${intent.toFixed(1)}%`);
      setOut('triers', triers.toLocaleString());
      setOut('note', `${(realPct * 100).toFixed(2)}% effective rate after intent discount × aware × avail.`);
      setNoteClass(moe <= 4 ? 'ok' : 'warn');
      break;
    }

    case 'sim-cm-waterfall': {
      const asp = getNum('asp');
      const cm1 = asp - getNum('cogs');
      const cm2 = cm1 - getNum('ship') - getNum('cac');
      const cm1Pct = Math.round((cm1 / Math.max(asp, 1)) * 100);
      const cm2Pct = Math.round((cm2 / Math.max(asp, 1)) * 100);
      setOut('cm1', `$${cm1} (${cm1Pct}%)`);
      setOut('cm2', `${cm2 < 0 ? '−' : ''}$${Math.abs(cm2)} (${cm2Pct}%)`);
      setOut('status', cm2 > 0 ? 'PROFIT ✓' : 'LEAK!');
      setBar('cm1', Math.max(0, cm1Pct), cm1 > 0 ? 'teal' : 'red');
      setBar('cm2', Math.max(0, cm2Pct), cm2 > 15 ? 'green' : cm2 > 0 ? 'amber' : 'red');
      setOut('note', cm2 < 0
        ? `Scaling loses $${Math.abs(cm2)}/order — cut CAC or raise ASP!`
        : cm2Pct < 15
          ? `Thin $${cm2}/order cushion — vulnerable to ad spikes.`
          : `Strong +$${cm2}/order CM2 funds fixed costs & growth!`);
      setNoteClass(cm2 < 0 ? 'bad' : cm2Pct < 15 ? 'warn' : 'ok');
      break;
    }

    case 'sim-ccc-runway': {
      const dio = getNum('dio'), dso = getNum('dso'), dpo = getNum('dpo'), spend = getNum('spend');
      const ccc = dio + dso - dpo;
      const tied = (ccc / 30) * spend;
      const delta = tied - spend; // vs 30d baseline
      setOut('ccc', `${ccc} days`);
      setOut('tied', `${tied < 0 ? '−' : ''}$${Math.round(Math.abs(tied))}k`);
      setOut('delta', `${delta >= 0 ? '+' : '−'}$${Math.round(Math.abs(delta))}k`);
      setOut('note', ccc <= 0
        ? 'Negative CCC! Customers fund your operations before bills hit.'
        : `Cash locked ~${ccc}d per cycle. Every −15d frees $${Math.round(spend / 2)}k!`);
      setNoteClass(ccc <= 0 ? 'ok' : ccc <= 45 ? 'warn' : 'bad');
      break;
    }

    case 'sim-kv-vram': {
      const w = Number(getSel('weights', '4.8'));
      const ctxK = getNum('ctx');
      const batch = getNum('batch');
      const hkv = getChk('gqa') ? 8 : 32;
      const bpe = getChk('q8kv') ? 1 : 2;
      const kvGb = (2 * 32 * hkv * 128 * (ctxK * 1024) * batch * bpe) / (1024 ** 3);
      const tot = w + kvGb + 1.0;
      const fits = tot <= 8.0;
      setOut('kv', `${kvGb.toFixed(2)} GB`);
      setOut('tot', `${tot.toFixed(2)} GB`);
      setOut('fit', fits ? 'FITS ✓' : 'OOM ×');
      setBar('vram', (tot / 8.0) * 100, fits ? (tot > 7.2 ? 'amber' : 'green') : 'red');
      setOut('note', fits
        ? `~${(8 - tot).toFixed(2)} GB headroom left on RTX 5060 (incl. 1 GB scratch).`
        : `Over 8 GB by ${(tot - 8).toFixed(2)} GB! Enable GQA, INT8 KV, or smaller weights.`);
      setNoteClass(fits ? (tot > 7.2 ? 'warn' : 'ok') : 'bad');
      break;
    }

    case 'sim-pp-vs-tp': {
      const layers = getNum('layers'), rtt = getNum('rtt'), stages = getNum('stages');
      const pp = (stages - 1) * rtt;
      const tp = layers * 2 * rtt;
      setOut('pp', `${pp} ms`);
      setOut('tp', `${tp.toLocaleString()} ms`);
      setOut('x', `${(tp / Math.max(pp, 1)).toFixed(0)}×`);
      setBar('pp', (pp / Math.max(tp, 1)) * 100, 'green');
      setBar('tp', 100, 'red');
      setOut('note', `TP runs ${layers * 2} All-Reduce syncs/token vs just ${stages - 1} PP hop(s).`);
      setNoteClass(rtt <= 5 ? 'ok' : 'warn');
      break;
    }

    case 'sim-rate-limit': {
      const servers = Number(getSel('servers', '4'));
      const store = getSel('store', 'ram');
      if (!rlState.has(el)) {
        rlState.set(el, { ok: 0, lim: 0, idx: 0, buckets: [0, 0, 0, 0], shared: 0 });
      }
      const st = rlState.get(el);
      const wrap = el.querySelector('[data-out="srvbars"]');
      const limit = 5;
      setOut('ok', String(st.ok));
      setOut('lim', String(st.lim));
      setOut('cap', store === 'redis' ? `${limit} total` : `${limit * servers} eff!`);
      if (wrap) {
        if (store === 'redis') {
          wrap.innerHTML = `<div class="sim-bar-row"><span>Redis</span><div class="sim-bar-track"><div class="sim-bar-fill ${st.shared >= limit ? 'red' : 'teal'}" style="width:${Math.min(100, (st.shared / limit) * 100)}%"></div></div><span class="sim-mini">${st.shared}/${limit}</span></div>`;
        } else {
          wrap.innerHTML = Array.from({ length: servers }, (_, i) =>
            `<div class="sim-bar-row"><span>Srv ${i + 1}</span><div class="sim-bar-track"><div class="sim-bar-fill ${st.buckets[i] >= limit ? 'red' : 'amber'}" style="width:${Math.min(100, (st.buckets[i] / limit) * 100)}%"></div></div><span class="sim-mini">${st.buckets[i]}/${limit}</span></div>`
          ).join('');
        }
      }
      setOut('note', store === 'redis'
        ? `Shared Redis enforces strict ${limit}-req global limit.`
        : `${servers} RAM dicts let ${limit * servers} req sneak through!`);
      setNoteClass(store === 'redis' ? 'ok' : 'bad');
      break;
    }

    case 'sim-prompt-cache': {
      const prefix = getNum('prefix') * 1000;
      const dyn = getNum('dyn') * 1000;
      const reqs = getNum('reqs');
      const busted = getChk('buster');
      const priceIn = 0.60 / 1e6; // illustrative $/tok
      const priceCache = 0.06 / 1e6; // 90% discount
      const monthlyNoCache = (prefix + dyn) * reqs * 30 * priceIn;
      const monthlyWithCache = busted
        ? monthlyNoCache
        : (prefix * priceCache + dyn * priceIn) * reqs * 30;
      const saved = monthlyNoCache - monthlyWithCache;
      const hitPct = busted ? 0 : Math.round((prefix / (prefix + dyn)) * 100);
      setOut('hit', `${hitPct}%`);
      setOut('cost', `$${Math.round(monthlyWithCache)}`);
      setOut('save', `$${Math.round(saved)}`);
      setOut('note', busted
        ? 'Timestamp on line 1 busted 100% of your prefix cache!'
        : `Static-first prefix saves ~$${Math.round(saved)}/mo (${hitPct}% cached).`);
      setNoteClass(busted ? 'bad' : 'ok');
      break;
    }

    case 'sim-prisoner': {
      if (!rlState.has(el)) rlState.set(el, { you: 0, opp: 0, rnd: 0, lastYou: 'C', msg: 'Both Coop = +3/+3 · Defect vs Coop = +5/0 · Both Defect = +1/+1.' });
      const st = rlState.get(el);
      setOut('you', String(st.you));
      setOut('opp', String(st.opp));
      setOut('rnd', String(st.rnd));
      setOut('note', st.msg);
      setNoteClass(st.you >= st.opp ? 'ok' : 'warn');
      break;
    }

    case 'sim-asymmetric': {
      const loss = getNum('loss') * 1000;
      const gain = getNum('gain') * 1000;
      const p = getNum('prob') / 100;
      const ev = p * gain - (1 - p) * loss;
      const mult = gain / Math.max(loss, 1);
      setOut('ev', `${ev >= 0 ? '+' : '−'}$${Math.round(Math.abs(ev)).toLocaleString()}`);
      setOut('mult', `${mult.toFixed(1)}×`);
      const profile = ev > 0 && mult >= 3 ? 'CONVEX ✓' : ev > 0 ? 'POSITIVE' : 'FRAGILE ×';
      setOut('prof', profile);
      setOut('note', ev > 0
        ? mult >= 3 ? `Positive convex bet! Huge ${mult.toFixed(1)}× upside vs bounded loss.` : 'Positive EV—watch downside size if odds slip.'
        : 'Negative EV! Risking too much for too little reward.');
      setNoteClass(ev > 0 && mult >= 3 ? 'ok' : ev > 0 ? 'warn' : 'bad');
      break;
    }

    case 'sim-compound': {
      const mo = getNum('mo') * 1000;
      const r = getNum('ret') / 100 / 12;
      const yrs = getNum('yrs');
      const n = yrs * 12;
      const inv = mo * n;
      const fv = r > 0 ? mo * ((Math.pow(1 + r, n) - 1) / r) : inv;
      const gsh = Math.round(((fv - inv) / Math.max(fv, 1)) * 100);
      const fmt = (v) => v >= 1e7 ? `₹${(v / 1e7).toFixed(2)} Cr` : `₹${(v / 1e5).toFixed(1)} L`;
      setOut('inv', fmt(inv));
      setOut('fv', fmt(fv));
      setOut('gsh', `${gsh}%`);
      setBar('pin', (inv / Math.max(fv, 1)) * 100, 'teal');
      setBar('cmp', ((fv - inv) / Math.max(fv, 1)) * 100, 'green');
      setOut('note', gsh >= 60 ? `${gsh}% of your wealth came purely from compounding time!` : 'Give time (n) longer—the curve bends dramatically past Year 15.');
      setNoteClass(gsh >= 60 ? 'ok' : 'warn');
      break;
    }

    case 'sim-sql-pipeline': {
      const rawM = 1000;
      const hasDate = getChk('sql-date');
      const hasType = getChk('sql-type');
      const hasDedupe = getChk('sql-dedupe');
      const scanM = hasDate ? 80 : rawM;
      const joinM = hasType ? scanM * 0.15 : scanM;
      const finalM = hasDedupe ? joinM / 1.35 : joinM;
      const fmtM = (m) => m >= 1000 ? `${(m / 1000).toFixed(1)}B` : m >= 10 ? `${Math.round(m)}M` : `${m.toFixed(1)}M`;
      const cutPct = ((1 - finalM / rawM) * 100).toFixed(1);
      setOut('scan', fmtM(scanM));
      setOut('join', fmtM(joinM));
      setOut('integrity', hasDedupe ? 'DEDUPED ✓' : 'DOUBLE-COUNT');
      setBar('scan', (scanM / rawM) * 100, hasDate ? 'teal' : 'red');
      setBar('join', (joinM / rawM) * 100, hasType && hasDate ? 'green' : hasType || hasDate ? 'amber' : 'red');
      if (hasDate && hasType && hasDedupe) {
        setOut('note', `${fmtM(scanM)} scanned → ${fmtM(joinM)} joined → ${fmtM(finalM)} unique (${cutPct}% cut, zero fan-out!).`);
        setNoteClass('ok');
      } else {
        const issues = [];
        if (!hasDate) issues.push('full 1B scan');
        if (!hasType) issues.push('noisy join blowup');
        if (!hasDedupe) issues.push('+35% duplicate inflation');
        setOut('note', `Risk: ${issues.join(' + ')} (${fmtM(scanM)} scanned → ${fmtM(finalM)} rows out).`);
        setNoteClass(!hasDedupe || !hasDate ? 'bad' : 'warn');
      }
      break;
    }

    default:
      updateBePe(simId, el, helpers)
        || updateP2pSql(simId, el, helpers)
        || updateSzFmva(simId, el, helpers)
        || updateLifeInner(simId, el, helpers)
        || updateMoney(simId, el, helpers)
        || updateMkt(simId, el, helpers);
      break;
  }
}

export function handleSimClick(el, btnAction) {
  const simId = el.getAttribute('data-sim-id');
  const helpers = makeSimHelpers(el);
  if (
    clickBePe(simId, el, btnAction, helpers)
    || clickP2pSql(simId, el, btnAction, helpers)
    || clickSzFmva(simId, el, btnAction, helpers)
    || clickLifeInner(simId, el, btnAction, helpers)
    || clickMoney(simId, el, btnAction, helpers)
    || clickMkt(simId, el, btnAction, helpers)
  ) {
    return;
  }
  if (simId === 'sim-prisoner') {
    if (!rlState.has(el)) rlState.set(el, { you: 0, opp: 0, rnd: 0, lastYou: 'C', msg: '' });
    const st = rlState.get(el);
    if (btnAction === 'pd-reset') {
      st.you = 0; st.opp = 0; st.rnd = 0; st.lastYou = 'C'; st.msg = 'Reset. Pick Cooperate or Defect!';
    } else {
      const strat = el.querySelector('[data-sim-select="strategy"]')?.value || 'tft';
      const youMove = btnAction === 'pd-coop' ? 'C' : 'D';
      const oppMove = strat === 'coop' ? 'C' : strat === 'defect' ? 'D' : st.lastYou;
      let dy = 1, do_ = 1;
      if (youMove === 'C' && oppMove === 'C') { dy = 3; do_ = 3; }
      else if (youMove === 'D' && oppMove === 'C') { dy = 5; do_ = 0; }
      else if (youMove === 'C' && oppMove === 'D') { dy = 0; do_ = 5; }
      st.you += dy; st.opp += do_; st.rnd += 1; st.lastYou = youMove;
      st.msg = `R${st.rnd}: You ${youMove==='C'?'Coop':'Defect'} vs Opp ${oppMove==='C'?'Coop':'Defect'} → +${dy} / +${do_}`;
    }
    updateSimulator(el);
    return;
  }
  if (simId !== 'sim-rate-limit') return;
  if (!rlState.has(el)) {
    rlState.set(el, { ok: 0, lim: 0, idx: 0, buckets: [0, 0, 0, 0], shared: 0 });
  }
  const st = rlState.get(el);
  if (btnAction === 'reset') {
    st.ok = 0; st.lim = 0; st.idx = 0; st.buckets = [0, 0, 0, 0]; st.shared = 0;
  } else {
    const servers = Number(el.querySelector('[data-sim-select="servers"]')?.value || 4);
    const store = el.querySelector('[data-sim-select="store"]')?.value || 'ram';
    const count = btnAction === 'burst' ? 6 : 1;
    for (let k = 0; k < count; k++) {
      if (store === 'redis') {
        if (st.shared < 5) { st.shared++; st.ok++; } else { st.lim++; }
      } else {
        const s = st.idx % servers;
        st.idx++;
        if (st.buckets[s] < 5) { st.buckets[s]++; st.ok++; } else { st.lim++; }
      }
    }
  }
  updateSimulator(el);
}

export function initAllSimulators(root = document) {
  root.querySelectorAll('[data-sim-id]').forEach((el) => updateSimulator(el));
}
