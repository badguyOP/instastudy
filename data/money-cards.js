// ============================================================
// Track 9: Money — Wealth, Investing & Money Psychology (25 decks)
// ============================================================

const MOD = {
  1: { unitId: 'mn-m1', unitLabel: 'Module 1 · Wealth Foundations', topicId: 'mn-foundations', diff: 'Foundation' },
  2: { unitId: 'mn-m2', unitLabel: 'Module 2 · Value Investing Masters', topicId: 'mn-value', diff: 'Core' },
  3: { unitId: 'mn-m3', unitLabel: 'Module 3 · Risk, Odds & Cycles', topicId: 'mn-risk', diff: 'Core' },
  4: { unitId: 'mn-m4', unitLabel: 'Module 4 · Economic Trade-Offs', topicId: 'mn-econ', diff: 'Foundation' },
  5: { unitId: 'mn-m5', unitLabel: 'Module 5 · Behavioral Biases', topicId: 'mn-biases', diff: 'Core' }
};

function mn(n, mod, title, hook, metricVal, metricLbl, briefText, analogy, remember, terms, exProb, exSteps, exAns, q, opts, ci, qExp, takeaways, equation = null) {
  const m = MOD[mod];
  const code = `MN-${String(n).padStart(2, '0')}`;
  const slides = [
    { type: 'cover', hook, subtitle: `${title} · Money & Investing`, metric: { value: metricVal, label: metricLbl } },
    { type: 'brief', kicker: 'In plain English', title, paragraphs: [briefText], analogy, terms, remember }
  ];
  if (equation) slides.push({ type: 'equation', kicker: 'Core formula', ...equation });
  slides.push(
    { type: 'diagram', kicker: 'Visual model', title, diagramId: `mn-${String(n).padStart(2, '0')}`, caption: `${code} · ${title}` },
    { type: 'example', kicker: 'Worked example', title: 'See it in action', problem: exProb, steps: exSteps, answer: exAns },
    { type: 'quiz', kicker: 'Quick check', question: q, options: opts, correctIndex: ci, explanation: qExp },
    { type: 'takeaways', title: `Remember · ${code}`, bullets: takeaways }
  );
  return {
    id: `mn-${n}`, track: 'money', code,
    unitId: m.unitId, unitLabel: m.unitLabel, topicId: m.topicId,
    topicTag: `Module ${mod} · Money`, difficulty: m.diff,
    title, readTimeMin: equation ? 4 : 3, baseLikes: 210 + ((n * 17) % 140),
    summary: briefText, objectives: takeaways,
    prerequisites: ['Basic arithmetic & curiosity'], keyTerms: terms, slides
  };
}

