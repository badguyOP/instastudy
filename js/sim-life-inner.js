// ============================================================
// InstaStudy Interactive Simulators — Life & Inner Game (12 labs)
// Track 6 (life-1, 4, 7, 33, 34, 35) + Track 7 (ig-3, 4, 6, 7, 18, 30)
// Does NOT touch existing life-2, life-41, or life-43 in simulators.js.
// ============================================================

export const SIMS_MAP = {
  'life-1':  { simId: 'sim-first-principles', title: 'Try it: First-Principles Price Decomposer' },
  'life-4':  { simId: 'sim-second-order',     title: 'Try it: 1st vs 2nd/3rd-Order Payoff' },
  'life-7':  { simId: 'sim-bayes',            title: 'Try it: Bayes Base-Rate Lab' },
  'life-33': { simId: 'sim-shannon',          title: 'Try it: Surprise & Entropy Meter' },
  'life-34': { simId: 'sim-feedback',         title: 'Try it: Feedback Loop Stability' },
  'life-35': { simId: 'sim-chaos',            title: 'Try it: Butterfly Divergence Lab' },
  'ig-3':    { simId: 'sim-sunk-cost',        title: 'Try it: Forward-Only EV (Ignore Sunk)' },
  'ig-4':    { simId: 'sim-competence',       title: 'Try it: Calibration & Edge Check' },
  'ig-6':    { simId: 'sim-antifragile',      title: 'Try it: Volatility Stress Test' },
  'ig-7':    { simId: 'sim-nash',             title: 'Try it: 2×2 Nash Equilibrium Lab' },
  'ig-18':   { simId: 'sim-mimetic',          title: 'Try it: Intrinsic vs Mimetic Score' },
  'ig-30':   { simId: 'sim-deep-work',        title: 'Try it: Attention Residue Calculator' }
};

export const SIMS_PDF = {
  'sim-first-principles': 'Interactive lab: compare market analogy price vs raw materials + assembly + fair margin floor.',
  'sim-second-order':     'Interactive lab: weigh immediate payoff vs delayed compounding/decay effects over horizon yrs.',
  'sim-bayes':            'Interactive lab: tune prior %, sensitivity %, and false-positive % to see true P(H|E).',
  'sim-shannon':          'Interactive lab: slide event probability p to inspect surprise bits -log2(p) and entropy H(p).',
  'sim-feedback':         'Interactive lab: vary loop gain g (0.2x-1.8x) and cycles to compare dampening vs runaway.',
  'sim-chaos':            'Interactive lab: tune initial diff epsilon, Lyapunov exponent, and steps for divergence & horizon.',
  'sim-sunk-cost':        'Interactive lab: separate sunk money from forward EV (future value - remaining cost) vs alt use.',
  'sim-competence':       'Interactive lab: compare self-confidence % against true hit rate % to flag overconfidence.',
  'sim-antifragile':      'Interactive lab: stress-test Fragile, Robust, and Antifragile profiles across volatility sigma.',
  'sim-nash':             'Interactive lab: explore 2x2 strategy cells across 4 games and spot pure Nash equilibria & traps.',
  'sim-mimetic':          'Interactive lab: balance intrinsic value, crowd hype %, and imitation cost % for net fulfillment.',
  'sim-deep-work':        'Interactive lab: see how ping interruptions & switch minutes cut true deep hours and output.'
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

const NASH_GAMES = {
  pd: {
    label: 'Prisoner’s Dilemma',
    rNames: ['Silent', 'Confess'],
    cNames: ['Silent', 'Confess'],
    m: [
      [[3, 3], [0, 5]],
      [[5, 0], [1, 1]]
    ],
    note: 'Both Silent pays +3/+3, yet solo temptation pulls both into (+1/+1).'
  },
  coord: {
    label: 'Tech Standard',
    rNames: ['Std A', 'Std B'],
    cNames: ['Std A', 'Std B'],
    m: [
      [[5, 5], [0, 0]],
      [[0, 0], [4, 4]]
    ],
    note: 'Matching wins; (A,A) and (B,B) are both stable Nash equilibria.'
  },
  chicken: {
    label: 'Price War / Chicken',
    rNames: ['Hold', 'Cut'],
    cNames: ['Hold', 'Cut'],
    m: [
      [[3, 3], [1, 5]],
      [[5, 1], [-4, -4]]
    ],
    note: 'Mutual Hold is fragile; mutual Cut crashes both (−4/−4).'
  },
  mp: {
    label: 'Matching Pennies',
    rNames: ['Heads', 'Tails'],
    cNames: ['Heads', 'Tails'],
    m: [
      [[1, -1], [-1, 1]],
      [[-1, 1], [1, -1]]
    ],
    note: 'Zero-sum game: NO pure-strategy Nash exists—must randomize!'
  }
};

function isNashCell(m, r, c) {
  const p1Best = m[r][c][0] >= m[1 - r][c][0];
  const p2Best = m[r][c][1] >= m[r][1 - c][1];
  return p1Best && p2Best;
}

function isParetoDominated(m, r, c) {
  const cur = m[r][c];
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      if (i === r && j === c) continue;
      const alt = m[i][j];
      if (alt[0] > cur[0] && alt[1] > cur[1]) return true;
    }
  }
  return false;
}

