// ============================================================
// InstaStudy Interactive Simulators — Track 9: Money (11 labs)
// Pure vanilla JS, zero dependencies, instant live feedback.
// ============================================================

export const SIMS_MAP = {
  'mn-1':  { simId: 'sim-mn-compound',  title: 'Try it: Compound Growth & Rule of 72' },
  'mn-2':  { simId: 'sim-mn-tvm',       title: 'Try it: Present Value Discounting Lab' },
  'mn-3':  { simId: 'sim-mn-inflation', title: 'Try it: Inflation Purchasing Power Lab' },
  'mn-4':  { simId: 'sim-mn-wealth',    title: 'Try it: Income vs. Wealth Runway Lab' },
  'mn-6':  { simId: 'sim-mn-mos',       title: 'Try it: Margin of Safety Pricer' },
  'mn-11': { simId: 'sim-mn-asym',      title: 'Try it: Asymmetric EV & Payoff Lab' },
  'mn-13': { simId: 'sim-mn-revert',    title: 'Try it: Mean Reversion Pull Simulator' },
  'mn-14': { simId: 'sim-mn-debt',      title: 'Try it: Debt Cycle Stress Gauge' },
  'mn-16': { simId: 'sim-mn-opp',       title: 'Try it: True Opportunity Cost Meter' },
  'mn-18': { simId: 'sim-mn-dmu',       title: 'Try it: Diminishing Marginal Utility Curve' },
  'mn-21': { simId: 'sim-mn-loss',      title: 'Try it: Loss Aversion Pain Asymmetry' }
};

