// ============================================================
// Annotated SVG Diagrams — Track 6: Things Worth Learning (72)
// Distinct visual layouts tailored across all 7 modules.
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
      <marker id="lf-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 12.6, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#4338ca') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#lf-arr-${color.slice(1)})"/>`;

const flow = (title, steps, foot, accent = '#4338ca') => {
  const n = steps.length, gap = 14, bw = Math.floor((508 - gap * (n - 1)) / n);
  const pal = ['#eef2ff', '#f0f9ff', '#ecfdf5', '#fffbeb', '#f5f3ff'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = 26 + i * (bw + gap);
      return `${box(x, 88, bw, 96, pal[i % pal.length], accent, 9)}
              ${txt(x + bw / 2, 126, a, bw < 100 ? 9.4 : 10.6, accent, 700)}
              ${txt(x + bw / 2, 148, b, bw < 100 ? 8.3 : 9.3, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 136, x + bw + gap - 2, 136, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 50, '#fff', '#e5dfd3', 9)}
    ${txt(280, 243, foot, 10, '#334155', 600)}
  `, accent);
};

const cmp = (title, lH, lL, rH, rL, foot, lC = '#dc2626', rC = '#059669') =>
  wrap(title, `
    ${box(28, 58, 240, 174, '#fff', lC, 10, 1.7)}
    ${txt(148, 84, lH, 10, lC, 700, 'middle', FONT_MONO)}
    ${lL.map((l, i) => txt(148, 118 + i * 28, l, 9.7, '#334155', 500)).join('')}
    ${box(292, 58, 240, 174, '#fff', rC, 10, 1.7)}
    ${txt(412, 84, rH, 10, rC, 700, 'middle', FONT_MONO)}
    ${rL.map((l, i) => txt(412, 118 + i * 28, l, 9.7, '#064e3b', 600)).join('')}
    ${txt(280, 266, foot, 10, '#5f5b52', 600)}
  `, rC);

const stk = (title, items, foot, accent = '#4338ca') =>
  wrap(title, `
    ${items.map(([k, v, col, bg], i) => {
      const y = 50 + i * Math.floor(194 / items.length);
      const h = Math.min(44, Math.floor(170 / items.length));
      return `${box(34, y, 492, h, bg, col, 8)}
              ${txt(52, y + h / 2 + 4, k, 10.2, col, 700, 'start', FONT_MONO)}
              ${txt(508, y + h / 2 + 4, v, 9.6, '#334155', 600, 'end')}`;
    }).join('')}
    ${txt(280, 276, foot, 9.9, '#5f5b52', 600)}
  `, accent);

const cycle = (title, labels, center, foot, accent = '#0f766e') =>
  wrap(title, `
    ${[[145,86],[415,86],[415,196],[145,196]].map(([x,y], i) => {
      const cols = ['#4338ca','#0f766e','#b45309','#be123c'];
      return `${box(x-76,y-26,152,52,'#fff',cols[i],11,1.8)} ${txt(x,y+5,labels[i],10.3,cols[i],700)}`;
    }).join('')}
    ${arrow(221,86,337,86,accent)} ${arrow(415,112,415,168,accent)}
    ${arrow(339,196,223,196,accent)} ${arrow(145,170,145,114,accent)}
    ${box(218,120,124,42,'#1e1b4b',accent,8)} ${txt(280,145,center,9.6,'#fff',700,'middle',FONT_MONO)}
    ${txt(280,268,foot,10,'#5f5b52',600)}
  `, accent);

const curve = (title, pathD, pts, foot, accent = '#059669') =>
  wrap(title, `
    <line x1="56" y1="226" x2="508" y2="226" stroke="#64748b" stroke-width="1.5"/>
    <line x1="56" y1="226" x2="56" y2="56" stroke="#64748b" stroke-width="1.5"/>
    <path d="${pathD}" fill="none" stroke="${accent}" stroke-width="3"/>
    ${pts.map(([cx,cy,lbl,col]) => `<circle cx="${cx}" cy="${cy}" r="6" fill="${col||accent}"/> ${txt(cx, cy - 12, lbl, 9.4, col||accent, 700)}`).join('')}
    ${txt(280, 266, foot, 10, '#5f5b52', 600)}
  `, accent);

// Compact registry covering all 72 IDs
const SPEC = {
  // Module 1: Thinking & Decision (13)
  'lf-01': () => flow('First-Principles Decomposition', [['Convention','“Always done so”'],['Strip Down','Core truths'],['Rebuild','New solution']], 'Analogy copies form · First principles rebuild from physics & math.', '#4338ca'),
  'lf-02': () => cmp('Prisoner’s Dilemma (Payoff Matrix)', 'DEFECT × DEFECT', ['Both stay selfish','Lose −5 each','Trap of short-termism'], 'COOPERATE × COOP', ['Repeated trust (Tit-for-Tat)','Both win +3 each','Compounding reputation'], 'One-shot games reward defection · Repeated games reward trust.', '#dc2626', '#059669'),
  'lf-03': () => cycle('Systems Thinking: Loops & Delays', ['Action','Effect','Delay','Feedback'], 'STOCKS & FLOWS', 'Pulling one lever triggers side effects across connected loops.', '#0f766e'),
  'lf-04': () => flow('Second-Order Consequences (“And Then What?”)', [['1st Order','Instant result'],['2nd Order','Incentive shift'],['3rd Order','System outcome']], 'Easy short-term wins often hide painful second-order costs.', '#b45309'),
  'lf-05': () => stk('Critical Thinking 4-Point Filter', [['Claim','What exactly is being asserted?','#4338ca','#eef2ff'],['Evidence','Is data direct, sized & unbiased?','#0f766e','#ccfbf1'],['Counter','What would disprove this claim?','#dc2626','#fef2f2'],['Conclusion','Does logic truly follow?','#059669','#ecfdf5']], 'Separate facts from interpretations, and confidence from truth.', '#4338ca'),
  'lf-06': () => flow('Strategic Thinking: Choice & Trade-Offs', [['Where to Play','Pick arena'],['How to Win','Unique edge'],['What NOT to Do','Say NO!']], 'Strategy is deciding what to sacrifice—not a wish list.', '#4338ca'),
  'lf-07': () => curve('Probabilistic Thinking (Think in Odds)', 'M68 220 Q180 218 280 70 Q380 218 492 220', [[180,192,'Low odds'],[280,70,'Most likely','#059669'],[390,192,'Tail risk','#dc2626']], 'Good decisions can still lose once—judge process, not single outcomes.', '#0284c7'),
  'lf-08': () => flow('Working Backward (Inversion)', [['End Goal','Define success'],['Milestones','Step −1, −2'],['Today','First action']], 'Also invert: “How do I guarantee failure?” → avoid those exact traps.', '#0f766e'),
  'lf-09': () => stk('Latticework of Mental Models', [['Physics','Inertia, leverage, entropy','#4338ca','#eef2ff'],['Economics','Supply, opportunity cost','#059669','#ecfdf5'],['Biology','Evolution, niches, adaptation','#b45309','#fffbeb'],['Psychology','Biases, status, incentives','#be123c','#fff1f2']], 'Avoid “man with a hammer” syndrome—stack models across fields.', '#4338ca'),
  'lf-10': () => stk('4 High-Impact Cognitive Biases', [['Confirmation','Seek data confirming beliefs','#dc2626','#fef2f2'],['Loss Aversion','Losses hurt ~2× gains feel','#d97706','#fffbeb'],['Anchoring','First number hijacks judgement','#4338ca','#eef2ff'],['Sunk Cost','Keep paying for past mistakes','#be123c','#fff1f2']], 'Spotting bias in yourself beats memorizing 100 Latin bias names.', '#dc2626'),
  'lf-11': () => cycle('Metacognition (Thinking About Thinking)', ['Plan','Monitor','Reflect','Adapt'], 'SELF-AUDIT', 'Catch confusion, ego, and blind spots while thinking is happening.', '#6d28d9'),
  'lf-12': () => flow('Pattern Recognition vs. Overfitting', [['Observe','Multiple cases'],['Abstract','Core structure'],['Transfer','New domain']], 'Great experts see deep structure—novices chase surface noise.', '#0284c7'),
  'lf-13': () => flow('Decision Theory: Expected Value', [['Options','A vs B vs Wait'],['Odds × Payoff','Compute EV'],['Ruin Check','No wipeout!']], 'Maximize EV only after eliminating catastrophic ruin risk.', '#059669'),

  // Module 2: Humans, Behavior & Mind (11)
  'lf-14': () => cmp('Behavioral Economics vs. Rational Man', 'ECON TEXTBOOK', ['Perfect logic','Zero emotion','Ignores framing'], 'REAL HUMANS', ['Defaults & nudges win','Loss aversion (~2×)','Present bias > future'], 'Design habits & systems for real humans—not idealized robots.', '#64748b', '#059669'),
  'lf-15': () => flow('Incentives Drive Behavior', [['Rule / Pay','What’s rewarded'],['Optimization','People adapt'],['Outcome','Show me incentive!']], 'Never blame people for behaving exactly how incentives pay them.', '#b45309'),
  'lf-16': () => stk('Principled Negotiation Essentials', [['BATNA','Best alternative if no deal','#059669','#ecfdf5'],['Interests','Ask WHY behind positions','#4338ca','#eef2ff'],['ZOPA','Overlap zone where both win','#0284c7','#f0f9ff'],['Silence','Pause & let them talk first','#b45309','#fffbeb']], 'Power in negotiation belongs to whoever can calmly walk away.', '#059669'),
  'lf-17': () => stk('Psychology Core Drivers', [['Perception','Brain constructs reality','#6d28d9','#f5f3ff'],['Emotion','Drives action before reason','#be123c','#fff1f2'],['Habit Loop','Cue → Routine → Reward','#059669','#ecfdf5'],['Memory','Rewritten every recall','#0284c7','#f0f9ff']], 'We are feeling machines that occasionally think—not the reverse.', '#6d28d9'),
  'lf-18': () => cmp('Human Nature: Ancient OS, Modern World', 'OUR SOFTWARE', ['Tribal belonging','Status & fairness','Short-term survival'], 'MODERN REALM', ['Global internet','Infinite feeds','Delayed compounding'], 'Most modern stress comes from ancient instincts meeting modern tools.', '#b45309', '#4338ca'),
  'lf-19': () => flow('Evolutionary Biology Core Loop', [['Variation','Random traits'],['Selection','Env filters fit'],['Inheritance','Surviving pass on']], 'Explains cooperation, competition, trade-offs, and Red Queen races.', '#059669'),
  'lf-20': () => stk('Neuroscience Essentials', [['Prefrontal','Planning & impulse brake','#4338ca','#eef2ff'],['Amygdala','Fast threat alarm','#dc2626','#fef2f2'],['Dopamine','Anticipation & seeking fuel','#b45309','#fffbeb'],['Sleep','Memory consolidation & wash','#0f766e','#ccfbf1']], 'Dopamine drives the CHASE (motivation), not just satisfaction.', '#4338ca'),
  'lf-21': () => curve('Neuroplasticity: Rewiring via Struggle', 'M64 212 Q180 200 280 140 T496 72', [[96,204,'Awkward reps'],[280,140,'Myelin builds','#0284c7'],[476,78,'Fluent skill','#059669']], 'Struggle + focused attention + sleep physically rewires neural circuits.', '#059669'),
  'lf-22': () => flow('Emotional Control: The 6-Second Gap', [['Trigger','Spike rises'],['Name It','Pause & breathe'],['Choose','Values > impulse']], 'Between stimulus and response lives your real freedom.', '#0f766e'),
  'lf-23': () => cmp('Self-Awareness: Blind Spots vs. Mirrors', 'UNEXAMINED', ['Blames circumstances','Confuses mood & fact','Repeats loops'], 'SELF-AWARE', ['Logs triggers & patterns','Separates ego from work','Seeks honest feedback'], 'Know your strengths, triggers, energy curve, and favorite excuses.', '#dc2626', '#059669'),
  'lf-24': () => stk('Attachment Theory in Relationships', [['Secure','Trust + healthy boundaries','#059669','#ecfdf5'],['Anxious','Fears loss, seeks reassurance','#d97706','#fffbeb'],['Avoidant','Protects independence, pulls back','#0284c7','#f0f9ff']], 'Patterns are learned—not permanent—and grow secure with awareness.', '#059669'),

  // Module 3: Math, Science & Computation (12)
  'lf-25': () => stk('Why Mathematics Is a Superpower', [['Algebra','Relate unknowns cleanly','#4338ca','#eef2ff'],['Calculus','Rates of change & accumulation','#0284c7','#f0f9ff'],['Linear Alg','Vectors & spaces (all AI!)','#6d28d9','#f5f3ff'],['Discrete','Logic, graphs & counting','#0f766e','#ccfbf1']], 'Math trains you to compress messy reality into exact testable shapes.', '#4338ca'),
  'lf-26': () => cmp('Statistics: Avoiding Data Illusions', 'STATS TRAPS', ['Correlation ≠ causation','Simpson’s paradox','Survivorship bias'], 'STATS HABITS', ['Check base rate & sample','Look at distribution, not avg','Ask what’s missing'], 'One outlier hides inside an average—always look at the spread.', '#dc2626', '#059669'),
  'lf-27': () => flow('Probability: Updating Beliefs (Bayes)', [['Prior','Base rate'],['+ Evidence','New signal'],['Posterior','Updated odds']], 'Never ignore base rates when evaluating dramatic headlines.', '#0f766e'),
  'lf-28': () => cmp('Logic: Valid Form vs. Fallacies', 'COMMON FALLACIES', ['Strawman argument','Ad hominem attack','False dichotomy'], 'CLEAN LOGIC', ['Premises explicit','Necessary vs sufficient','Steelman opponent'], 'Check both: Are premises TRUE? Does the conclusion FOLLOW?', '#dc2626', '#059669'),
  'lf-29': () => stk('Physics Mental Models', [['Energy','Conserved—only transformed','#4338ca','#eef2ff'],['Entropy','Order takes work to keep','#b45309','#fffbeb'],['Inertia','Hard to start, easy to keep','#0284c7','#f0f9ff'],['Leverage','Small force × arm = big move','#059669','#ecfdf5']], 'Physical laws set the hard ceiling on every engineered system.', '#4338ca'),
  'lf-30': () => cmp('Classical vs. Quantum Intuition', 'CLASSICAL', ['Definite position & state','Bit = 0 OR 1','Smooth deterministic path'], 'QUANTUM', ['Superposition amplitudes','Interference picks odds','Measurement collapses'], 'Quantum rules look weird because we evolved at human scales.', '#64748b', '#6d28d9'),
  'lf-31': () => stk('Computer Science Foundations', [['Abstraction','Hide complexity cleanly','#4338ca','#eef2ff'],['Complexity','O(1) vs O(n²) scaling','#be123c','#fff1f2'],['State','Memory & consistency','#0f766e','#ccfbf1'],['Trade-offs','Time ↔ space ↔ simplicity','#b45309','#fffbeb']], 'CS is the art of managing complexity & turning ideas into leverage.', '#4338ca'),
  'lf-32': () => flow('How Modern AI Actually Learns', [['Data','Patterns'],['Objective','Loss fn'],['Gradient','Optimize'],['Generalize','New inputs']], 'AI predicts & compresses patterns—not human consciousness.', '#6d28d9'),
  'lf-33': () => flow('Information Theory (Claude Shannon)', [['Source','Message'],['Encode','Bits / entropy'],['Noise','Channel'],['Decode','Signal']], 'Information = surprise reduced. Compression IS understanding.', '#0284c7'),
  'lf-34': () => cycle('Cybernetics (Feedback Control)', ['Target','Sensor','Error','Correct'], 'HOMEOSTASIS', 'Every stable system—thermostat, body, company—runs feedback loops.', '#0f766e'),
  'lf-35': () => curve('Chaos Theory: Sensitive Dependence', 'M64 160 C160 155 240 140 320 90 C380 56 440 218 498 84', [[96,158,'Tiny Δx₀'],[320,90,'Diverges','#d97706'],[490,88,'Unpredictable','#dc2626']], 'Deterministic ≠ predictable when tiny input shifts amplify rapidly.', '#dc2626'),
  'lf-36': () => stk('Complexity Science Properties', [['Emergence','Simple rules → rich order','#059669','#ecfdf5'],['Power Laws','Extreme events dominate','#dc2626','#fef2f2'],['Non-linear','2× input ≠ 2× output','#6d28d9','#f5f3ff'],['Adaptive','Agents learn & react','#0284c7','#f0f9ff']], 'Cities, markets & brains aren’t clocks—they evolve unpredictably.', '#059669'),

  // Module 4: Money, Risk & Long-Term Wealth (7)
  'lf-37': () => cmp('Microeconomics vs. Macroeconomics', 'MICRO', ['Prices & incentives','Marginal cost/benefit','Supply & demand'], 'MACRO', ['Inflation & interest','Credit cycles','Productivity & trade'], 'Economics studies trade-offs under scarcity—not just money.', '#0284c7', '#059669'),
  'lf-38': () => stk('Financial Literacy Pillars', [['Earn + Margin','Income minus lifestyle','#059669','#ecfdf5'],['Emergency','6 mo liquid runway','#0284c7','#f0f9ff'],['Invest Early','Low-cost compounding','#4338ca','#eef2ff'],['Avoid Bad Debt','High-APR destroys wealth','#dc2626','#fef2f2']], 'Savings rate buys time; investing turns time into freedom.', '#059669'),
  'lf-39': () => stk('Accounting: Language of Business', [['Income Stmt','Profit over a period','#4338ca','#eef2ff'],['Balance Sheet','Snapshot: A = L + E','#b45309','#fffbeb'],['Cash Flow','Actual cash in/out','#059669','#ecfdf5']], 'Profit is an opinion; cash flow is a fact.', '#4338ca'),
  'lf-40': () => cmp('Risk Management: Protect the Downside', 'AVOID RUIN', ['Single point of failure','Hidden leverage','Low-odds wipeout'], 'RESILIENT', ['Margin of safety','Diversification','Optionality & buffers'], 'To win long-term, rule #1 is never get knocked out of the game.', '#dc2626', '#059669'),
  'lf-41': () => cmp('Asymmetric Risk (Convex Payoffs)', 'FRAGILE (−∞ / +1)', ['Capped small upside','Massive hidden downside','e.g., reckless debt/ego'], 'CONVEX (−1 / +100)', ['Capped tiny downside','Open-ended upside','e.g., writing, code, equity'], 'Stack small-downside, huge-upside bets across career & capital.', '#dc2626', '#059669'),
  'lf-42': () => cmp('Short-Term Noise vs. Long-Term Games', 'SHORT-TERM', ['Zero-sum hustle','Chases status clicks','Fragile shortcuts'], 'LONG-TERM', ['Positive-sum trust','Skills + brand compound','Hard to compete with!'], 'Play long-term games with long-term people.', '#64748b', '#059669'),
  'lf-43': () => curve('Compound Interest (Time Is the Exponent)', 'M62 218 Q260 210 380 148 T498 62', [[120,214,'Year 5'],[320,180,'Year 15','#b45309'],[490,68,'Year 30 ↑','#059669']], 'Knowledge, relationships, trust & money all compound late—don’t quit early.', '#059669'),

  // Module 5: History, Power & Society (11)
  'lf-44': () => stk('Geopolitics Core Drivers', [['Geography','Chokepoints, coasts, borders','#0284c7','#f0f9ff'],['Resources','Energy, food, minerals, chips','#b45309','#fffbeb'],['Demographics','Age pyramid & workforce','#0f766e','#ccfbf1'],['Alliances','Security & trade blocs','#4338ca','#eef2ff']], 'Leaders change; geography and chokepoints endure for centuries.', '#0284c7'),
  'lf-45': () => stk('Political Philosophy Core Questions', [['Authority','Who gets legitimate power?','#4338ca','#eef2ff'],['Rights','Individual vs. collective','#059669','#ecfdf5'],['Justice','Fair rules & distribution','#b45309','#fffbeb']], 'Every modern policy debate echoes Hobbes, Locke, Mill & Rawls.', '#4338ca'),
  'lf-46': () => stk('Military History Timeless Lessons', [['Logistics','Amateurs talk tactics; pros supply','#b45309','#fffbeb'],['Fog of War','Act with incomplete info','#dc2626','#fef2f2'],['Terrain','Position beats brute force','#059669','#ecfdf5'],['Morale','Unity outlasts gear','#4338ca','#eef2ff']], 'Strategy born under extreme stakes reveals human nature stripped bare.', '#b45309'),
  'lf-47': () => cycle('Economic History Cycles', ['Boom','Cheap Credit','Bubble','Reset'], 'PENDULUM', 'Technology changes; human greed, fear & debt cycles rhyme forever.', '#b45309'),
  'lf-48': () => flow('World History: Big Arcs', [['Agriculture','Cities & laws'],['Trade Routes','Ideas & spread'],['Printing/Sci','Acceleration'],['Digital/AI','Today']], 'Zooming out 5,000 years shrinks panic about today’s news cycle.', '#0f766e'),
  'lf-49': () => stk('Sociology: Invisible Group Forces', [['Norms','Unwritten social scripts','#4338ca','#eef2ff'],['Institutions','Rules shaping behavior','#0f766e','#ccfbf1'],['Networks','Weak ties unlock jobs!','#0284c7','#f0f9ff']], 'You’re never purely solo—your environment quietly steers habits.', '#4338ca'),
  'lf-50': () => cmp('Ethnocentric vs. Anthropological Lens', 'DEFAULT VIEW', ['“Our customs are normal”','Judges differences fast'], 'ANTHROPOLOGY', ['Asks WHAT problem a ritual solves','Sees culture as adaptive tech'], 'Every culture is a lived answer to survival & meaning.', '#64748b', '#0f766e'),
  'lf-51': () => stk('Power Structures Lens', [['Formal','Title, org chart, law','#4338ca','#eef2ff'],['Informal','Trust, info hubs, coalitions','#b45309','#fffbeb'],['Exit Option','Ability to walk away','#059669','#ecfdf5']], 'Power flows to whoever controls scarce resources, info & alternatives.', '#4338ca'),
  'lf-52': () => cmp('Information vs. Propaganda', 'INFORM', ['Shows trade-offs & sources','Invites verification','Low emotional heat'], 'PROPAGANDA', ['Us vs. them framing','Urgent fear/outrage','Simple single villain'], 'If a headline makes you instantly furious, pause & check incentives.', '#059669', '#dc2626'),
  'lf-53': () => stk('Social Dynamics Essentials', [['Reciprocity','Give value first, authentically','#059669','#ecfdf5'],['Status Games','High-trust vs loud posturing','#b45309','#fffbeb'],['Listening','Make others feel truly heard','#0284c7','#f0f9ff']], 'People rarely remember exact words—they remember how you made them feel.', '#059669'),
  'lf-54': () => cmp('Boss vs. True Leader', 'BOSS', ['Drives via fear & control','Hoards credit & context','Creates dependence'], 'LEADER', ['Sets clear vision & bars','Removes blockers, shares credit','Builds new leaders'], 'Leadership is earning voluntary followership through clarity & trust.', '#dc2626', '#059669'),

  // Module 6: Philosophy, Meaning & Language (9)
  'lf-55': () => flow('Why Literature Builds Wisdom', [['Story','Lived dilemma'],['Empathy','Inside another mind'],['Pattern','Archetypes of life']], 'Great novels let you live 100 lives & learn from others’ tragedies safely.', '#6d28d9'),
  'lf-56': () => stk('4 Pillars of Philosophy', [['Metaphysics','What exists?','#4338ca','#eef2ff'],['Epistemology','How do we know?','#0284c7','#f0f9ff'],['Ethics','How should we live?','#059669','#ecfdf5'],['Logic','What follows cleanly?','#b45309','#fffbeb']], 'Good philosophy removes confusion—it isn’t vague word salad.', '#4338ca'),
  'lf-57': () => cmp('Stoic Dichotomy of Control', 'OUTSIDE CONTROL', ['Other people’s opinions','Past events & luck','Weather, macro markets'], 'IN YOUR CONTROL', ['Your judgment & attitude','Your effort & honesty','How you respond now'], 'Peace grows the moment you move energy entirely to the right column.', '#64748b', '#059669'),
  'lf-58': () => flow('Existentialism: Meaning Is Built', [['Freedom','No preset script'],['Choice','Own your actions'],['Meaning','Create via craft & care']], 'Freedom feels dizzying—taking responsibility turns it into agency.', '#6d28d9'),
  'lf-59': () => stk('Epistemology: How Do You Know?', [['Perception','Direct sense (fallible)','#0284c7','#f0f9ff'],['Reason','Deduction & math','#4338ca','#eef2ff'],['Empiricism','Test against reality','#059669','#ecfdf5'],['Testimony','Trust—but verify sources','#b45309','#fffbeb']], 'Ask “How would I know if I were wrong?” before locking beliefs.', '#4338ca'),
  'lf-60': () => stk('3 Ethical Frameworks', [['Consequential','Judge by outcomes (harm/good)','#059669','#ecfdf5'],['Duty / Rule','Some acts wrong regardless','#4338ca','#eef2ff'],['Virtue','What would a wise person do?','#b45309','#fffbeb']], 'Hard dilemmas happen where all three frameworks pull differently.', '#059669'),
  'lf-61': () => stk('Aristotle’s 3 Keys of Rhetoric', [['Ethos','Credibility & character','#4338ca','#eef2ff'],['Logos','Clear logic & evidence','#0284c7','#f0f9ff'],['Pathos','Honest emotional resonance','#be123c','#fff1f2']], 'Clarity + proof + human connection move rooms—not loud volume.', '#be123c'),
  'lf-62': () => flow('Linguistics: Language Shapes Framing', [['Sound/Syntax','Structure'],['Semantics','Meaning'],['Pragmatics','Context']], 'Notice how changing one word (“tax” vs “fee”) shifts human reaction.', '#0f766e'),
  'lf-63': () => flow('Semiotics: Signs & Hidden Signals', [['Signifier','Logo / word / suit'],['Signified','Idea triggered'],['Meaning','Cultural code']], 'Reading unspoken signals unlocks branding, art, media & politics.', '#6d28d9'),

  // Module 7: Meta-Learning & Character (9)
  'lf-64': () => cycle('The Scientific Method', ['Observe','Hypothesis','Experiment','Update'], 'TRUTH', 'Reality beats authority, intuition, and ego every single time.', '#059669'),
  'lf-65': () => flow('The Feynman Technique', [['Pick Topic','Blank sheet'],['Teach Simple','No jargon!'],['Spot Gap','Where stuck?'],['Refine','Re-explain']], 'If you can’t explain it simply, you just memorized labels.', '#4338ca'),
  'lf-66': () => stk('Memory Techniques That Actually Work', [['Active Recall','Test yourself > re-reading','#059669','#ecfdf5'],['Spaced Rep','Review right before forgetting','#0284c7','#f0f9ff'],['Chunking','Group details into patterns','#4338ca','#eef2ff'],['Memory Palace','Tie abstract to vivid space','#b45309','#fffbeb']], 'Passive highlighting feels productive; active recall builds memory.', '#059669'),
  'lf-67': () => cmp('Motivation vs. Discipline', 'MOTIVATION', ['Spikes on sunny days','Vanishes when tired','Unreliable engine'], 'DISCIPLINE', ['Environment + default cues','Tiny non-zero daily floor','Compounds automatically'], 'Build habits so doing the right thing takes less willpower.', '#dc2626', '#059669'),
  'lf-68': () => cmp('Ego Defense vs. Intellectual Humility', 'FIXED EGO', ['“Being wrong hurts”','Defends bad ideas','Learns slowly'], 'HUMILITY', ['“I’m updating my map”','Welcomes sharp critique','Gets smarter daily ↑'], 'Hold strong opinions loosely—reality is the scoreboard.', '#dc2626', '#059669'),
  'lf-69': () => curve('Tolerance for Uncertainty', 'M64 110 C170 218 330 62 496 140', [[120,174,'Foggy info'],[280,104,'Stay calm','#0284c7'],[450,126,'Act & adapt','#059669']], 'Weak thinkers rush false certainty; strong thinkers move calmly in fog.', '#0284c7'),
  'lf-70': () => cmp('Tolerance for Paradox (Both True!)', 'EITHER / OR', ['Rigid black-or-white','Breaks on real tension'], 'BOTH / AND', ['Plan long · adapt daily','Strong convictions · loosely held','Confidence · deep humility'], 'High-level wisdom lives comfortably inside productive tension.', '#64748b', '#6d28d9'),
  'lf-71': () => flow('Independent Thinking', [['Hear Crowd','Notice norm'],['Check Facts','First principles'],['Decide Own','Own result']], 'Being contrarian just to rebel still lets the crowd control you.', '#4338ca'),
  'lf-72': () => cycle('Intellectual Curiosity (Lifetime Engine)', ['Wonder','Explore','Connect','Create'], 'LIFELONG', 'The rarest compounding edge in life is never losing wonder.', '#059669')
};

export const LIFE_DIAGRAMS = SPEC;