function fmtSigned(v, dec = 0) {
  const abs = Math.abs(v).toFixed(dec);
  if (Number(abs) === 0) return dec > 0 ? (0).toFixed(dec) : '0';
  return `${v > 0 ? '+' : '−'}${abs}`;
}

function fmtMult(v) {
  if (v >= 1e6) return `${v.toExponential(1)}×`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}k×`;
  if (v >= 10) return `${Math.round(v)}×`;
  return `${v.toFixed(2)}×`;
}

export function renderSim(simId, cardId) {
  void cardId;
  switch (simId) {
    case 'sim-first-principles':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Floor Price</small><strong data-out="floor">$180</strong></div>
          <div class="sim-kpi"><small>Market Price</small><strong data-out="market">$600</strong></div>
          <div class="sim-kpi accent"><small>Savings Gap</small><strong data-out="gap">70%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Floor</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="floor" style="width:30%"></div></div></div>
          <div class="sim-bar-row"><span>Market</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="market" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('market', 'Market ($)', 100, 1000, 10, 600)}
          ${slider('raw', 'Materials ($)', 10, 400, 5, 80)}
          ${slider('asm', 'Assembly ($)', 10, 400, 5, 70)}
          ${slider('margin', 'Fair margin', 0, 60, 5, 20, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Huge 70% first-principles wedge ($420 above commodity floor)!</div>`;

    case 'sim-second-order':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>1st-Order</small><strong data-out="first">+40</strong></div>
          <div class="sim-kpi"><small>2nd/3rd-Ord</small><strong data-out="second">−73</strong></div>
          <div class="sim-kpi accent"><small>Net Score</small><strong data-out="net">−33</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>1st-Order</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="first" style="width:55%"></div></div></div>
          <div class="sim-bar-row"><span>Delayed</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="second" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('first', 'Now payoff', -50, 100, 5, 40)}
          ${slider('side', 'Delayed / yr', -40, 40, 2, -12)}
          ${slider('yrs', 'Horizon', 1, 15, 1, 5, ' yr')}
          ${slider('rate', 'Compound', 0, 30, 5, 10, '%')}
        </div>
        <div class="sim-status bad" data-out="note">Classic trap: +40 today turns into −33 net after 5 yrs of compounding drag.</div>`;

    case 'sim-bayes':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Prior P(H)</small><strong data-out="prior">1.0%</strong></div>
          <div class="sim-kpi"><small>Sensitivity</small><strong data-out="sens">95.0%</strong></div>
          <div class="sim-kpi accent"><small>True P(H|E)</small><strong data-out="post">16.1%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>True Pos</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="tp" style="width:16%"></div></div></div>
          <div class="sim-bar-row"><span>False Pos</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="fp" style="width:84%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('prior', 'Base rate', 0.1, 50, 0.1, 1, '%')}
          ${slider('sens', 'Sensitivity', 50, 99.5, 0.5, 95, '%')}
          ${slider('fp', 'False pos', 0.1, 30, 0.1, 5, '%')}
        </div>
        <div class="sim-status bad" data-out="note">Base-rate fallacy! Only 16 in 100 positive tests are real—84 are false alarms.</div>`;

    case 'sim-shannon':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Surprise</small><strong data-out="surp">3.32 b</strong></div>
          <div class="sim-kpi"><small>Entropy H(p)</small><strong data-out="ent">0.47 b</strong></div>
          <div class="sim-kpi"><small>Rarity</small><strong data-out="odds">1 in 10</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Surprise / 7b</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="surp" style="width:47%"></div></div></div>
          <div class="sim-bar-row"><span>H(p) / 1.0b</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="ent" style="width:47%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('p', 'Prob (p)', 0.01, 0.99, 0.01, 0.10)}
        </div>
        <div class="sim-status ok" data-out="note">Rare event (10%): carries 3.32 bits of surprise—far more than a routine guess.</div>`;

    case 'sim-feedback':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Mid Step</small><strong data-out="mid">1.95×</strong></div>
          <div class="sim-kpi"><small>Final Level</small><strong data-out="fin">3.81×</strong></div>
          <div class="sim-kpi accent"><small>Regime</small><strong data-out="regime">RUNAWAY</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Start</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="start" style="width:26%"></div></div></div>
          <div class="sim-bar-row"><span>Mid</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="mid" style="width:51%"></div></div></div>
          <div class="sim-bar-row"><span>Final</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="fin" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('gain', 'Loop gain', 0.2, 1.8, 0.05, 1.25, '×')}
          ${slider('steps', 'Cycles (n)', 2, 12, 1, 6)}
        </div>
        <div class="sim-status bad" data-out="note">Reinforcing loop (g &gt; 1): grows to 3.81× in 6 cycles—dampen before overflow!</div>`;

    case 'sim-chaos':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Divergence</small><strong data-out="div">67×</strong></div>
          <div class="sim-kpi"><small>Error Δ(t)</small><strong data-out="err">0.33</strong></div>
          <div class="sim-kpi accent"><small>Horizon</small><strong data-out="horz">15.1 t</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Err vs 1.0</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="err" style="width:33%"></div></div></div>
          <div class="sim-bar-row"><span>t / Horizon</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="horz" style="width:79%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('eps', 'Init diff ε', 0.001, 0.05, 0.001, 0.005)}
          ${slider('lam', 'Lyapunov λ', 0.05, 1.0, 0.05, 0.35)}
          ${slider('steps', 'Steps (t)', 2, 30, 1, 12)}
        </div>
        <div class="sim-status warn" data-out="note">Error doubles every 2.0 steps—forecast goes blind past t = 15.1.</div>`;

    case 'sim-sunk-cost':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Sunk (Drop)</small><strong data-out="sunk">$500</strong></div>
          <div class="sim-kpi"><small>Forward EV</small><strong data-out="fwd">+$50</strong></div>
          <div class="sim-kpi accent"><small>Decision</small><strong data-out="dec">SWITCH</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Continue</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="cont" style="width:50%"></div></div></div>
          <div class="sim-bar-row"><span>Best Alt</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="alt" style="width:100%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('sunk', 'Spent ($)', 0, 1000, 25, 500)}
          ${slider('rem', 'Remain ($)', 0, 500, 10, 150)}
          ${slider('val', 'Future ($)', 0, 800, 10, 200)}
          ${slider('alt', 'Alt use ($)', 0, 400, 10, 100)}
        </div>
        <div class="sim-status warn" data-out="note">Ignore $500 sunk! Forward EV (+$50) trails Alt Use (+$100) by $50.</div>`;

    case 'sim-competence':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Confidence</small><strong data-out="conf">85%</strong></div>
          <div class="sim-kpi"><small>True Hit</small><strong data-out="hit">45%</strong></div>
          <div class="sim-kpi accent"><small>Gap</small><strong data-out="gap">+40 pp</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Confidence</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="conf" style="width:85%"></div></div></div>
          <div class="sim-bar-row"><span>True Hit</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="hit" style="width:45%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('conf', 'Confidence', 5, 100, 5, 85, '%')}
          ${slider('hit', 'True hit', 5, 100, 5, 45, '%')}
        </div>
        <div class="sim-status bad" data-out="note">Overconfidence alert (+40 pp)! You’re betting outside your real circle.</div>`;

    case 'sim-antifragile':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Payoff</small><strong data-out="score">124</strong></div>
          <div class="sim-kpi"><small>vs Calm</small><strong data-out="delta">+24</strong></div>
          <div class="sim-kpi accent"><small>Tail (1.5σ)</small><strong data-out="tail">+57</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Payoff</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="score" style="width:56%"></div></div></div>
          <div class="sim-bar-row"><span>Tail Impact</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="tail" style="width:57%"></div></div></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>System:</label>
            <select data-sim-select="profile" class="sim-select">
              <option value="fragile">Fragile (concave)</option>
              <option value="robust">Robust (flat)</option>
              <option value="antifragile" selected>Antifragile (convex)</option>
            </select>
          </div>
          ${slider('sigma', 'Volatility σ', 0, 100, 5, 45, '%')}
        </div>
        <div class="sim-status ok" data-out="note">Convex upside: shocks fuel +24 now and +57 in extreme 1.5σ tails!</div>`;

    case 'sim-nash':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>You (P1)</small><strong data-out="p1">+1</strong></div>
          <div class="sim-kpi"><small>Other (P2)</small><strong data-out="p2">+1</strong></div>
          <div class="sim-kpi accent"><small>Cell State</small><strong data-out="nash">NASH TRAP</strong></div>
        </div>
        <div class="sim-mini" data-out="matrix"></div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Game:</label>
            <select data-sim-select="game" class="sim-select">
              <option value="pd" selected>Prisoner’s Dilemma</option>
              <option value="coord">Tech Standard (2 Nash)</option>
              <option value="chicken">Price War / Chicken</option>
              <option value="mp">Matching Pennies (0 Nash)</option>
            </select>
          </div>
          <div class="sim-btn-row">
            <button type="button" class="sim-btn" data-sim-btn="nash-00">A / A</button>
            <button type="button" class="sim-btn" data-sim-btn="nash-01">A / B</button>
            <button type="button" class="sim-btn" data-sim-btn="nash-10">B / A</button>
            <button type="button" class="sim-btn primary" data-sim-btn="nash-11">B / B</button>
          </div>
        </div>
        <div class="sim-status warn" data-out="note">Nash equilibrium, yet Pareto-dominated! Solo defection keeps both stuck.</div>`;

    case 'sim-mimetic':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Net Fulfill</small><strong data-out="net">−7</strong></div>
          <div class="sim-kpi"><small>Status Pull</small><strong data-out="pull">81</strong></div>
          <div class="sim-kpi accent"><small>Verdict</small><strong data-out="verd">STATUS TRAP</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Intrinsic</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="intr" style="width:35%"></div></div></div>
          <div class="sim-bar-row"><span>Status Pull</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="pull" style="width:81%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('intrinsic', 'Intrinsic', 0, 100, 5, 35)}
          ${slider('hype', 'Crowd hype', 0, 100, 5, 85, '%')}
          ${slider('cost', 'Imit. cost', 0, 100, 5, 70, '%')}
        </div>
        <div class="sim-status bad" data-out="note">Status trap: hype (81) towers +46 pts over inner value (35). Borrowed want?</div>`;

    case 'sim-deep-work':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Deep Hours</small><strong data-out="deep">1.5 hr</strong></div>
          <div class="sim-kpi"><small>Fragmented</small><strong data-out="frag">75%</strong></div>
          <div class="sim-kpi"><small>Eff. Output</small><strong data-out="eff">25%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Deep Work</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="deep" style="width:25%"></div></div></div>
          <div class="sim-bar-row"><span>Lost Time</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="lost" style="width:75%"></div></div></div>
        </div>
        <div class="sim-controls">
          ${slider('hrs', 'Available', 1, 10, 0.5, 6, ' hr')}
          ${slider('pings', 'Pings / hr', 0, 12, 0.5, 3, ' /hr')}
          ${slider('swMin', 'Switch cost', 5, 30, 1, 15, ' min')}
        </div>
        <div class="sim-status bad" data-out="note">Avg gap: 20 min between pings. 45 min/hr vanishes to attention residue!</div>`;

    default:
      return null;
  }
}

export function updateSim(simId, el, h) {
  const { getNum, getSel, setOut, setHtml, setNoteClass, setBar, stateMap } = h;

  switch (simId) {
    case 'sim-first-principles': {
      const market = getNum('market', 600);
      const raw = getNum('raw', 80);
      const asm = getNum('asm', 70);
      const margin = getNum('margin', 20);
      const floor = (raw + asm) * (1 + margin / 100);
      const savings = market - floor;
      const pct = (savings / Math.max(market, 1)) * 100;
      const scale = Math.max(market, floor, 1);

      setOut('floor', `$${Math.round(floor)}`);
      setOut('market', `$${Math.round(market)}`);
      setOut('gap', `${pct >= 0 ? '' : '−'}${Math.round(Math.abs(pct))}%`);
      setBar('floor', (floor / scale) * 100, 'teal');
      setBar('market', (market / scale) * 100, pct >= 40 ? 'green' : pct >= 10 ? 'amber' : 'red');

      if (pct >= 40) {
        setOut('note', `Huge ${Math.round(pct)}% first-principles wedge ($${Math.round(savings)} above commodity floor)!`);
        setNoteClass('ok');
      } else if (pct >= 10) {
        setOut('note', `Moderate ${Math.round(pct)}% gap ($${Math.round(savings)}). Look for hidden bundling or brand tax.`);
        setNoteClass('warn');
      } else if (pct >= 0) {
        setOut('note', `Tight ${Math.round(pct)}% spread—analogy pricing is already near physics floor.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Floor exceeds market by $${Math.round(-savings)}—subsidized or scale-advantage pricing!`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-second-order': {
      const first = getNum('first', 40);
      const side = getNum('side', -12);
      const yrs = Math.max(1, Math.round(getNum('yrs', 5)));
      const rate = getNum('rate', 10) / 100;
      let delayed = 0;
      for (let t = 1; t <= yrs; t++) {
        delayed += side * Math.pow(1 + rate, t - 1);
      }
      const net = first + delayed;
      const scale = Math.max(Math.abs(first), Math.abs(delayed), 20);

      setOut('first', fmtSigned(Math.round(first)));
      setOut('second', fmtSigned(Math.round(delayed)));
      setOut('net', fmtSigned(Math.round(net)));
      setBar('first', (Math.abs(first) / scale) * 100, first >= 0 ? 'green' : 'red');
      setBar('second', (Math.abs(delayed) / scale) * 100, delayed >= 0 ? 'teal' : 'red');

      if (first > 0 && net < 0) {
        setOut('note', `Classic trap: ${fmtSigned(Math.round(first))} now turns into ${fmtSigned(Math.round(net))} net over ${yrs} yr.`);
        setNoteClass('bad');
      } else if (first < 0 && net > 0) {
        setOut('note', `Smart investment: ${fmtSigned(Math.round(first))} short-term pain compounds to ${fmtSigned(Math.round(net))} net!`);
        setNoteClass('ok');
      } else if (net >= 0) {
        setOut('note', `Aligned across orders: ${fmtSigned(Math.round(net))} net after ${yrs} yr (${Math.round(rate * 100)}%/yr curve).`);
        setNoteClass('ok');
      } else {
        setOut('note', `Negative on both orders (${fmtSigned(Math.round(net))} net over ${yrs} yr)—skip or redesign.`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-bayes': {
      const prior = getNum('prior', 1);
      const sens = getNum('sens', 95);
      const fp = getNum('fp', 5);
      const pH = prior / 100;
      const tp = pH * (sens / 100);
      const fpos = (1 - pH) * (fp / 100);
      const postPct = (tp / Math.max(tp + fpos, 1e-12)) * 100;
      const realOf100 = Math.round(postPct);
      const fakeOf100 = 100 - realOf100;

      setOut('prior', `${prior.toFixed(prior < 10 ? 1 : 0)}%`);
      setOut('sens', `${sens.toFixed(sens % 1 ? 1 : 0)}%`);
      setOut('post', `${postPct.toFixed(1)}%`);
      setBar('tp', postPct, postPct >= 60 ? 'green' : postPct >= 30 ? 'amber' : 'red');
      setBar('fp', 100 - postPct, 'red');

      if (postPct < 25) {
        setOut('note', `Base-rate fallacy! Only ${realOf100} in 100 positives are real—${fakeOf100} are false alarms.`);
        setNoteClass('bad');
      } else if (postPct < 60) {
        setOut('note', `Still risky: ${realOf100} real vs ${fakeOf100} false positives. Confirm with a 2nd test.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Strong signal: ~${realOf100} of 100 positive results are truly positive (${Math.round(sens - postPct)} pp below raw sens).`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-shannon': {
      const p = Math.max(0.01, Math.min(0.99, getNum('p', 0.1)));
      const surp = -Math.log2(p);
      const ent = -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
      const inv = 1 / p;
      const oddsTxt = inv >= 10 ? `1 in ${Math.round(inv)}` : `1 in ${inv.toFixed(1)}`;

      setOut('surp', `${surp.toFixed(2)} b`);
      setOut('ent', `${ent.toFixed(2)} b`);
      setOut('odds', oddsTxt);
      setBar('surp', (surp / 7) * 100, surp >= 4 ? 'red' : surp >= 2 ? 'amber' : 'teal');
      setBar('ent', ent * 100, ent >= 0.9 ? 'green' : 'teal');

      if (p >= 0.4 && p <= 0.6) {
        setOut('note', `Near max uncertainty! H(p) = ${ent.toFixed(2)} b (fair coin = 1.00 bit).`);
        setNoteClass('ok');
      } else if (p < 0.15) {
        setOut('note', `Rare event (${Math.round(p * 100)}%): carries ${surp.toFixed(2)} bits of surprise—high signal!`);
        setNoteClass('warn');
      } else if (p > 0.85) {
        setOut('note', `Almost certain (${Math.round(p * 100)}%): only ${surp.toFixed(2)} bits of new info when it hits.`);
        setNoteClass('ok');
      } else {
        setOut('note', `Moderate odds (${Math.round(p * 100)}%): ${surp.toFixed(2)} b surprise · ${ent.toFixed(2)} b avg entropy.`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-feedback': {
      const g = getNum('gain', 1.25);
      const steps = Math.max(2, Math.round(getNum('steps', 6)));
      const midN = Math.max(1, Math.round(steps / 2));
      const midVal = Math.pow(g, midN);
      const finVal = Math.pow(g, steps);

      setOut('mid', fmtMult(midVal));
      setOut('fin', fmtMult(finVal));

      if (g > 1.02) {
        const scale = Math.max(finVal, 1);
        setOut('regime', g >= 1.2 ? 'RUNAWAY' : 'AMPLIFY');
        setBar('start', (1 / scale) * 100, 'teal');
        setBar('mid', (midVal / scale) * 100, 'amber');
        setBar('fin', 100, g >= 1.2 ? 'red' : 'amber');
        setOut('note', `Reinforcing loop (${g.toFixed(2)}×/step): swells to ${fmtMult(finVal)} in ${steps} cycles—add damping!`);
        setNoteClass(g >= 1.2 ? 'bad' : 'warn');
      } else if (g < 0.98) {
        setOut('regime', 'DAMPENED');
        setBar('start', 100, 'teal');
        setBar('mid', midVal * 100, 'green');
        setBar('fin', finVal * 100, 'green');
        const pctLeft = Math.round(finVal * 100);
        setOut('note', `Balancing loop (${g.toFixed(2)}×/step): error shrinks to ${pctLeft}% of start—stable equilibrium.`);
        setNoteClass('ok');
      } else {
        setOut('regime', 'NEUTRAL');
        setBar('start', 65, 'teal');
        setBar('mid', 65, 'teal');
        setBar('fin', 65, 'teal');
        setOut('note', `Knife-edge (g ≈ 1.0): shocks neither fade nor blow up across ${steps} cycles.`);
        setNoteClass('warn');
      }
      return true;
    }

    case 'sim-chaos': {
      const eps = getNum('eps', 0.005);
      const lam = getNum('lam', 0.35);
      const steps = Math.round(getNum('steps', 12));
      const div = Math.exp(lam * steps);
      const err = eps * div;
      const horizon = Math.log(1 / Math.max(eps, 1e-6)) / Math.max(lam, 0.01);
      const dbl = Math.LN2 / Math.max(lam, 0.01);

      setOut('div', fmtMult(div));
      setOut('err', err >= 100 ? err.toExponential(1) : err.toFixed(err >= 10 ? 0 : 2));
      setOut('horz', `${horizon.toFixed(1)} t`);
      setBar('err', Math.min(100, err * 100), err >= 0.75 ? 'red' : err >= 0.25 ? 'amber' : 'green');
      setBar('horz', Math.min(100, (steps / Math.max(horizon, 0.1)) * 100), steps >= horizon ? 'red' : steps >= horizon * 0.7 ? 'amber' : 'teal');

      if (err >= 1) {
        setOut('note', `Past horizon (${horizon.toFixed(1)} t)! Tiny ε = ${eps} exploded ${fmtMult(div)}—forecast is blind.`);
        setNoteClass('bad');
      } else if (steps >= horizon * 0.65) {
        setOut('note', `Error doubles every ${dbl.toFixed(1)} steps—losing signal fast past t = ${horizon.toFixed(1)}.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Still predictable: Δ = ${err.toFixed(3)} (doubles every ${dbl.toFixed(1)} t; horizon ${horizon.toFixed(1)} t).`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-sunk-cost': {
      const sunk = getNum('sunk', 500);
      const rem = getNum('rem', 150);
      const val = getNum('val', 200);
      const alt = getNum('alt', 100);
      const fwd = val - rem;
      const diff = fwd - alt;
      const scale = Math.max(Math.abs(fwd), alt, 50);

      setOut('sunk', `$${Math.round(sunk)}`);
      setOut('fwd', `${fwd >= 0 ? '+' : '−'}$${Math.round(Math.abs(fwd))}`);
      setBar('cont', fwd > 0 ? (fwd / scale) * 100 : 12, fwd <= 0 ? 'red' : diff >= 0 ? 'green' : 'amber');
      setBar('alt', (alt / scale) * 100, 'teal');

      if (fwd <= 0) {
        setOut('dec', 'QUIT NOW');
        setOut('note', `Ignore $${Math.round(sunk)} sunk! Remaining cost beats future value by $${Math.round(-fwd)}—walk away.`);
        setNoteClass('bad');
      } else if (diff < 0) {
        setOut('dec', 'SWITCH');
        setOut('note', `Ignore $${Math.round(sunk)} sunk! Forward EV (+$${Math.round(fwd)}) trails Alt Use (+$${Math.round(alt)}) by $${Math.round(-diff)}.`);
        setNoteClass('warn');
      } else {
        setOut('dec', 'CONTINUE');
        setOut('note', `Rational go: forward EV (+$${Math.round(fwd)}) beats Alt Use (+$${Math.round(alt)}) by $${Math.round(diff)}.`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-competence': {
      const conf = getNum('conf', 85);
      const hit = getNum('hit', 45);
      const gap = conf - hit;

      setOut('conf', `${Math.round(conf)}%`);
      setOut('hit', `${Math.round(hit)}%`);
      setOut('gap', `${gap >= 0 ? '+' : '−'}${Math.round(Math.abs(gap))} pp`);
      setBar('conf', conf, gap > 15 ? 'red' : gap > 7 ? 'amber' : 'teal');
      setBar('hit', hit, hit >= 70 ? 'green' : hit >= 45 ? 'teal' : 'amber');

      if (hit < 40 && conf >= 65) {
        setOut('note', `Dunning-Kruger zone! ${Math.round(conf)}% confidence on a ${Math.round(hit)}% hit rate—seek fast feedback.`);
        setNoteClass('bad');
      } else if (gap > 15) {
        setOut('note', `Overconfidence alert (+${Math.round(gap)} pp)! Shrink bet size or step back inside your circle.`);
        setNoteClass('bad');
      } else if (gap > 7) {
        setOut('note', `Slightly optimistic (+${Math.round(gap)} pp). Track predictions to sharpen calibration.`);
        setNoteClass('warn');
      } else if (gap < -15) {
        setOut('note', `Imposter bias (${Math.round(gap)} pp)! Your true ${Math.round(hit)}% skill outpaces your confidence.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Well calibrated (within ${Math.round(Math.abs(gap))} pp)—you know the edge of your circle!`);
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-antifragile': {
      const profile = getSel('profile', 'antifragile');
      const sigma = getNum('sigma', 45);
      const calc = (s) => {
        if (profile === 'fragile') return 100 - 115 * s * s - 25 * s;
        if (profile === 'robust') return 100 - 12 * s;
        return 100 + 140 * s * s - 10 * s;
      };
      const score = calc(sigma / 100);
      const delta = score - 100;
      const tail = calc(Math.min(1.5, (sigma / 100) * 1.5)) - 100;

      setOut('score', `${Math.round(score)}`);
      setOut('delta', fmtSigned(Math.round(delta)));
      setOut('tail', fmtSigned(Math.round(tail)));
      setBar('score', Math.max(2, Math.min(100, (score / 220) * 100)), score < 75 ? 'red' : score < 95 ? 'amber' : score > 105 ? 'green' : 'teal');
      setBar('tail', Math.min(100, Math.abs(tail)), tail < -15 ? 'red' : tail < 0 ? 'amber' : 'green');

      if (profile === 'fragile') {
        setOut('note', sigma >= 35
          ? `Concave blowup! ${Math.round(sigma)}% stress cuts payoff to ${Math.round(score)} (1.5σ tail: ${fmtSigned(Math.round(tail))}).`
          : 'Looks fine in calm waters, but concave downside accelerates under big shocks.');
        setNoteClass(sigma >= 35 ? 'bad' : 'warn');
      } else if (profile === 'robust') {
        setOut('note', `Flat endurance: holds steady at ${Math.round(score)} under ${Math.round(sigma)}% σ—survives, rarely thrives.`);
        setNoteClass('ok');
      } else {
        setOut('note', sigma >= 20
          ? `Convex upside: shocks fuel ${fmtSigned(Math.round(delta))} now and ${fmtSigned(Math.round(tail))} in extreme 1.5σ tails!`
          : 'Tiny cost in dead calm—volatility is what unlocks antifragile upside.');
        setNoteClass(delta >= 0 ? 'ok' : 'warn');
      }
      return true;
    }

    case 'sim-nash': {
      const gameKey = getSel('game', 'pd');
      const g = NASH_GAMES[gameKey] || NASH_GAMES.pd;
      if (!stateMap.has(el)) stateMap.set(el, { r: 1, c: 1 });
      const st = stateMap.get(el);
      const r = st.r ? 1 : 0;
      const c = st.c ? 1 : 0;
      const [p1, p2] = g.m[r][c];
      const nash = isNashCell(g.m, r, c);
      const trapped = nash && isParetoDominated(g.m, r, c);

      setOut('p1', fmtSigned(p1));
      setOut('p2', fmtSigned(p2));
      setOut('nash', trapped ? 'NASH TRAP' : nash ? 'NASH ✓' : 'UNSTABLE');

      // Highlight selected cell button
      el.querySelectorAll('[data-sim-btn]').forEach((btn) => {
        btn.classList.toggle('primary', btn.getAttribute('data-sim-btn') === `nash-${r}${c}`);
      });

      // Render crisp 2x2 matrix summary inside .sim-mini
      const cell = (ri, ci) => {
        const [a, b] = g.m[ri][ci];
        const star = isNashCell(g.m, ri, ci) ? '★' : '';
        const pick = (ri === r && ci === c);
        const tag = `${fmtSigned(a)}/${fmtSigned(b)}${star}`;
        return pick ? `<strong>[${tag}]</strong>` : tag;
      };
      setHtml('matrix',
        `<b>${g.label}</b> (A=${g.rNames[0]}, B=${g.rNames[1]}) · ★ = Nash<br>` +
        `A: A ${cell(0, 0)} &nbsp;|&nbsp; B ${cell(0, 1)}<br>` +
        `B: A ${cell(1, 0)} &nbsp;|&nbsp; B ${cell(1, 1)}`
      );

      if (trapped) {
        setOut('note', `Nash trap! (${g.rNames[r]}/${g.cNames[c]}) is stuck even though another cell pays both more.`);
        setNoteClass('warn');
      } else if (nash) {
        setOut('note', `Stable Nash equilibrium (${g.rNames[r]}/${g.cNames[c]}): neither player gains by switching solo.`);
        setNoteClass('ok');
      } else {
        setOut('note', `Unstable! One player can immediately improve by deviating. ${g.note}`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-mimetic': {
      const intr = getNum('intrinsic', 35);
      const hype = getNum('hype', 85);
      const cost = getNum('cost', 70);
      const net = intr - cost * 0.6;
      const pull = hype * 0.75 + cost * 0.25;
      const trapGap = pull - intr;

      setOut('net', fmtSigned(Math.round(net)));
      setOut('pull', `${Math.round(pull)}`);
      setBar('intr', intr, intr >= 60 ? 'green' : intr >= 35 ? 'teal' : 'amber');
      setBar('pull', pull, trapGap >= 35 ? 'red' : trapGap >= 15 ? 'amber' : 'teal');

      if (intr >= 60 && cost <= 45) {
        setOut('verd', 'GENUINE WIN');
        setOut('note', `High inner value (${Math.round(intr)}) at fair cost—keep going even if nobody claps.`);
        setNoteClass('ok');
      } else if (trapGap >= 35) {
        setOut('verd', 'STATUS TRAP');
        setOut('note', `Status trap: hype (${Math.round(pull)}) towers +${Math.round(trapGap)} pts over inner value (${Math.round(intr)}). Borrowed want?`);
        setNoteClass('bad');
      } else if (net < 10) {
        setOut('verd', 'DRAINING');
        setOut('note', `Imitation cost eats your reward (net ${fmtSigned(Math.round(net))}). Ask: would I still want this in secret?`);
        setNoteClass('bad');
      } else {
        setOut('verd', 'MIXED');
        setOut('note', `Mixed motive: net ${fmtSigned(Math.round(net))}. Trim signaling cost to test what stays real.`);
        setNoteClass('warn');
      }
      return true;
    }

    case 'sim-deep-work': {
      const hrs = getNum('hrs', 6);
      const pings = getNum('pings', 3);
      const swMin = getNum('swMin', 15);
      const rawLost = pings * swMin;
      const lostPerHr = Math.min(60, rawLost);
      const fragPct = Math.round((lostPerHr / 60) * 100);
      const deepHrs = hrs * (1 - lostPerHr / 60);
      const effPct = 100 - fragPct;
      const span = pings > 0 ? Math.round(60 / pings) : 60;

      setOut('deep', `${deepHrs.toFixed(1)} hr`);
      setOut('frag', `${fragPct}%`);
      setOut('eff', `${effPct}%`);
      setBar('deep', effPct, effPct >= 70 ? 'green' : effPct >= 45 ? 'teal' : effPct >= 20 ? 'amber' : 'red');
      setBar('lost', fragPct, fragPct >= 60 ? 'red' : fragPct >= 30 ? 'amber' : 'teal');

      if (rawLost >= 60) {
        setOut('note', `Zero deep work left! ${Math.round(rawLost)} min/hr lost to switching—every ping overlaps recovery.`);
        setNoteClass('bad');
      } else if (pings === 0) {
        setOut('note', `Pure focus: all ${hrs.toFixed(1)} hr are uninterrupted deep blocks (0% residue)!`);
        setNoteClass('ok');
      } else if (fragPct >= 50) {
        setOut('note', `Avg gap: ${span} min between pings. ${Math.round(rawLost)} min/hr vanishes to attention residue!`);
        setNoteClass('bad');
      } else if (fragPct >= 20) {
        setOut('note', `Avg gap: ${span} min. Batching pings to 1×/hr recovers ~${Math.round(rawLost - swMin)} min/hr.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Solid focus (${effPct}% effective, ${span} min avg span). Guard your morning block!`);
        setNoteClass('ok');
      }
      return true;
    }

    default:
      return false;
  }
}

export function clickSim(simId, el, btnAction, h) {
  if (simId !== 'sim-nash') return false;
  const m = /^nash-([01])([01])$/.exec(btnAction || '');
  if (!m) return false;
  h.stateMap.set(el, { r: Number(m[1]), c: Number(m[2]) });
  updateSim(simId, el, h);
  return true;
}