export const MONEY_CARDS = [
  // ---- Module 1: Wealth Foundations (5) ----
  mn(1, 1, 'The Power of Compound Returns',
    'The first decade builds the snowball; the third decade builds the mountain.',
    '(1 + r)ⁿ', 'Time is the exponent — never interrupt it',
    'Compound returns happen when your investment gains start generating their own gains. Because growth is exponential rather than linear, early years look deceptively flat while the vast majority of lifetime wealth arrives in the final years.',
    'A snowball rolling down a long hill adds more snow on the last 10 meters than on the first 100 meters.',
    'Protect the exponent (years invested) even more fiercely than chasing an extra 1% return.',
    ['Compounding', 'CAGR', 'Rule of 72'],
    'Comparing starting a ₹10,000/month SIP at age 25 vs. age 35 (both earning 12%/yr until age 55).',
    [
      { label: 'Start at 25 (30 yrs)', detail: 'Invests ₹36L total → grows to ~₹3.53 Cr.' },
      { label: 'Start at 35 (20 yrs)', detail: 'Invests ₹24L total → grows to ~₹99.9 L.' }
    ],
    'Those 10 extra early years (just ₹12L more put in) created ₹2.53 Cr of extra wealth!',
    'Using the Rule of 72, roughly how long does money take to double at 12%/yr?',
    ['12 years', '6 years', '9 years', '18 years'], 1,
    '72 ÷ 12 = 6 years per doubling. In 30 years that is ~5 doublings (32×!).',
    ['Start early — even small amounts beat large late ones.', 'Avoid panic-selling: interrupting compounding resets the steepest years.', 'Estimate doubling speed fast with 72 ÷ annual return %.'],
    {
      title: 'Compound Growth Formula',
      intro: 'Notice how the rate r stays inside the parentheses while time n sits as the exponent:',
      latex: 'FV = PV \\cdot (1 + r)^{n}',
      fallback: 'FV = PV * (1 + r)^n',
      terms: [
        { symbol: 'FV', meaning: 'Future Value — what your capital grows into.' },
        { symbol: 'PV', meaning: 'Present Value — starting lump sum invested.' },
        { symbol: 'r', meaning: 'Annual compounded return (e.g., 0.12 for 12%).' },
        { symbol: 'n', meaning: 'Number of compounding years (the superpower!).' }
      ]
    }),

  mn(2, 1, 'The Time Value of Money',
    'A rupee in your hand today is worth more than a rupee promised next year.',
    'PV < FV', 'Cash today earns interest, beats inflation & avoids risk',
    'Time Value of Money (TVM) states that money available right now is worth more than the identical sum in the future because today’s money can be invested immediately, faces less uncertainty, and hasn’t been eroded by inflation.',
    'Would you lend a friend ₹10,000 today to get ₹10,000 back in 5 years? Never—you’d lose 5 years of returns and risk default.',
    'Always discount future promises back to today’s rupees before comparing deals.',
    ['Present value', 'Discount rate', 'NPV'],
    'A buyer offers you ₹10L cash today OR ₹14L guaranteed in 4 years. Your safe return benchmark is 10%/yr.',
    [
      { label: 'Discount ₹14L back 4 yrs', detail: 'PV = 14,00,000 ÷ (1.10)⁴ = ₹9,56,219.' },
      { label: 'Compare today-value', detail: '₹10L cash today beats ₹9.56L equivalent.' }
    ],
    'Take ₹10L today — invested at 10%, it becomes ₹14.64L in 4 years!',
    'When the discount rate (interest rate) rises, what happens to the Present Value of a future payout?',
    ['It rises sharply', 'It stays identical', 'It falls', 'It becomes negative'], 2,
    'Higher rates increase the denominator (1+r)ⁿ, making distant future cash worth less today.',
    ['Discount future cash flows before comparing offers or stocks.', 'Higher interest rates punish far-off promises hardest.', 'Cash today carries optionality, yield, and lower default risk.'],
    {
      title: 'Present Value Formula',
      intro: 'Discounting is compounding run in reverse:',
      latex: 'PV = \\frac{FV}{(1 + r)^{n}}',
      fallback: 'PV = FV / (1 + r)^n',
      terms: [
        { symbol: 'PV', meaning: 'What the future payment is really worth today.' },
        { symbol: 'FV', meaning: 'Promised future cash amount.' },
        { symbol: 'r', meaning: 'Required return / discount rate per period.' },
        { symbol: 'n', meaning: 'Number of periods until you receive the cash.' }
      ]
    }),

  mn(3, 1, 'The Purchasing Power of Money',
    'Cash doesn’t lose zeros—it quietly loses what those zeros can buy.',
    'Real = Nom − Infl', 'Inflation is a silent tax on idle savings',
    'Nominal value is the number printed on a currency note. Purchasing power (real value) is how many real goods, hours of rent, or groceries that note buys. If your savings earn 4% while inflation is 6%, you are quietly losing 2% of your life energy every year.',
    'A ₹100 note stayed “₹100” from 2005 to 2025—yet the basket of chai, fuel, and rent it buys shrank dramatically.',
    'Measure every salary raise, FD, and portfolio strictly in REAL (inflation-adjusted) terms.',
    ['Inflation', 'Real return', 'Purchasing power'],
    'Keeping ₹10,00,000 in a 3.5% savings account while inflation averages 6% for 10 years.',
    [
      { label: 'Nominal balance', detail: 'Looks bigger: ₹10L × 1.035¹⁰ = ₹14.1L.' },
      { label: 'Inflation hurdle', detail: 'Today’s ₹10L basket now costs ₹10L × 1.06¹⁰ = ₹17.9L!' }
    ],
    'You feel richer (+₹4.1L on screen) while losing ₹3.8L of real buying power (~21% poorer!).',
    'If an investment returns 9% nominal and inflation is 6%, what is the approximate real return?',
    ['15%', '6%', '3%', '9%'], 2,
    'Roughly 9% − 6% = 3% (exact Fisher formula: 1.09 / 1.06 − 1 = 2.83%).',
    ['Idle cash is guaranteed to lose buying power over long horizons.', 'Judge wages and returns after subtracting inflation AND taxes.', 'Productive assets (equities, real estate, earning power) outpace inflation.'],
    {
      title: 'Fisher Real Return Equation',
      intro: 'The exact relationship between nominal yield, inflation, and true buying power:',
      latex: 'r_{\\text{real}} = \\frac{1 + r_{\\text{nom}}}{1 + i} - 1',
      fallback: 'r_real = (1 + r_nom) / (1 + i) - 1',
      terms: [
        { symbol: 'r_real', meaning: 'True increase in goods/services you can buy.' },
        { symbol: 'r_nom', meaning: 'Headline printed return before inflation.' },
        { symbol: 'i', meaning: 'Annual inflation rate eroding purchasing power.' }
      ]
    }),

  mn(4, 1, 'Wealth vs. High Income',
    'Rich is a loud paycheck; wealthy is silent time freedom.',
    'Stock > Flow', 'Wealth is the income you did NOT spend',
    'Income is cash flowing in every month—high income can fund flashy cars, watches, and rent yet vanish the moment you stop working. Wealth is the hidden stock of productive assets left unspent that can pay your bills without your alarm clock ringing.',
    'A surgeon earning ₹80L/yr spending ₹78L has a huge paycheck and tiny runway. An engineer earning ₹30L/yr saving ₹15L builds lasting freedom.',
    'Wealth is measured in months/years of freedom—not brand logos on Instagram.',
    ['Net worth', 'Savings rate', 'Financial runway'],
    'Comparing Person A (₹60L salary, ₹57L spend, ₹15L invested) vs. Person B (₹30L salary, ₹15L spend, ₹90L invested).',
    [
      { label: 'Person A runway', detail: '₹15L ÷ ₹57L/yr = ~3.1 months before stress!' },
      { label: 'Person B runway', detail: '₹90L ÷ ₹15L/yr = 6 full years (plus investment yield!).' }
    ],
    'Person B has half the income yet 23× the financial resilience and freedom.',
    'What best defines TRUE wealth?',
    ['Driving an expensive car', 'Earning a top-1% salary', 'Unspent assets that fund your life without mandatory labor', 'High credit card limit'], 2,
    'True wealth is unspent capital giving you autonomy over how you spend your days.',
    ['Never confuse visible spending with actual net worth.', 'Raise your savings rate—it builds wealth twice (smaller need + larger pot).', 'Track “runway years” = liquid net worth ÷ annual expenses.']),

  mn(5, 1, 'Lifestyle Inflation',
    'When expenses automatically chase every raise, you run faster on the same treadmill.',
    'Bank 50%+', 'Keep fixed costs lagging behind income growth',
    'Lifestyle inflation (lifestyle creep) occurs when luxuries quietly morph into “needs” every time your income rises—upgrading apartments, EMIs, and subscriptions until a bigger paycheck feels just as tight as the old one.',
    'Going from student hostel → 1BHK → luxury penthouse with matching car loans keeps savings stuck at zero despite tripling salary.',
    'Upgrade selectively on what brings deep daily joy; bank at least 50% of every raise automatically.',
    ['Hedonic treadmill', 'Fixed cost lock-in', 'Auto-save'],
    'Getting a ₹50,000/month raise after taxes.',
    [
      { label: 'Default creep path', detail: 'New car EMI (₹28k) + pricier flat (₹20k) → only ₹2k/mo saved.' },
      { label: 'Intentional path', detail: 'Automate ₹35k/mo SIP on payday; enjoy ₹15k guilt-free upgrades.' }
    ],
    'Invested at 12%, banking ₹35k/mo from that single raise adds ~₹81 Lakhs in 10 years!',
    'Which type of lifestyle upgrade is MOST dangerous for long-term wealth?',
    ['A one-time weekend trip', 'Buying a good ergonomic chair', 'High recurring fixed costs (bigger EMIs, rent, subscriptions)', 'Paying for a skill course'], 2,
    'High fixed monthly commitments lock you into stress and kill flexibility during downturns.',
    ['Automate investments on salary day BEFORE spending.', 'Audit fixed recurring costs harder than occasional treats.', 'Pause 30 days before locking into any new multi-year EMI.']),

  // ---- Module 2: Value Investing Masters (5) ----
  mn(6, 2, 'Benjamin Graham’s Margin of Safety',
    'Don’t predict the future perfectly—buy cheap enough that being wrong still survives.',
    'MOS ≥ 30%', 'The three most important words in value investing',
    'Coined by Benjamin Graham (Warren Buffett’s mentor), Margin of Safety means paying significantly less than your conservative estimate of a business’s true intrinsic value. That gap absorbs valuation errors, bad luck, recessions, and human optimism.',
    'If a bridge must carry 10-tonne trucks, engineers build it to carry 30 tonnes—not 10.1 tonnes.',
    'The best protection against uncertain forecasts is refusing to overpay.',
    ['Intrinsic value', 'Buffer', 'Graham'],
    'You conservatively estimate a stock’s fair intrinsic value at ₹1,000 per share.',
    [
      { label: 'Apply 35% buffer', detail: 'Max buy price = ₹1,000 × (1 − 0.35) = ₹650.' },
      { label: 'Even if you overestimated 25%', detail: 'True value ₹750 > ₹650 buy price → still profitable!' }
    ],
    'Buying at ₹650 leaves room for honest error while reducing permanent loss risk.',
    'Why is a Margin of Safety essential even after deep research?',
    ['It guarantees 100% yearly gains', 'Future estimates are always imprecise and surprises happen', 'It avoids paying taxes', 'It replaces diversification'], 1,
    'No model predicts the future exactly; a price cushion absorbs unavoidable errors.',
    ['Demand bigger discounts on cyclical, leveraged, or uncertain businesses.', 'Overpaying turns even great companies into mediocre investments.', 'Apply margin of safety to life too: cash buffers, time buffers, low debt.'],
    {
      title: 'Margin of Safety Percentage',
      intro: 'How big a cushion sits between your estimate of value and your buy price:',
      latex: '\\text{MOS} = \\frac{V_{\\text{intrinsic}} - P_{\\text{buy}}}{V_{\\text{intrinsic}}}',
      fallback: 'MOS = (V_intrinsic - P_buy) / V_intrinsic',
      terms: [
        { symbol: 'V_intrinsic', meaning: 'Conservative estimate of true business value.' },
        { symbol: 'P_buy', meaning: 'Actual market price paid per share.' }
      ]
    }),

  mn(7, 2, 'Warren Buffett’s Circle of Competence',
    'You don’t get extra points for difficulty—stay where you truly understand the game.',
    'Know the edge', 'Boundary awareness beats pretending to know all',
    'Warren Buffett argues that investors only need to evaluate businesses inside their genuine area of expertise—the “Too Hard” pile is allowed to hold 95% of stocks. Danger strikes not from having a small circle, but from fooling yourself about where its edge ends.',
    'A champion chess player doesn’t bet their net worth playing poker against sharks just because both use a table.',
    'It’s totally free to say “I don’t understand this” and skip a hyped investment.',
    ['Too-hard pile', 'Edge awareness', 'Buffett'],
    'Evaluating a hyped biotech startup vs. a profitable consumer bank whose unit economics you know cold.',
    [
      { label: 'Honest filter', detail: 'Can you explain how it makes money & fails in 5 yrs?' },
      { label: 'Action', detail: 'Put biotech in the “Too Hard” pile (or diversify via broad index).' }
    ],
    'Skipping 99 confusing bets costs nothing; one arrogant blowup sets you back years.',
    'What is the single most important rule of the Circle of Competence?',
    ['Make your circle huge immediately', 'Know accurately where the boundary of your real knowledge lies', 'Only buy tech stocks', 'Never use index funds'], 1,
    'Self-deception about what you actually understand causes the worst avoidable losses.',
    ['Keep an explicit “Too Hard” pile for complex or hype-driven pitches.', 'Expand your circle slowly through years of reading & real experience.', 'Use low-cost broad index funds for everything outside your circle.']),

  mn(8, 2, 'Economic Moat',
    'Capitalism attacks high profits like sharks attack blood—a moat keeps competitors out.',
    '5 Moat Types', 'Durable competitive advantage protecting ROIC',
    'An economic moat (coined by Buffett) is a structural advantage that allows a company to earn above-average profits for decades without rivals stealing its margins. Five classic moats: Network Effects, Switching Costs, Cost Advantage, Brand/Trust, and Intangible/Legal barriers.',
    'A medieval castle without a moat gets overrun; a business with fat margins and no moat gets copied to zero profit.',
    'Don’t ask “Is it growing fast today?” Ask “Can a funded rival copy this in 3 years?”',
    ['Switching cost', 'Network effect', 'ROIC'],
    'Comparing a trendy café vs. a deeply embedded enterprise payroll/ERP software company.',
    [
      { label: 'Trendy café', detail: 'Low moat: any well-funded rival opens across the street next month.' },
      { label: 'Enterprise ERP', detail: 'Huge switching costs: migrating 10,000 employees breaks workflows.' }
    ],
    'Sticky moats let companies compound profits steadily and defend pricing power.',
    'Which business has the strongest Switching Cost moat?',
    ['A roadside umbrella seller', 'Core banking software integrated into 500 bank branches', 'A generic T-shirt shop', 'A fruit stand'], 1,
    'Replacing core mission-critical software risks downtime, retraining, and data loss.',
    ['Check all 5 moats before paying up for a “quality” business.', 'Watch whether the moat is widening or slowly eroding over time.', 'Moats show up in numbers as persistently high margins & return on capital.']),

  mn(9, 2, 'Howard Marks’ Second-Level Thinking',
    'First-level thinking asks “Is it a good company?” Second-level asks “What’s already priced in?”',
    'Beat consensus', 'To outperform, be BOTH right AND non-consensus',
    'Howard Marks explains that simple, obvious insights (“this company is awesome, buy!”) earn average returns because everyone else sees them too and bids the price up. Second-level thinking looks a layer deeper: what does the market EXPECT, why might the crowd be wrong, and what are the odds across scenarios?',
    'In a horse race, picking the fastest horse loses money if everyone already bet on it at terrible 1.05× odds.',
    'A great business at an absurd price can be a terrible investment—always check expectations.',
    ['Consensus', 'Priced in', 'Howard Marks'],
    'A beloved software company beats earnings estimates by 10% yet its stock DROPS 15% next morning.',
    [
      { label: '1st-level surprise', detail: '“Good news happened—why did the stock fall?!”' },
      { label: '2nd-level answer', detail: 'The stock was priced for a 30% beat; 10% disappointed consensus.' }
    ],
    'Stock prices react to reality VS. expectations — not reality alone.',
    'When does second-level thinking generate market-beating returns?',
    ['By agreeing with popular headlines', 'When your view differs from consensus AND turns out closer to reality', 'By trading every single hour', 'By ignoring valuation completely'], 1,
    'Being non-consensus alone loses if you’re wrong; matching consensus earns average returns.',
    ['Always ask: “What must happen for today’s price to make sense?”', 'Distinguish between a good COMPANY and a good INVESTMENT.', 'Think in probability ranges rather than single confident predictions.']),

  mn(10, 2, 'Charlie Munger’s Principle of Thinking Backward',
    'Invert, always invert: tell me where I’m going to die so I never go there.',
    'Avoid ruin', 'Eliminating stupidity beats chasing brilliance',
    'Inspired by mathematician Carl Jacobi, Charlie Munger popularized Inversion: instead of asking “How do I get rich fast?”, invert the question—“How do I guarantee going broke?” List every ruin trap (excess leverage, FOMO, concentrated scams, panic selling, zero insurance) and refuse to touch them.',
    'It’s far easier to reliably avoid 5 terrible ways to wreck a portfolio than to discover the 1 genius 100-bagger.',
    'Great investing is mostly winning by NOT losing badly.',
    ['Inversion', 'Premortem', 'Munger'],
    'Before investing ₹5L into a hot mid-cap stock or new business venture.',
    [
      { label: 'Invert the deal', detail: 'Write 3 ways this loses 70% (debt pile, single buyer, founder hype).' },
      { label: 'Gate check', detail: 'If any ruin trigger is active right now, pass immediately.' }
    ],
    'Killing bad deals upfront preserves capital for truly resilient compounders.',
    'Which approach best applies Munger’s “think backward” principle to investing?',
    ['Chasing the highest-risk rumor', 'Listing guaranteed ways to lose money (leverage, panic, hype) and ruling them out', 'Copying influencers blindly', 'Ignoring downside scenarios'], 1,
    'Removing catastrophic errors raises your long-run compounded return dramatically.',
    ['Run a 5-minute “how does this blow up?” premortem before every major buy.', 'Avoid leverage, fraud, and forced selling at all costs.', 'Consistent good judgment beats occasional heroic guesses.']),

  // ---- Module 3: Risk, Probability & Cycles (5) ----
  mn(11, 3, 'Asymmetric Risk and Return',
    'Win big when you’re right; survive effortlessly when you’re wrong.',
    '−1× vs +10×', 'Seek convex payoffs with capped downside',
    'Symmetric bets pay +100% or −100%. Asymmetric (convex) bets risk a small, known, survivable downside in exchange for massive or open-ended upside. Because losses hurt harder mathematically (a −50% loss requires a +100% gain just to break even!), smart risk-takers stack small capped-downside bets.',
    'Launching a lean digital product costs evenings + ₹5k (capped downside) while upside scales globally to millions.',
    'Protect the floor ruthlessly; let the ceiling stay wide open.',
    ['Convexity', 'Expected value', 'Optionality'],
    'A bet has a 25% chance to win 6× your stake (+₹600) and a 75% chance to lose your stake (−₹100).',
    [
      { label: 'Expected Value math', detail: 'EV = (0.25 × 600) + (0.75 × −100) = +150 − 75.' },
      { label: 'Result', detail: 'EV = +₹75 per ₹100 risked — even though you lose 75% of tries!' }
    ],
    'Win rate alone misleads: payoff size × probability is what actually builds wealth.',
    'If a portfolio falls by 50%, what gain is required just to get back to break-even?',
    ['+50%', '+75%', '+100%', '+150%'], 2,
    '100 → 50 is −50%; climbing 50 → 100 requires doubling (+100%)!',
    ['Avoid “picking up pennies in front of a steamroller” (tiny upside, ruin downside).', 'Small position sizes keep losing bets survivable.', 'Build career & investment portfolios with positive optionality.'],
    {
      title: 'Expected Value (Asymmetry Lens)',
      intro: 'Even a low win-rate bet wins big when the upside dwarfs the capped loss:',
      latex: 'EV = p \\cdot G - (1 - p) \\cdot L',
      fallback: 'EV = p * G - (1 - p) * L',
      terms: [
        { symbol: 'p', meaning: 'Probability of winning outcome (0 to 1).' },
        { symbol: 'G', meaning: 'Gain size if you win.' },
        { symbol: 'L', meaning: 'Capped loss size if you are wrong (keep survivable!).' }
      ]
    }),

  mn(12, 3, 'Risk vs. Uncertainty',
    'Risk is rolling a die; uncertainty is not knowing how many sides the die has.',
    'Knightian', 'Knowable odds vs. unknowable surprises',
    'Economist Frank Knight separated Risk (situations where probabilities can be accurately calculated, like dice or actuarial tables) from true Uncertainty (novel events like pandemics, wars, or AI breakthroughs where historical odds don’t exist). Treating uncertainty like neat spreadsheet risk causes catastrophic blowups.',
    'Casino roulette is pure risk (exact 18/37 odds). The next decade’s global macro crisis is pure uncertainty.',
    'Price measurable risk with models; survive true uncertainty with humility, buffers, and diversification.',
    ['Knightian risk', 'Fat tails', 'Robustness'],
    'A fund models stock crashes assuming “normal bell curve” odds, claiming a 2008-scale drop happens once in 10,000 years.',
    [
      { label: 'Model flaw', detail: 'Used neat Gaussian risk math on wild uncertain markets.' },
      { label: 'Real-world shock', detail: 'Panic correlates all assets at once — blowing up leveraged funds.' }
    ],
    'Carry enough cash/resilience that an unmodeled surprise never forces you to sell.',
    'How should you protect yourself against TRUE uncertainty (unknowable odds)?',
    ['Add maximum leverage to boost yield', 'Trust a single precise forecast', 'Diversify, keep liquid cash buffers, and avoid ruin exposure', 'Ignore tail events'], 2,
    'Buffers and diversification survive events no model could ever predict.',
    ['Never mistake smooth past volatility for guaranteed future safety.', 'Leave slack in finances — debt leaves zero room for uncertainty.', 'Always ask: “How do I stay standing if my model is totally wrong?”']),

  mn(13, 3, 'Reversion to the Mean',
    'Trees don’t grow to the sky—and dark winters don’t last forever.',
    'Cycles revert', 'Extreme highs and lows pull back toward average',
    'Reversion to the mean is the statistical pull bringing abnormally high or low results back toward their long-run average. In markets, sky-high margins attract hungry competitors who crush returns back down, while hated bargains often survive better than feared and rebound.',
    'A cricket batter scoring 200 once doesn’t average 200 forever—they drift back near their true career average.',
    'Be wary of extrapolating the last 2 booming (or brutal) years forever.',
    ['Mean reversion', 'Valuation multiple', 'Cyclicality'],
    'A hot commodity stock earns 40% net margins (historical average 12%) and trades at 60× earnings.',
    [
      { label: 'Crowd extrapolation', detail: 'Assumes 40% margins stay forever because “this time is different.”' },
      { label: 'Mean-reversion reality', detail: 'Rivals flood supply → margins normalize to 15% → stock halves.' }
    ],
    'Don’t pay peak multiples on peak cyclical earnings.',
    'Why do extraordinarily high business margins often revert downward over time?',
    ['Gravity slows profits', 'Fat profits attract fierce competition & new capital supply', 'Accountants ban them', 'Customers prefer losing money'], 1,
    'Unless protected by a durable moat, abnormal profits invite rivals until returns normalize.',
    ['Beware “this time is different” during extreme booms or crashes.', 'Value cyclical firms on normalized multi-year earnings, not peak years.', 'Rebalancing automatically sells high (hot) and buys low (lagging).']),

  mn(14, 3, 'Ray Dalio’s Debt Cycles',
    'Credit feels like free income on the way up—and a hang-over on the way down.',
    '5–8 / 50–75 yr', 'Short- and long-term cycles driven by borrowing',
    'Ray Dalio models the economy as a machine powered by productivity growth plus credit cycles. Borrowing lets you spend MORE than you earn today (boom), which mechanically forces you to spend LESS than you earn later to repay (bust). Short-term cycles run ~5–8 years; long-term debt cycles peak every ~50–75 years.',
    'Using a credit card lets you throw a giant party this month—and eat plain rice next month to pay the bill.',
    'Know where you stand in the cycle: easy credit hides weak businesses; tight credit exposes them.',
    ['Credit cycle', 'Deleveraging', 'Dalio'],
    'Tracking an economy where credit grows 16%/yr while real incomes grow only 5%/yr and rates start rising.',
    [
      { label: 'Late-cycle warning', detail: 'Debt service eats a growing slice of household & company income.' },
      { label: 'Tightening effect', detail: 'Borrowers cut spending → asset prices dip → deleveraging begins.' }
    ],
    'Keep personal leverage low enough to thrive through both booms and tight-money winters.',
    'What is the core trade-off whenever someone borrows money (takes on credit)?',
    ['It creates permanent free wealth', 'It pulls future spending forward into today, requiring repayment later', 'It removes inflation forever', 'It guarantees higher income'], 1,
    'Credit accelerates growth short-term, creating cyclical repayments that cool demand later.',
    ['Don’t extrapolate easy-money booms as permanent normal.', 'Watch debt-to-income trends and central-bank interest rates.', 'Low personal debt makes downturns an opportunity rather than a crisis.']),

  mn(15, 3, 'The Pareto Principle',
    'A tiny handful of decisions, stocks, and clients create almost all your upside.',
    '80 / 20', 'Returns follow power laws — not neat bell curves',
    'The Pareto Principle (80/20 rule) reveals that roughly 80% of outcomes spring from 20% of inputs—and in investing, skew is even sharper: historically a tiny fraction of listed companies generated the entire net wealth creation of global stock markets above cash bills.',
    'In a venture or index portfolio, 1–2 breakout winners pay for dozens of dull or failed bets.',
    'Stop trimming your best compounders just to “book profits” while watering dead weeds.',
    ['Power law', '80/20 rule', 'Outliers'],
    'Auditing a 10-stock portfolio after 7 years.',
    [
      { label: 'Typical reality', detail: '3 stocks fell/flat, 5 returned ~8%, 2 compounded 10×!' },
      { label: 'Portfolio driver', detail: 'Those 2 winners generate ~78% of your entire net profit.' }
    ],
    'Missing just a handful of elite winners collapses long-run returns.',
    'What is the classic mistake investors make that breaks Pareto wealth creation?',
    ['Holding diversified index funds', 'Cutting big winning investments too early while keeping chronic losers', 'Saving regularly', 'Keeping fees low'], 1,
    'Peter Lynch called it “pulling out the flowers and watering the weeds.”',
    ['Audit where 80% of your career income, energy, and returns really come from.', 'Let durable high-quality winners compound without unnecessary fiddling.', 'Cut fees and tiny distractions; double down on high-leverage levers.']),

  // ---- Module 4: Economic Trade-Offs (5) ----
  mn(16, 4, 'Opportunity Cost',
    'The real price of anything isn’t its tag—it’s the best alternative you gave up.',
    'Hidden Price', 'Every “yes” secretly says “no” to something else',
    'Opportunity cost is the value of the next-best option you sacrifice when making a choice. Money spent on a depreciating luxury doesn’t just cost ₹X today—it costs everything that ₹X could have earned compounded in your best asset (plus every hour of life traded to earn it).',
    'Holding ₹10L idle in a 3% account when safe index funds or debt pay 8–12% quietly costs you ₹50k–₹90k/yr in missed growth.',
    'Before any big purchase or low-yield investment, ask: “Compared to what?”',
    ['Next-best alt', 'Trade-off', 'Capital alloc'],
    'Buying a ₹12,00,000 upgraded SUV instead of a reliable ₹7,00,000 car (₹5L difference).',
    [
      { label: 'Sticker view', detail: '“It’s only ₹5L extra for nicer seats.”' },
      { label: 'Opportunity cost (12%, 15 yrs)', detail: '₹5,00,000 × 1.12¹⁵ = ₹27,36,783!' }
    ],
    'That upgrade didn’t cost ₹5L — it quietly cost ₹27.4L of future freedom!',
    'What is the true opportunity cost of keeping excess cash earning 3% instead of 11%?',
    ['Zero, because cash feels safe', 'The 8%/yr compounded return (and purchasing power) foregone', 'Just the bank SMS fee', '3% per year'], 1,
    'Beyond emergency reserves, idle cash pays an invisible return penalty every year.',
    ['Always measure choices against the BEST realistic alternative.', 'Translate big impulse spends into future compounded value.', 'Time has opportunity cost too — spend money to buy back high-value hours.'],
    {
      title: 'True Future Cost of Spending',
      intro: 'What a rupee spent today actually costs your future net worth:',
      latex: '\\text{OC} = C \\cdot (1 + r)^{n}',
      fallback: 'OC = C * (1 + r)^n',
      terms: [
        { symbol: 'C', meaning: 'Cash spent on the purchase today.' },
        { symbol: 'r', meaning: 'Expected annual return of your next-best investment.' },
        { symbol: 'n', meaning: 'Years until retirement or financial goal.' }
      ]
    }),

  mn(17, 4, 'The Sunk Cost Fallacy',
    'Your loss is already gone—the market doesn’t care what price you bought at.',
    'Ignore past', 'Decide strictly on forward value from today',
    'The sunk cost fallacy tricks investors into holding dying stocks, bad real estate, or terrible businesses merely because they already invested heavily and hate admitting defeat. Past money and time cannot be refunded by staying stuck.',
    'Eating a stale ₹800 meal that makes you sick doesn’t refund the ₹800—you just lose your health too.',
    'The acid test: “If I had this sum in cash right now, would I buy this exact asset today?”',
    ['Day-zero test', 'Sunk cost', 'Clean exit'],
    'You bought a speculative stock at ₹1,000. It crashed to ₹400 and fundamentals deteriorated permanently.',
    [
      { label: 'Sunk-cost trap', detail: '“I’ll hold until it gets back to ₹1,000 so I break even!”' },
      { label: 'Forward-only test', detail: 'Ask: Would I put fresh ₹400 cash here today vs. a great business?' }
    ],
    'You don’t have to make it back the exact same way you lost it.',
    'Which mindset cleanly defeats the sunk cost fallacy?',
    ['Always wait until you break even on every trade', 'Ignore past cost and judge strictly by future risk-reward from today', 'Double down whenever a stock falls 50%', 'Hide your portfolio password'], 1,
    'Only forward-looking return on today’s capital matters when allocating money.',
    ['Check every holding with “Would I buy this fresh today?”', 'A loss is a tuition fee, not a lifelong prison sentence.', 'Separate ego (“being right”) from wealth (“making good next moves”).']),

  mn(18, 4, 'Diminishing Marginal Utility',
    'The first ₹50k changes your life; the tenth ₹50k barely moves the needle.',
    'Log curve', 'Extra satisfaction shrinks as spending climbs',
    'Diminishing marginal utility means each additional unit of money or consumption delivers less extra happiness than the previous one. Moving from survival to security is transformative; upgrading from a great laptop or watch to an ultra-luxury version gives fleeting joy at huge cost.',
    'Your first glass of cold water in a desert feels priceless. Your fifth glass feels uncomfortable.',
    'Spend generously on things that lift life’s floor (health, time, peace); stop chasing tiny luxury jumps.',
    ['Marginal utility', 'Enough', 'Satisfaction'],
    'Comparing how ₹1,00,000/yr extra changes happiness at two different spending levels.',
    [
      { label: 'From ₹2L → ₹3L/yr', detail: 'Covers safe housing, nutrition & bills → HUGE happiness jump.' },
      { label: 'From ₹50L → ₹51L/yr', detail: 'Imperceptible bump in daily well-being → better saved/given!' }
    ],
    'Knowing “enough” prevents sacrificing precious time for flat marginal joy.',
    'What does Diminishing Marginal Utility tell smart earners to do?',
    ['Always spend every extra rupee immediately', 'Shift surplus beyond high-utility comfort into freedom, time & savings', 'Avoid buying essentials', 'Never raise your income'], 1,
    'Past comfortable security, extra luxury buys tiny joy compared to freedom & peace.',
    ['Spend heavily where utility is steep: health, learning, sleep, loved ones.', 'Watch for tiny marginal status upgrades priced like massive luxuries.', 'Define your personal “enough” number early.']),

  mn(19, 4, 'Delayed Gratification',
    'Easy choices now create a hard life later; patient choices now buy effortless freedom.',
    'Wait = win', 'Trade small today-pleasure for compounding tomorrow',
    'Delayed gratification is choosing a larger, more durable future reward over a smaller, immediate impulse hit. In money, it separates perpetual paycheck-to-paycheck EMI living from accumulating assets that compound quietly in the background.',
    'Planting a mango seed takes patience and zero fruit in Year 1—then feeds your family for decades.',
    'You don’t need monk-level deprivation; automate patience once so willpower isn’t tested daily.',
    ['Present bias', 'Self-control', 'Pay yourself first'],
    'Wanting a ₹90,000 phone upgrade right after payday.',
    [
      { label: 'Instant route (EMI)', detail: 'Pays interest, loses compounding, thrill fades in 3 weeks.' },
      { label: 'Delayed route', detail: 'Park ₹10k/mo in a goal bucket; earn interest & buy calmly if still wanted.' }
    ],
    'Half the time, waiting 30 days proves you didn’t really want the impulse item anyway!',
    'Which habit makes delayed gratification dramatically easier without constant willpower?',
    ['Checking shopping apps nightly', 'Automating investments on payday & imposing a 30-day rule on big wants', 'Using higher-limit credit cards', 'Buying everything on zero-cost EMI'], 1,
    'Good friction and automation beat raw willpower every time.',
    ['Use a 48-hour or 30-day cooling-off rule for non-essential wants.', 'Pair small healthy pleasures today with patient long-term investing.', 'Every impulse skipped builds both net worth AND self-trust.']),

  mn(20, 4, 'Why People Make Irrational Money Decisions',
    'Your bank account runs on 2026 software—your brain still runs Stone Age survival code.',
    'Behavior > IQ', 'Emotions, status & noise outvote spreadsheets',
    'Traditional finance assumed humans are cold calculators. Real humans are emotional, social storytellers wired to survive immediate threats—not compound equities over 30 years. Fear, greed, envy, overconfidence, social proof, and present bias explain why smart doctors, engineers, and CEOs still make terrible money errors.',
    'A brilliant pilot still needs a cockpit checklist—because adrenaline ruins intuition under stress.',
    'Wealth isn’t about being the smartest person in the room; it’s about not doing dumb things when everyone else panics.',
    ['Money psychology', 'System 1/2', 'Checklists'],
    'Why do investors reliably earn LOWER returns than the very mutual funds they own?',
    [
      { label: 'The “behavior gap”', detail: 'Investors pile in AFTER hot rallies (greed) and exit AFTER crashes (fear).' },
      { label: 'Simple fix', detail: 'Pre-written rules + automated SIPs remove emotional timing.' }
    ],
    'Automation + simple checklists beat clever emotional timing almost every decade.',
    'What is the main driver of the “investor behavior gap” (earning less than your own funds)?',
    ['Fund calculators failing', 'Buying greedily after surges and selling anxiously after drops', 'Holding cash forever', 'Not watching daily market news'], 1,
    'Emotional market timing destroys more wealth than expense ratios ever could.',
    ['Design money systems so a panicked future-you can’t easily wreck them.', 'Limit portfolio checks to quarterly/monthly — noise drives impulse trades.', 'Write down your buy/sell rules BEFORE money is on the line.']),

  // ---- Module 5: Behavioral Biases in Markets (5) ----
  mn(21, 5, 'Loss Aversion Bias',
    'Losing ₹10,000 stings more than twice as hard as winning ₹10,000 feels good.',
    '~2.25× pain', 'Kahneman & Tversky’s Prospect Theory',
    'Nobel laureates Kahneman and Tversky showed that humans feel the pain of a loss roughly 2× to 2.5× as intensely as the pleasure of an equal gain. This asymmetry makes people freeze in cash to avoid temporary dips, sell winning stocks too early to “lock in,” and cling desperately to losers hoping to avoid realizing pain.',
    'A portfolio rising +₹20k then falling −₹20k leaves you feeling WORSE than if it never moved at all.',
    'Checking prices every hour maximizes loss-aversion pain — zoom out to years.',
    ['Prospect theory', 'Myopic loss', 'Volatility'],
    'Why do investors with a 25-year horizon panic over a routine 12% stock drop?',
    [
      { label: 'Daily check trap', detail: 'Stocks are red ~47% of individual days, triggering frequent 2.25× pain!' },
      { label: 'Zoom-out shift', detail: 'Rolling 10-year returns are overwhelmingly positive & calm.' }
    ],
    'Same asset, radically different pain — strictly depending on how often you look.',
    'Roughly how much stronger does a loss feel compared to an identical monetary gain?',
    ['0.5× (half as strong)', '1× (identical)', '2× to 2.5× stronger', '100× stronger'], 2,
    'Loss aversion (λ ≈ 2.25) explains risk paralysis, early profit-taking, and panic selling.',
    ['Check long-term investments rarely — volatility isn’t permanent loss.', 'Size risky positions so a 30% dip never ruins your sleep.', 'Judge decisions by process quality, not short-term red numbers.']),

  mn(22, 5, 'Mental Accounting',
    'Money doesn’t know if it came from salary, a bonus, or luck—stop putting it in fake jars.',
    '₹1 = ₹1', 'Every rupee is 100% fungible',
    'Mental accounting (coined by Richard Thaler) is our habit of dividing identical money into arbitrary emotional buckets—“bonus money” to blow recklessly, “savings” kept in low-yield FDs while carrying 36% credit card debt, or “house money” gambled away after winning a trade.',
    'Refusing to pay off a 36% credit-card bill using your 6% emergency FD is like bailing water out of one corner of a boat while drilling a hole in another.',
    'Always look at your ENTIRE consolidated balance sheet as one pool of fungible rupees.',
    ['Fungibility', 'Thaler', 'House money'],
    'Someone wins ₹1,00,000 from a stock gain, labels it “free house money,” and bets it on a risky tip.',
    [
      { label: 'Mental trick', detail: 'Treats profit differently from hard-earned salary savings.' },
      { label: 'Reality check', detail: 'Losing that ₹1L lowers net worth by the exact same ₹1L!' }
    ],
    'Only total net worth and after-tax cost/yield of each bucket matter.',
    'Which real-life habit is a classic example of harmful Mental Accounting?',
    ['Tracking net worth in one sheet', 'Holding low-interest savings while paying 36% APR credit card debt', 'Automating SIPs monthly', 'Comparing after-tax yields'], 1,
    'Paying 36% to protect a 6% savings jar guarantees a steep −30%/yr net loss!',
    ['Treat bonuses, tax refunds & dividends with the same respect as salary.', 'Pay off high-interest consumer debt before parking idle low-yield cash.', 'Beware the “house money” effect after big investment wins.']),

  mn(23, 5, 'Anchoring Effect',
    'The first number you see hijacks your judgment—even when it’s totally irrelevant.',
    'Ignore MRP', 'Past highs & purchase prices aren’t fair value',
    'Anchoring happens when your brain latches onto an arbitrary initial number (a stock’s all-time high, your purchase price, or a crossed-out “MRP ₹9,999”) and judges every later number relative to it. In markets, a stock down 60% from its peak can STILL be wildly overpriced.',
    'A ₹10,000 shirt marked down to ₹5,000 feels like “saving ₹5,000”—even if it’s only worth ₹1,500.',
    'Erase old price charts & MRPs; ask what the asset is worth purely from future cash flows.',
    ['Price anchor', 'All-time high', 'Framing'],
    'A hyped startup stock peaked at ₹1,000 during a bubble and now sits at ₹400 (“60% off!”).',
    [
      { label: 'Anchored trap', detail: '“It’s so cheap compared to ₹1,000—must bounce back!”' },
      { label: 'Unanchored check', detail: 'Earnings are ₹4/share → still trading at 100× P/E (expensive!).' }
    ],
    'A stock down 90% can still fall another 90% from there.',
    'Why is “buying a stock purely because it’s down 50% from its high” dangerous?',
    ['Stocks can never drop more than 50%', 'The old peak may have been a bubble—making today’s price still overvalued', 'Dividends become illegal', 'Brokerages ban recovery'], 1,
    'The past peak is an irrelevant anchor, not a measure of intrinsic business value.',
    ['Evaluate stocks on forward cash flows & valuation—never distance from ATH.', 'In retail shopping, ignore crossed-out MRPs and judge true utility.', 'Negotiate salaries and prices by preparing data-backed anchors first.']),

  mn(24, 5, 'Herd Mentality',
    'Running with the crowd feels safest right before the cliff.',
    'FOMO Trap', 'Social proof pushes crowds to buy tops & sell bottoms',
    'Evolution wired humans to follow the tribe—if 50 neighbors ran, you ran too. In investing, that exact instinct flips backward: when everyone is euphorically buying a hot asset, prices are already stretched and future returns low; when crowds flee in panic, bargains appear.',
    'By the time your barber, uncle, and group chat are bragging about doubling money on a coin or theme, the easy money is already gone.',
    'Popular consensus feels warm and cozy—yet rarely comes with a cheap price tag.',
    ['FOMO', 'Bubble', 'Contrarian'],
    'A speculative theme jumps 4× in 12 months. Everyone rushes in afraid of “missing out.”',
    [
      { label: 'Emotional pull', detail: 'Seeing friends win makes patience feel painfully stupid.' },
      { label: 'Cycle outcome', detail: 'Late buyers fund early exits right before a 70% drawdown.' }
    ],
    'Independent valuation beats loud dinner-table validation every time.',
    'When is crowd comfort and excitement around an asset usually highest?',
    ['At the very bottom of a crash', 'When prices are heavily stretched near a bubble peak', 'During boring flat decades', 'Before anyone hears about it'], 1,
    'Prices peak when the last skeptic finally capitulates and joins the crowd.',
    ['Treat sudden “everyone is getting rich on X” hype as a yellow caution flag.', 'Separate social validation from objective valuation.', 'Follow a written investment plan so FOMO can’t hijack your buys.']),

  mn(25, 5, 'Survivorship Bias',
    'You only hear the winners’ podcasts—the graveyard doesn’t do interviews.',
    'Check N!', 'Always inspect the invisible denominator of failures',
    'Survivorship bias happens when you study only the visible winners (billionaire dropouts, surviving mutual funds, hot day-traders) while ignoring the thousands who took the exact same reckless risk and vanished silently. It makes extreme bets look far safer and smarter than reality.',
    'If 1,000 people flip a coin 10 times, someone gets 10 heads in a row—they’ll write a bestselling book on “My Coin-Flip Mindset.”',
    'Before copying any winning story, ask: “How many people tried this exact move and failed?”',
    ['Base rate', 'Denominator', 'Hidden failures'],
    'A broker advertises: “Our active funds averaged 18%/yr over the last 10 years!”',
    [
      { label: 'Hidden catch', detail: 'Poor-performing funds were quietly closed or merged out of the dataset.' },
      { label: 'Real truth', detail: 'Counting ALL funds that started 10 yrs ago pulls average far lower!' }
    ],
    'Always include delisted stocks, failed startups, and closed funds in your mental math.',
    'Why does studying ONLY billionaire college dropouts mislead career & money choices?',
    ['Billionaires never learned anything', 'It ignores the huge hidden base rate of dropouts who struggled without luck', 'Degrees cost zero', 'Luck never exists'], 1,
    'Missing the denominator makes low-odds lottery strategies look repeatable.',
    ['Look for traits common to WINNERS minus traits shared by FAILURES.', 'Beware fund charts, backtests, and social posts hiding losers.', 'Prefer repeatable high-base-rate processes over rare survivor stories.'])
];
