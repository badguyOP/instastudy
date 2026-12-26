// ============================================================
// InstaStudy Interactive Simulators — Track 10: Marketing (3 labs)
// Pure vanilla JS, zero dependencies, instant live feedback.
// ============================================================

export const SIMS_MAP = {
  'mkt-1': { simId: 'sim-mkt-retention', title: 'Try it: Streak & Retention Curve Lab' },
  'mkt-2': { simId: 'sim-mkt-ctr',       title: 'Try it: Thumbnail + Title CTR Scorer' },
  'mkt-8': { simId: 'sim-mkt-value',     title: 'Try it: Hormozi Value Equation Lab' }
};

export const SIMS_PDF = {
  'sim-mkt-retention': 'Interactive lab: tune Day-1 friction, Streak Freeze safety, and smart push timing to see Day-30 retention.',
  'sim-mkt-ctr':       'Interactive lab: balance curiosity gap, visual clarity, and clutter penalty to estimate relative CTR.',
  'sim-mkt-value':     'Interactive lab: tune Dream Outcome, Likelihood, Time Delay, and Effort to compute perceived offer value.'
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

export function renderSim(simId) {
  switch (simId) {
    case 'sim-mkt-retention':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Day 1</small><strong data-out="d1">64%</strong></div>
          <div class="sim-kpi"><small>Day 7</small><strong data-out="d7">42%</strong></div>
          <div class="sim-kpi accent"><small>Day 30</small><strong data-out="d30">28%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>D1 Active</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="d1" style="width:64%"></div></div></div>
          <div class="sim-bar-row"><span>D30 Habit</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="d30" style="width:28%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('win', 'First-Win Min', 1, 20, 1, 2, ' min')}
          ${slider('streak', 'Streak Pull (0–10)', 0, 10, 1, 8, '')}
          ${slider('freeze', 'Streak Freeze (0–1)', 0, 1, 1, 1, '')}
        </div>
        <div class="sim-status ok" data-out="note">2-min first win + forgiving Streak Freeze locks habits across busy days!</div>`;

    case 'sim-mkt-ctr':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Clarity</small><strong data-out="clr">9/10</strong></div>
          <div class="sim-kpi accent"><small>Est. CTR</small><strong data-out="ctr">11.4%</strong></div>
          <div class="sim-kpi"><small>Grade</small><strong data-out="grd">Viral</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Click Pull</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="ctr" style="width:76%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('gap', 'Curiosity Gap', 1, 10, 1, 8, '/10')}
          ${slider('clr', '0.2s Clarity', 1, 10, 1, 9, '/10')}
          ${slider('words', 'Words on Thumb', 0, 12, 1, 2, '')}
        </div>
        <div class="sim-status ok" data-out="note">Clean visual story + 2 words beats cluttered 10-word collage every time.</div>`;

    case 'sim-mkt-value':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Top (D×L)</small><strong data-out="top">72</strong></div>
          <div class="sim-kpi"><small>Bottom (T×E)</small><strong data-out="bot">6</strong></div>
          <div class="sim-kpi accent"><small>Value Score</small><strong data-out="val">12.0×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Offer Power</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="val" style="width:60%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('dream', 'Dream Outcome', 1, 10, 1, 9, '/10')}
          ${slider('like', 'Likelihood Proof', 1, 10, 1, 8, '/10')}
          ${slider('time', 'Time Delay', 1, 10, 1, 3, '/10')}
          ${slider('eff', 'Effort & Pain', 1, 10, 1, 2, '/10')}
        </div>
        <div class="sim-status ok" data-out="note">Grand Slam territory! Speed + low effort sends perceived value soaring.</div>`;

    default:
      return '';
  }
}

export function updateSim(simId, el, h) {
  const { num, setOut, setBar, setNoteClass } = h;
  switch (simId) {
    case 'sim-mkt-retention': {
      const winMin = num('win');
      const streak = num('streak');
      const freeze = num('freeze');
      const d1 = Math.max(18, Math.min(82, Math.round(74 - winMin * 2.4)));
      const d7 = Math.max(8, Math.min(d1 - 4, Math.round(d1 * (0.38 + streak * 0.032))));
      const d30 = Math.max(3, Math.min(d7 - 2, Math.round(d7 * (0.28 + streak * 0.028 + freeze * 0.14))));
      setOut('d1', `${d1}%`);
      setOut('d7', `${d7}%`);
      setOut('d30', `${d30}%`);
      setBar('d1', d1, d1 >= 55 ? 'teal' : 'amber');
      setBar('d30', d30, d30 >= 22 ? 'green' : d30 >= 12 ? 'amber' : 'red');
      setOut('note', d30 >= 22
        ? `Strong habit loop! Tiny ${winMin}-min win + ${freeze ? 'Streak Freeze' : 'streaks'} retains ${d30}% at Day 30.`
        : winMin > 8
          ? `Day-1 friction (${winMin} min) is killing starters. Cut first lesson under 3 minutes!`
          : `Turn on Streak Freeze or boost streak rewards to prevent post-miss churn.`);
      setNoteClass(d30 >= 22 ? 'ok' : d30 >= 12 ? 'warn' : 'bad');
      return true;
    }

    case 'sim-mkt-ctr': {
      const gap = num('gap');
      const clr = num('clr');
      const words = num('words');
      const clutterPenalty = Math.max(0, words - 3) * 0.75;
      const ctr = Math.max(1.2, Math.min(15.8, (gap * 0.72 + clr * 0.72 - clutterPenalty)));
      const grd = ctr >= 10 ? 'Viral' : ctr >= 7 ? 'Strong' : ctr >= 4.5 ? 'Average' : 'Weak';
      setOut('clr', `${clr}/10`);
      setOut('ctr', `${ctr.toFixed(1)}%`);
      setOut('grd', grd);
      setBar('ctr', Math.round((ctr / 15) * 100), ctr >= 9 ? 'green' : ctr >= 6 ? 'amber' : 'red');
      setOut('note', words > 4
        ? `Too much text (${words} words) adds −${clutterPenalty.toFixed(1)}% clutter penalty. Cut to 0–3 bold words!`
        : ctr >= 9
          ? `Elite packaging (~${ctr.toFixed(1)}% CTR): crisp 0.2s story + strong curiosity gap.`
          : `Boost either instant visual clarity or the title’s open curiosity loop.`);
      setNoteClass(ctr >= 9 ? 'ok' : ctr >= 5.5 ? 'warn' : 'bad');
      return true;
    }

    case 'sim-mkt-value': {
      const d = num('dream');
      const l = num('like');
      const t = num('time');
      const e = num('eff');
      const top = d * l;
      const bot = Math.max(1, t * e);
      const val = top / bot;
      const pct = Math.min(100, Math.round((val / 25) * 100));
      setOut('top', `${top}`);
      setOut('bot', `${bot}`);
      setOut('val', `${val.toFixed(1)}×`);
      setBar('val', pct, val >= 10 ? 'green' : val >= 3 ? 'amber' : 'red');
      setOut('note', val >= 10
        ? `Grand Slam Offer (${val.toFixed(1)}×)! High certainty + fast, low-effort win kills price pushback.`
        : val >= 3
          ? `Solid offer (${val.toFixed(1)}×). Shrinking Time Delay or Effort by 1 notch multiplies value fast!`
          : `Weak offer (${val.toFixed(1)}×) — buyers perceive slow, risky hard work. Cut friction first.`);
      setNoteClass(val >= 10 ? 'ok' : val >= 3 ? 'warn' : 'bad');
      return true;
    }

    default:
      return false;
  }
}

export function clickSim() {
  return false;
}