export const SIMS_PDF = {
  'sim-mn-compound':  'Interactive lab: tune starting lump sum, monthly SIP, CAGR %, and years to inspect final corpus & Rule of 72.',
  'sim-mn-tvm':       'Interactive lab: discount a future payout by rate r and years n to see its true Present Value today.',
  'sim-mn-inflation': 'Interactive lab: erode today’s rupees by inflation % over n years to inspect real buying power remaining.',
  'sim-mn-wealth':    'Interactive lab: vary annual income, savings rate %, return %, and years to compute net worth & runway years.',
  'sim-mn-mos':       'Interactive lab: compare buy price vs. conservative intrinsic value & estimation error for true Margin of Safety.',
  'sim-mn-asym':      'Interactive lab: test win odds %, upside multiple, and downside cap % for EV and convexity verdict.',
  'sim-mn-revert':    'Interactive lab: compare current P/E or return extreme against long-run mean & reversion speed.',
  'sim-mn-debt':      'Interactive lab: weigh credit growth %, income growth %, and interest rate % to gauge debt-cycle phase.',
  'sim-mn-opp':       'Interactive lab: compound an impulse spend today at your alt return % to reveal true future cost.',
  'sim-mn-dmu':       'Interactive lab: compare marginal utility gain of extra spending at low vs. high monthly spend levels.',
  'sim-mn-loss':      'Interactive lab: compare emotional utility of a gain vs. a loss scaled by loss aversion multiplier λ.'
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

const fmtINR = (n) => {
  const abs = Math.abs(n);
  const sign = n < 0 ? '−' : '';
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
};

export function renderSim(simId) {
  switch (simId) {
    case 'sim-mn-compound':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Invested</small><strong data-out="inv">₹24.00 L</strong></div>
          <div class="sim-kpi"><small>Gains</small><strong data-out="gain">₹75.91 L</strong></div>
          <div class="sim-kpi accent"><small>Final Value</small><strong data-out="fv">₹99.91 L</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Principal</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="inv" style="width:24%"></div></div><span class="sim-mini" data-out="invp">24%</span></div>
          <div class="sim-bar-row"><span>Compounding</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="gain" style="width:76%"></div></div><span class="sim-mini" data-out="gainp">76%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('sip', 'Monthly SIP (₹k)', 2, 100, 1, 10, 'k')}
          ${slider('r', 'Annual Return %', 4, 22, 0.5, 12, '%')}
          ${slider('yrs', 'Years Invested', 5, 40, 1, 20, ' yr')}
        </div>
        <div class="sim-status ok" data-out="note">At 12%/yr, money doubles roughly every 6.0 years (Rule of 72).</div>`;

    case 'sim-mn-tvm':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Future Offer</small><strong data-out="fv">₹10.00 L</strong></div>
          <div class="sim-kpi accent"><small>Worth Today</small><strong data-out="pv">₹6.21 L</strong></div>
          <div class="sim-kpi"><small>Time Discount</small><strong data-out="disc">38%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>PV vs FV</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="pv" style="width:62%"></div></div><span class="sim-mini" data-out="pvp">62%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('fv', 'Future Payout (₹L)', 1, 50, 1, 10, ' L')}
          ${slider('r', 'Discount Rate %', 2, 20, 0.5, 10, '%')}
          ${slider('n', 'Years Wait', 1, 25, 1, 5, ' yr')}
        </div>
        <div class="sim-status" data-out="note">Accepting ₹10.00 L in 5 yrs is equal to ₹6.21 L cash today at 10%.</div>`;

    case 'sim-mn-inflation':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Today</small><strong data-out="base">₹1.00 L</strong></div>
          <div class="sim-kpi accent"><small>Real Power Left</small><strong data-out="real">₹31,180</strong></div>
          <div class="sim-kpi"><small>Future Cost</small><strong data-out="need">₹3.21 L</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Buying Power</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="pow" style="width:31%"></div></div><span class="sim-mini" data-out="powp">31%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('amt', 'Idle Cash (₹k)', 10, 500, 10, 100, 'k')}
          ${slider('inf', 'Inflation %/yr', 2, 14, 0.5, 6, '%')}
          ${slider('yrs', 'Years Held', 1, 35, 1, 20, ' yr')}
        </div>
        <div class="sim-status warn" data-out="note">6%/yr inflation cuts purchasing power in half roughly every 12 yrs.</div>`;

    case 'sim-mn-wealth':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Annual Spend</small><strong data-out="spend">₹18.00 L</strong></div>
          <div class="sim-kpi accent"><small>Net Worth</small><strong data-out="nw">₹2.45 Cr</strong></div>
          <div class="sim-kpi"><small>Runway</small><strong data-out="runway">13.6 yr</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Savings Rate</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="sr" style="width:40%"></div></div><span class="sim-mini" data-out="srp">40%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('inc', 'Annual Income (₹L)', 6, 100, 2, 30, ' L')}
          ${slider('sr', 'Savings Rate %', 5, 80, 5, 40, '%')}
          ${slider('r', 'Portfolio Return %', 4, 16, 0.5, 10, '%')}
          ${slider('yrs', 'Years Saving', 3, 30, 1, 12, ' yr')}
        </div>
        <div class="sim-status ok" data-out="note">Wealth = unspent surplus compounding. Aim for 25× spend (FI).</div>`;

    case 'sim-mn-mos':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Raw MOS</small><strong data-out="mos">35%</strong></div>
          <div class="sim-kpi"><small>Stress Value</small><strong data-out="stress">₹750</strong></div>
          <div class="sim-kpi accent"><small>True Buffer</small><strong data-out="buf">+15%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Price/Value</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="pv" style="width:65%"></div></div><span class="sim-mini" data-out="pvp">65%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('val', 'Est. Value (₹)', 200, 2000, 50, 1000, '')}
          ${slider('px', 'Buy Price (₹)', 200, 2000, 50, 650, '')}
          ${slider('err', 'Forecast Error %', 0, 50, 5, 25, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Even if true value is 25% lower, you still bought below fair value!</div>`;

    case 'sim-mn-asym':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Win/Loss</small><strong data-out="ratio">6.0×</strong></div>
          <div class="sim-kpi accent"><small>EV / ₹100</small><strong data-out="ev">+₹75</strong></div>
          <div class="sim-kpi"><small>Profile</small><strong data-out="prof">Convex</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Win Odds</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="p" style="width:25%"></div></div><span class="sim-mini" data-out="pp">25%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('p', 'Win Probability %', 5, 95, 5, 25, '%')}
          ${slider('gain', 'Upside Gain (×)', 0.5, 15, 0.5, 6, '×')}
          ${slider('loss', 'Capped Loss %', 10, 100, 5, 100, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Positive EV even losing 75% of tries because upside dwarfs capped loss.</div>`;

    case 'sim-mn-revert':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Current P/E</small><strong data-out="cur">40×</strong></div>
          <div class="sim-kpi"><small>Mean P/E</small><strong data-out="mean">18×</strong></div>
          <div class="sim-kpi accent"><small>Next-Yr Pull</small><strong data-out="next">31×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Valuation Gap</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="gap" style="width:65%"></div></div><span class="sim-mini" data-out="gapp">+122%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('mean', 'Long-Run P/E', 8, 30, 1, 18, '×')}
          ${slider('cur', 'Current P/E', 5, 70, 1, 40, '×')}
          ${slider('spd', 'Reversion Speed %', 10, 80, 5, 40, '%')}
        </div>
        <div class="sim-status warn" data-out="note">Extreme multiples pull sharply downward unless growth justifies them.</div>`;

    case 'sim-mn-debt':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Credit−Inc Gap</small><strong data-out="gap">+7%</strong></div>
          <div class="sim-kpi"><small>Debt Stress</small><strong data-out="stress">High</strong></div>
          <div class="sim-kpi accent"><small>Cycle Phase</small><strong data-out="phase">Late Boom</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Heat Level</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="heat" style="width:72%"></div></div><span class="sim-mini" data-out="heatp">72</span></div>
        </div>
        <div class="sim-controls">
          ${slider('cred', 'Credit Growth %', -5, 25, 1, 14, '%')}
          ${slider('inc', 'Income Growth %', -2, 15, 1, 7, '%')}
          ${slider('rate', 'Interest Rate %', 1, 14, 0.5, 8, '%')}
        </div>
        <div class="sim-status warn" data-out="note">Credit growing faster than income borrows future growth into today.</div>`;

    case 'sim-mn-opp':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Tag Price</small><strong data-out="tag">₹1.00 L</strong></div>
          <div class="sim-kpi accent"><small>True Future Cost</small><strong data-out="oc">₹5.47 L</strong></div>
          <div class="sim-kpi"><small>Multiplier</small><strong data-out="mult">5.5×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Tag vs Real</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="tag" style="width:18%"></div></div><span class="sim-mini" data-out="tagp">18%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('amt', 'Purchase Price (₹k)', 10, 1000, 10, 100, 'k')}
          ${slider('r', 'Alt Return %', 4, 18, 0.5, 12, '%')}
          ${slider('yrs', 'Horizon (yrs)', 1, 35, 1, 15, ' yr')}
        </div>
        <div class="sim-status" data-out="note">Every ₹1 spent today silently gives up ₹5.47 of future wealth.</div>`;

    case 'sim-mn-dmu':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Base Spend</small><strong data-out="base">₹50k</strong></div>
          <div class="sim-kpi accent"><small>+Joy Jump</small><strong data-out="jump">+29%</strong></div>
          <div class="sim-kpi"><small>Joy / ₹10k</small><strong data-out="eff">High</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Base Utility</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="base" style="width:55%"></div></div><span class="sim-mini" data-out="basep">55%</span></div>
          <div class="sim-bar-row"><span>Extra Utility</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="ext" style="width:16%"></div></div><span class="sim-mini" data-out="extp">+16%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('base', 'Current Spend (₹k/mo)', 10, 500, 10, 50, 'k')}
          ${slider('add', 'Extra Spend (₹k/mo)', 5, 100, 5, 25, 'k')}
        </div>
        <div class="sim-status ok" data-out="note">Steep curve early (essentials); flat curve later (luxury upgrades).</div>`;

    case 'sim-mn-loss':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Gain Joy</small><strong data-out="gj">+10.0</strong></div>
          <div class="sim-kpi"><small>Loss Pain</small><strong data-out="lp">−22.5</strong></div>
          <div class="sim-kpi accent"><small>Net Feel</small><strong data-out="net">−12.5</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Gain Feel</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="g" style="width:44%"></div></div></div>
          <div class="sim-bar-row"><span>Loss Pain</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="l" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('gain', 'Win Amount (₹k)', 5, 100, 5, 10, 'k')}
          ${slider('loss', 'Loss Amount (₹k)', 5, 100, 5, 10, 'k')}
          ${slider('lam', 'Loss Aversion λ', 1, 3.5, 0.05, 2.25, '×')}
        </div>
        <div class="sim-status bad" data-out="note">You need at least ₹22.5k gain just to emotionally offset a ₹10k loss!</div>`;

    default:
      return '';
  }
}

export function updateSim(simId, el, h) {
  const { num, setOut, setBar, setNoteClass } = h;
  switch (simId) {
    case 'sim-mn-compound': {
      const sip = num('sip') * 1000;
      const rAnn = num('r') / 100;
      const yrs = num('yrs');
      const m = yrs * 12;
      const rm = rAnn / 12;
      const fv = rm === 0 ? sip * m : sip * (((1 + rm) ** m - 1) / rm) * (1 + rm);
      const inv = sip * m;
      const gain = Math.max(0, fv - inv);
      const invP = fv > 0 ? Math.round((inv / fv) * 100) : 100;
      const gainP = 100 - invP;
      const dbl = (72 / Math.max(0.5, num('r'))).toFixed(1);
      setOut('inv', fmtINR(inv));
      setOut('gain', fmtINR(gain));
      setOut('fv', fmtINR(fv));
      setOut('invp', `${invP}%`);
      setOut('gainp', `${gainP}%`);
      setBar('inv', invP, 'teal');
      setBar('gain', gainP, 'green');
      setOut('note', `At ${num('r')}%/yr, money doubles every ~${dbl} yrs. Compounding creates ${gainP}% of your final wealth!`);
      setNoteClass(gainP >= 60 ? 'ok' : 'warn');
      return true;
    }

    case 'sim-mn-tvm': {
      const fv = num('fv') * 100000;
      const r = num('r') / 100;
      const n = num('n');
      const pv = fv / ((1 + r) ** n);
      const pct = Math.round((pv / fv) * 100);
      setOut('fv', fmtINR(fv));
      setOut('pv', fmtINR(pv));
      setOut('disc', `${100 - pct}%`);
      setOut('pvp', `${pct}%`);
      setBar('pv', pct, pct >= 60 ? 'green' : pct >= 35 ? 'amber' : 'red');
      setOut('note', `${fmtINR(fv)} received in ${n} yr equals ${fmtINR(pv)} today at ${num('r')}% discount rate.`);
      setNoteClass(pct >= 60 ? 'ok' : 'warn');
      return true;
    }

    case 'sim-mn-inflation': {
      const amt = num('amt') * 1000;
      const inf = num('inf') / 100;
      const yrs = num('yrs');
      const real = amt / ((1 + inf) ** yrs);
      const need = amt * ((1 + inf) ** yrs);
      const pct = Math.round((real / amt) * 100);
      setOut('base', fmtINR(amt));
      setOut('real', fmtINR(real));
      setOut('need', fmtINR(need));
      setOut('powp', `${pct}%`);
      setBar('pow', pct, pct >= 65 ? 'green' : pct >= 40 ? 'amber' : 'red');
      setOut('note', `Cash keeps its face value, yet loses ${100 - pct}% of real buying power in ${yrs} yrs at ${num('inf')}%/yr.`);
      setNoteClass(pct < 50 ? 'bad' : 'warn');
      return true;
    }

    case 'sim-mn-wealth': {
      const inc = num('inc') * 100000;
      const sr = num('sr') / 100;
      const r = num('r') / 100;
      const yrs = num('yrs');
      const save = inc * sr;
      const spend = inc - save;
      const nw = r === 0 ? save * yrs : save * (((1 + r) ** yrs - 1) / r);
      const runway = spend > 0 ? nw / spend : 99;
      setOut('spend', fmtINR(spend));
      setOut('nw', fmtINR(nw));
      setOut('runway', `${runway.toFixed(1)} yr`);
      setOut('srp', `${Math.round(sr * 100)}%`);
      setBar('sr', Math.min(100, sr * 100), sr >= 0.4 ? 'green' : sr >= 0.2 ? 'teal' : 'amber');
      if (runway >= 25) {
        setOut('note', `Financial Independence zone! ${runway.toFixed(1)}× annual spend can fund life indefinitely (4% rule).`);
        setNoteClass('ok');
      } else {
        setOut('note', `Saving ${Math.round(sr * 100)}% builds ${runway.toFixed(1)} years of freedom runway. Raise savings rate to speed FI.`);
        setNoteClass(runway >= 5 ? 'ok' : 'warn');
      }
      return true;
    }

    case 'sim-mn-mos': {
      const val = num('val');
      const px = num('px');
      const err = num('err') / 100;
      const rawMos = Math.round(((val - px) / val) * 100);
      const stressVal = val * (1 - err);
      const trueBuf = Math.round(((stressVal - px) / stressVal) * 100);
      const pvPct = Math.min(100, Math.round((px / val) * 100));
      setOut('mos', `${rawMos >= 0 ? '+' : ''}${rawMos}%`);
      setOut('stress', fmtINR(stressVal));
      setOut('buf', `${trueBuf >= 0 ? '+' : ''}${trueBuf}%`);
      setOut('pvp', `${pvPct}%`);
      setBar('pv', pvPct, trueBuf >= 10 ? 'green' : rawMos >= 0 ? 'amber' : 'red');
      if (trueBuf >= 0) {
        setOut('note', `Built to survive mistakes: even if value drops ${num('err')}% to ${fmtINR(stressVal)}, you still beat fair value.`);
        setNoteClass('ok');
      } else if (rawMos > 0) {
        setOut('note', `Thin cushion! Looks cheap on paper (+${rawMos}%), yet overpriced if estimate errs by ${num('err')}%.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Negative margin of safety (${rawMos}%). Overpaying leaves zero room for surprises.`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-mn-asym': {
      const p = num('p') / 100;
      const g = num('gain') * 100;
      const l = num('loss');
      const ev = p * g - (1 - p) * l;
      const ratio = g / Math.max(1, l);
      const prof = ratio >= 2.5 ? 'Convex' : ratio >= 1 ? 'Balanced' : 'Fragile';
      setOut('ratio', `${ratio.toFixed(1)}×`);
      setOut('ev', `${ev >= 0 ? '+' : ''}₹${Math.round(ev)}`);
      setOut('prof', prof);
      setOut('pp', `${Math.round(p * 100)}%`);
      setBar('p', p * 100, ev >= 0 ? 'teal' : 'red');
      if (ev >= 20) {
        setOut('note', `Strong asymmetric bet: +₹${Math.round(ev)} EV per ₹100 stake (${ratio.toFixed(1)}× reward/risk).`);
        setNoteClass('ok');
      } else if (ev >= 0) {
        setOut('note', `Slightly positive EV (+₹${Math.round(ev)}). Keep stake small enough to survive losing streaks.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Negative EV (₹${Math.round(ev)}). Unfavorable odds or fragile downside — pass!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-mn-revert': {
      const mean = num('mean');
      const cur = num('cur');
      const spd = num('spd') / 100;
      const next = cur + (mean - cur) * spd;
      const gapPct = Math.round(((cur - mean) / mean) * 100);
      setOut('cur', `${cur}×`);
      setOut('mean', `${mean}×`);
      setOut('next', `${next.toFixed(1)}×`);
      setOut('gapp', `${gapPct >= 0 ? '+' : ''}${gapPct}%`);
      setBar('gap', Math.min(100, Math.abs(gapPct)), gapPct > 35 ? 'red' : gapPct < -25 ? 'green' : 'amber');
      if (gapPct > 30) {
        setOut('note', `Stretched above mean (+${gapPct}%): gravity pulls P/E toward ${next.toFixed(1)}× unless moat keeps compounding.`);
        setNoteClass('bad');
      } else if (gapPct < -20) {
        setOut('note', `Depressed below mean (${gapPct}%): potential rebound toward ${next.toFixed(1)}× if business survives.`);
        setNoteClass('ok');
      } else {
        setOut('note', `Near long-run equilibrium (${mean}×). Future return tracks underlying earnings growth.`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-mn-debt': {
      const cred = num('cred');
      const inc = num('inc');
      const rate = num('rate');
      const gap = cred - inc;
      const heat = Math.max(0, Math.min(100, Math.round((gap + 5) * 4.5 + rate * 3)));
      let phase = 'Early Cycle', stress = 'Low', cls = 'ok', msg = 'Healthy credit expanding alongside real income growth.';
      if (heat >= 75) {
        phase = 'Peak / Tight'; stress = 'Severe'; cls = 'bad';
        msg = 'Borrowing far outpaces income while rates bite — classic late-cycle deleveraging risk.';
      } else if (heat >= 50) {
        phase = 'Late Boom'; stress = 'Rising'; cls = 'warn';
        msg = 'Credit fueling asset prices faster than incomes. Keep personal debt light & watch rates.';
      } else if (cred < 0) {
        phase = 'Deleveraging'; stress = 'Resetting'; cls = 'warn';
        msg = 'Debt shrinking relative to income — painful short-term, sets up next clean expansion.';
      }
      setOut('gap', `${gap >= 0 ? '+' : ''}${gap}%`);
      setOut('stress', stress);
      setOut('phase', phase);
      setOut('heatp', `${heat}`);
      setBar('heat', heat, cls === 'bad' ? 'red' : cls === 'warn' ? 'amber' : 'green');
      setOut('note', msg);
      setNoteClass(cls);
      return true;
    }

    case 'sim-mn-opp': {
      const amt = num('amt') * 1000;
      const r = num('r') / 100;
      const yrs = num('yrs');
      const oc = amt * ((1 + r) ** yrs);
      const mult = oc / amt;
      const tagPct = Math.max(2, Math.round((amt / oc) * 100));
      setOut('tag', fmtINR(amt));
      setOut('oc', fmtINR(oc));
      setOut('mult', `${mult.toFixed(1)}×`);
      setOut('tagp', `${tagPct}%`);
      setBar('tag', tagPct, mult >= 4 ? 'red' : mult >= 2 ? 'amber' : 'teal');
      setOut('note', `Sticker price is ${fmtINR(amt)}, true opportunity cost is ${fmtINR(oc)} (${mult.toFixed(1)}×) after ${yrs} yrs @ ${num('r')}%.`);
      setNoteClass(mult >= 4 ? 'warn' : 'ok');
      return true;
    }

    case 'sim-mn-dmu': {
      const base = num('base');
      const add = num('add');
      const u = (x) => Math.log(1 + x / 15);
      const uBase = u(base);
      const uNew = u(base + add);
      const jumpPct = Math.round(((uNew - uBase) / uBase) * 100);
      const per10k = (uNew - uBase) / (add / 10);
      const eff = per10k >= 0.08 ? 'High' : per10k >= 0.03 ? 'Medium' : 'Tiny';
      const maxU = u(600);
      setOut('base', `₹${base}k`);
      setOut('jump', `+${jumpPct}%`);
      setOut('eff', eff);
      setOut('basep', `${Math.round((uBase / maxU) * 100)}%`);
      setOut('extp', `+${Math.round(((uNew - uBase) / maxU) * 100)}%`);
      setBar('base', Math.min(100, (uBase / maxU) * 100), 'teal');
      setBar('ext', Math.min(100, ((uNew - uBase) / maxU) * 100), eff === 'High' ? 'green' : eff === 'Medium' ? 'amber' : 'red');
      setOut('note', `Adding ₹${add}k on top of ₹${base}k/mo delivers ${eff.toLowerCase()} marginal satisfaction (+${jumpPct}% utility).`);
      setNoteClass(eff === 'Tiny' ? 'warn' : 'ok');
      return true;
    }

    case 'sim-mn-loss': {
      const gain = num('gain');
      const loss = num('loss');
      const lam = num('lam');
      const gj = gain;
      const lp = loss * lam;
      const net = gj - lp;
      const maxV = Math.max(gj, lp, 1);
      setOut('gj', `+${gj.toFixed(1)}`);
      setOut('lp', `−${lp.toFixed(1)}`);
      setOut('net', `${net >= 0 ? '+' : '−'}${Math.abs(net).toFixed(1)}`);
      setBar('g', Math.round((gj / maxV) * 100), 'green');
      setBar('l', Math.round((lp / maxV) * 100), 'red');
      setOut('note', `At λ=${lam.toFixed(2)}×, a ₹${loss}k loss requires ₹${(loss * lam).toFixed(1)}k gain just to feel emotionally break-even!`);
      setNoteClass(net >= 0 ? 'ok' : 'bad');
      return true;
    }

    default:
      return false;
  }
}

export function clickSim() {
  return false;
}
