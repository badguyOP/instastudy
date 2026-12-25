// ============================================================
// Annotated SVG Diagrams — Track 7: Craft, Razors & Inner Game (36)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 8, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#334155') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="ig-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 12.6, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#334155') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#ig-arr-${color.slice(1)})"/>`;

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

const flow = (title, steps, foot, accent = '#4338ca') => {
  const n = steps.length, gap = 14, bw = Math.floor((508 - gap * (n - 1)) / n);
  const pal = ['#eef2ff', '#f0f9ff', '#ecfdf5', '#fffbeb'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = 26 + i * (bw + gap);
      return `${box(x, 88, bw, 96, pal[i % pal.length], accent, 9)}
              ${txt(x + bw / 2, 126, a, 10.2, accent, 700)}
              ${txt(x + bw / 2, 148, b, 9.2, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 136, x + bw + gap - 2, 136, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 50, '#fff', '#e5dfd3', 9)}
    ${txt(280, 243, foot, 10, '#334155', 600)}
  `, accent);
};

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

export const INNER_DIAGRAMS = {
  // Module 1: Razors, Strategy & Truth Tools (10)
  'ig-01': () => cmp('Stated Preference vs. Revealed Preference', 'WHAT PEOPLE SAY', ['“I value privacy”','“I want healthy food”','“I’ll buy your app!”'], 'WHAT THEY DO', ['Trade data for free app','Order fries at 11 pm','Never pull out card'], 'Watch feet & wallets—not polite words.', '#64748b', '#059669'),
  'ig-02': () => flow('Inversion: Solve Backwards', [['Goal','What we want'],['Invert!','How to ruin it?'],['Remove','Kill those exact traps']], 'Avoiding guaranteed stupidity often beats chasing clever genius.', '#0f766e'),
  'ig-03': () => cmp('Sunk Cost Trap vs. Forward Value', 'PAST (GONE)', ['Money already spent','Years already invested','Cannot be refunded'], 'FUTURE (CHOICE)', ['Cost from today on','Expected value ahead','Would I start it today?'], 'Decide strictly from today forward—past spend is irrelevant.', '#dc2626', '#059669'),
  'ig-04': () => wrap('Circle of Competence (Know the Edge!)', `
    <circle cx="280" cy="146" r="102" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>
    <circle cx="280" cy="146" r="56" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
    ${txt(280, 144, 'INSIDE', 11, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(280, 160, 'Real edge ✓', 9.4, '#047857', 600)}
    ${txt(280, 74, 'OUTSIDE (Humility Zone)', 10, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(280, 276, 'Size of the circle matters far less than knowing where its edge sits.', 10.1, '#5f5b52', 600)}
  `, '#059669'),
  'ig-05': () => cmp('No Skin in the Game vs. Skin in the Game', 'TALKERS', ['Zero downside if wrong','Sell loud forecasts','Keep fee either way'], 'OPERATORS', ['Own upside AND loss','Eat their own cooking','Feedback trains truth'], 'Trust advice from people who bleed when they’re wrong.', '#dc2626', '#059669'),
  'ig-06': () => stk('Fragile vs. Robust vs. Antifragile', [
    ['Fragile', 'Breaks under stress & volatility', '#dc2626', '#fef2f2'],
    ['Robust', 'Survives stress unchanged', '#0284c7', '#f0f9ff'],
    ['Antifragile', 'Gets STRONGER from shocks & stress!', '#059669', '#ecfdf5']
  ], 'Design life, muscle, career & portfolio to gain from small chaos.', '#059669'),
  'ig-07': () => cmp('Nash Equilibrium: No Unilateral Escape', 'PLAYER A', ['Best move given B’s play','Can’t gain alone by shifting','Stable—even if suboptimal!'], 'PLAYER B', ['Best move given A’s play','Locks everyone in place','Change rules to escape!'], 'Change the incentive rules—don’t just beg players to behave.', '#4338ca', '#0f766e'),
  'ig-08': () => flow('Chesterton’s Fence Rule', [['See Rule','Looks useless?'],['Ask WHY','Why was it built?'],['Reform','Change only after!']], 'Never tear down an old guardrail until you know what crash put it there.', '#b45309'),
  'ig-09': () => cmp('Hanlon’s Razor: Save Mental Energy', 'PARANOIA (Costly)', ['“They plotted against me!”','Instant anger & drama'], 'HANLON’S RAZOR', ['Never assume malice when','incompetence/busyness fits'], 'Keeps calm & avoids pointless wars over honest mistakes.', '#dc2626', '#059669'),
  'ig-10': () => cmp('Occam’s Razor: Simplest Fit First', 'CONVOLUTED', ['6 hidden assumptions','Fragile conspiracy chain'], 'OCCAM’S RAZOR', ['Fewest unproven leaps','Cleanest explanation wins'], 'Start by testing the simplest hypothesis—add complexity only when forced.', '#64748b', '#4338ca'),

  // Module 2: Power, Status & Social Reality (8)
  'ig-11': () => flow('Walk-Away Power (True Leverage)', [['Build Options','Skills + cash'],['Zero Desperation','Calm posture'],['Better Deals','Only accept great']], 'If you cannot afford to say NO, you cannot truly negotiate.', '#059669'),
  'ig-12': () => cmp('Compulsive Talking vs. Strategic Silence', 'OVER-EXPLAINING', ['Fills awkward pauses','Leaks leverage & nerves','Lowers perceived calm'], 'STRATEGIC SILENCE', ['State clearly, then stop','Lets others reveal info','Signals zero rush'], 'The person comfortable with 4 seconds of silence owns the room.', '#dc2626', '#4338ca'),
  'ig-13': () => cmp('Frame Control: Calm Reality Wins', 'REACTIVE', ['Debates inside their frame','Gets defensive & loud','Chases approval'], 'GROUNDED FRAME', ['Stays calm & unhurried','Reframes around truth','Holds standards politely'], 'Frame isn’t arrogance—it’s unwavering emotional steadiness.', '#dc2626', '#0f766e'),
  'ig-14': () => cmp('Cheap Talk vs. Costly Signaling', 'CHEAP TALK', ['“I’m super disciplined!”','Anyone can type it (₹0)'], 'COSTLY SIGNAL', ['Shipped work · real proof','Hard to fake without effort'], 'Believe costly actions—ignore free self-descriptions.', '#64748b', '#b45309'),
  'ig-15': () => flow('Covert Contracts (Hidden Resentment)', [['Silent Deal','“I’ll be nice so…”'],['Unspoken','They never agreed!'],['Resentment','Blows up later']], 'Replace silent expectations with clear, direct, kind requests.', '#be123c'),
  'ig-16': () => flow('Intermittent Reinforcement Loop', [['Random Hit','Unpredictable'],['Dopamine↑','Maximum craving'],['Hooked','Can’t stop checking']], 'Unpredictable rewards hook far harder than steady predictable ones.', '#be123c'),
  'ig-17': () => cmp('Weak vs. Clear Boundary Enforcement', 'WEAK BOUNDARY', ['Says yes while resenting','Explains 10 excuses','Moves line when pushed'], 'CLEAN BOUNDARY', ['Short, calm, kind NO','Follows through calmly','Protects mutual respect'], 'Boundaries aren’t walls—they teach others how to treat you well.', '#dc2626', '#059669'),
  'ig-18': () => flow('Mimetic Desire (Girard)', [['Model','Person you admire'],['Imitate','Desire what they chase'],['Own Check','Do I truly want it?']], 'Half of modern ambition is borrowed envy—audit your desires!', '#6d28d9'),

  // Module 3: Mind, Nervous System & Inner Work (9)
  'ig-19': () => stk('Nervous System Regulation Toolkit', [
    ['Fight/Flight (High)', 'Physiological sigh (double inhale, long exhale)', '#dc2626', '#fef2f2'],
    ['Freeze / Shutdown', 'Gentle movement, cold water, sunlight', '#0284c7', '#f0f9ff'],
    ['Regulated Baseline', 'Clear voice, steady breath, calm choices', '#059669', '#ecfdf5']
  ], 'You can’t out-think a dysregulated body—calm physiology first.', '#059669'),
  'ig-20': () => flow('Self-Image Thermostat (Maxwell Maltz)', [['Identity','“Who I believe I am”'],['Actions','Behavior matches label'],['Proof','Results lock identity']], 'You rarely outperform your self-image for long—update it via small proofs.', '#6d28d9'),
  'ig-21': () => cmp('Old Script vs. Rewritten Script', 'SUBCONSCIOUS DEFAULT', ['“I’m bad with money”','“People always leave”','Runs silently on repeat'], 'DELIBERATE SCRIPT', ['Spot recurring story','Test against real facts','Install new evidence'], 'Notice the repeating tape playing before major choices.', '#dc2626', '#059669'),
  'ig-22': () => cmp('Dopamine Spikes vs. Healthy Baseline', 'CRASH LOOP', ['Cheap constant hits','Raises tolerance bar','Everything feels flat'], 'STEADY BASELINE', ['Earn reward via effort','Low-stim mornings','Deep joy in simple craft'], 'Protect your baseline—superstimuli steal hunger for real work.', '#dc2626', '#059669'),
  'ig-23': () => flow('Shadow Work (Carl Jung)', [['Notice Trigger','Extreme irritation'],['Look Inward','Disowned trait in me?'],['Integrate','Turn flaw into strength']], 'Whatever triggers disproportionate rage in others often mirrors something unexamined in us.', '#6d28d9'),
  'ig-24': () => flow('Emotional Restraint = Real Power', [['Heat','Strong impulse hits'],['Contain','Speak less, move slow'],['Channel','Directed wise action']], 'Anyone can vent instantly; restraint keeps your dignity intact.', '#0f766e'),
  'ig-25': () => stk('Why Deliberate Solitude Sharpens You', [
    ['Zero Input', 'Step away from feeds & opinions', '#4338ca', '#eef2ff'],
    ['Hear Self', 'Discover what YOU truly think', '#0f766e', '#ccfbf1'],
    ['Deep Create', 'Original ideas surface in quiet', '#059669', '#ecfdf5']
  ], 'If you’re never alone in silence, your thoughts are just rented echoes.', '#4338ca'),
  'ig-26': () => cmp('Borrowed vs. Self-Authored Values', 'BORROWED SCRIPT', ['Chases parents’/peers’ applause','Hollow even when winning'], 'SELF-AUTHORED', ['Picked consciously by you','Steady compass in storms'], 'Write your top 5 values—audit whether your calendar matches them.', '#64748b', '#059669'),
  'ig-27': () => cmp('Self-Deception vs. Radical Self-Honesty', 'EXCUSE LOOP', ['“I had no time”','Protects fragile ego today','Stays stuck for years'], 'RADICAL HONESTY', ['“I prioritized comfort”','Stings for 10 seconds','Unlocks instant change ↑'], 'Being brutally honest with yourself cuts years off wasted loops.', '#dc2626', '#059669'),

  // Module 4: Craft, Focus & Deep Execution (9)
  'ig-28': () => stk('Russian Literature: Core Psychological Lenses', [
    ['Crime & Punishment', 'Rationalizing guilt & conscience', '#be123c', '#fff1f2'],
    ['Brothers Karamazov', 'Faith, doubt, free will & pride', '#6d28d9', '#f5f3ff'],
    ['War and Peace', 'Illusion of control inside history', '#b45309', '#fffbeb'],
    ['Anna Karenina', 'Self-deception, vanity & real love', '#0f766e', '#ccfbf1']
  ], 'Deepest X-ray ever written into pride, guilt, delusion & redemption.', '#be123c'),
  'ig-29': () => flow('Specific Knowledge (Unique Leverage)', [['Curiosity','Feels like play'],['Intersection','2–3 rare skills'],['Unrepeatable','Can’t be trained easily']], 'Specific knowledge feels like play to you and hard work to others.', '#b45309'),
  'ig-30': () => cmp('Shallow Work vs. Deep Work', 'SHALLOW', ['Inbox, Slack, tab-switching','Busy yet forgettable'], 'DEEP WORK', ['90-min uninterrupted block','Builds rare hard skill!'], 'One distraction-free morning beats 8 fragmented hours.', '#64748b', '#4338ca'),
  'ig-31': () => cmp('Short-Form Snippets vs. Long-Form Books', 'SNIPPETS', ['Rented summaries & takes','Shallow dopamine skim'], 'LONG-FORM READING', ['Full sustained argument','Rewires depth of focus'], 'Books hand you a master’s lifetime distilled over one calm weekend.', '#dc2626', '#059669'),
  'ig-32': () => flow('Daily Journaling (External RAM)', [['Brain Dump','Clear anxious noise'],['Spot Pattern','See repeat triggers'],['Next Step','1 crisp action']], 'Paper doesn’t judge—and thinking on paper beats spinning in your head.', '#0f766e'),
  'ig-33': () => flow('Clear Writing = Clear Thinking', [['Messy Draft','Reveal fuzzy spots'],['Cut Fluff','Simple crisp verbs'],['Sharp Insight','Reader gets it fast']], 'If a sentence feels slippery, the thought behind it isn’t finished yet.', '#4338ca'),
  'ig-34': () => cmp('Instant vs. Delayed Gratification', 'NOW', ['Scroll · snack · shortcut','Easy now, heavy later'], 'COMPOUND LATER', ['Study · train · save · build','Hard now, effortless later'], 'Discipline trades tiny today-comfort for massive tomorrow-freedom.', '#dc2626', '#059669'),
  'ig-35': () => stk('Environmental Design Rules', [
    ['Good Habit', 'Make cue obvious & 1-tap easy', '#059669', '#ecfdf5'],
    ['Bad Habit', 'Add 20 seconds of friction or hide', '#dc2626', '#fef2f2'],
    ['Room Default', 'Desk = create · Bed = sleep only', '#4338ca', '#eef2ff']
  ], 'Design the room once; stop fighting temptation 50 times a day.', '#059669'),
  'ig-36': () => cmp('Low-Agency vs. High-Agency Habits', 'LOW AGENCY', ['Waits for permission','Blames circumstances','Stops at first “no”'], 'HIGH AGENCY', ['Assumes there IS a way','Builds tiny proof fast','Takes full ownership ↑'], 'High agency treats obstacles as puzzles rather than verdicts.', '#dc2626', '#059669')
};
