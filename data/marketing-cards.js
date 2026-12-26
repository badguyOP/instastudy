// ============================================================
// Track 10: Marketing — Brand, Virality, Offers & Copy (9 decks)
// ============================================================

const MOD = {
  1: { unitId: 'mkt-m1', unitLabel: 'Module 1 · Retention & Virality', topicId: 'mkt-growth', diff: 'Core' },
  2: { unitId: 'mkt-m2', unitLabel: 'Module 2 · Brand & Positioning', topicId: 'mkt-brand', diff: 'Core' },
  3: { unitId: 'mkt-m3', unitLabel: 'Module 3 · Offers & Direct Response', topicId: 'mkt-copy', diff: 'Core' }
};

function mkt(n, mod, title, hook, metricVal, metricLbl, briefText, analogy, remember, terms, exProb, exSteps, exAns, q, opts, ci, qExp, takeaways, equation = null) {
  const m = MOD[mod];
  const code = `MKT-${String(n).padStart(2, '0')}`;
  const slides = [
    { type: 'cover', hook, subtitle: `${title} · Marketing Case Studies`, metric: { value: metricVal, label: metricLbl } },
    { type: 'brief', kicker: 'In plain English', title, paragraphs: [briefText], analogy, terms, remember }
  ];
  if (equation) slides.push({ type: 'equation', kicker: 'Core formula', ...equation });
  slides.push(
    { type: 'diagram', kicker: 'Visual model', title, diagramId: `mkt-${String(n).padStart(2, '0')}`, caption: `${code} · ${title}` },
    { type: 'example', kicker: 'Breakdown', title: 'See it in action', problem: exProb, steps: exSteps, answer: exAns },
    { type: 'quiz', kicker: 'Quick check', question: q, options: opts, correctIndex: ci, explanation: qExp },
    { type: 'takeaways', title: `Steal this · ${code}`, bullets: takeaways }
  );
  return {
    id: `mkt-${n}`, track: 'marketing', code,
    unitId: m.unitId, unitLabel: m.unitLabel, topicId: m.topicId,
    topicTag: `Module ${mod} · Marketing`, difficulty: m.diff,
    title, readTimeMin: equation ? 4 : 3, baseLikes: 235 + ((n * 19) % 130),
    summary: briefText, objectives: takeaways,
    prerequisites: ['Curiosity about human behavior'], keyTerms: terms, slides
  };
}

export const MARKETING_CARDS = [
  // ---- Module 1: Retention & Virality (3) ----
  mkt(1, 1, 'Duolingo’s Retention Mechanics',
    'They didn’t win by teaching languages better—they won by making quitting feel painful.',
    'Streaks', 'Loss aversion + 2-minute daily wins = habit lock',
    'Duolingo treats retention as a game loop, not a textbook. It drops the Day-1 friction to a tiny 2-minute win, builds a visible Streak counter powered by loss aversion, offers a compassionate safety valve (Streak Freeze), stacks social accountability (Leaderboards & Friend Quests), and sends witty push reminders right when your habit window opens.',
    'A Streak is like a Tamagotchi pet: once you’ve kept it alive for 47 days, you’ll open the app on vacation just so it doesn’t die!',
    'Lower the starting friction to near zero, then raise the emotional cost of breaking the chain.',
    ['Streaks', 'Loss aversion', 'Streak Freeze', 'CURR'],
    'A user hits Day 30 of Spanish, gets busy on a Thursday night, and almost skips.',
    [
      { label: 'Witty cue', detail: 'Duo sends a dramatic, meme-worthy push notification at the exact hour they usually practice.' },
      { label: 'Safety valve', detail: 'If they still miss, Streak Freeze saves Day 30 instead of resetting to 0 (which causes permanent churn!).' }
    ],
    'Forgiving ONE missed day saves users who would otherwise quit forever out of frustration.',
    'Why is Duolingo’s “Streak Freeze” actually one of its highest-leverage retention features?',
    ['It lowers app store fees', 'It prevents rage-quitting when an unavoidable busy day breaks a long streak', 'It replaces all lessons', 'It blocks notifications'], 1,
    'Resetting a 60-day streak to 0 triggers massive demoralization and churn; Freeze keeps the habit loop alive.',
    ['Optimize for Current User Retention Rate (CURR) before pouring ad cash into top-of-funnel.', 'Make Day-1 success effortless (~2 minutes to first dopamine hit).', 'Use forgiveness mechanics so one bad day never permanently breaks the habit.']),

  mkt(2, 1, 'MrBeast’s Thumbnails & Titles',
    'If they don’t click in 0.2 seconds, the best video on Earth might as well not exist.',
    'CTR × AVD', 'Click-Through Rate opens the door; retention keeps it open',
    'MrBeast treats packaging (thumbnail + title) as HALF the production budget. A great thumbnail communicates ONE instant visual story with extreme contrast, expressive emotion, minimal words (0–3), and zero clutter—while the title opens an irresistible curiosity gap that the first 5 seconds of the video immediately confirm.',
    'A thumbnail is a roadside billboard at 120 km/h: if a driver needs to read a paragraph or squint at 8 icons, they drive straight past.',
    'One focal point, clear stakes, instant payoff—promise wildly in the click and over-deliver in the first 10 seconds.',
    ['Curiosity gap', '0.2s clarity', 'CTR', 'Expectation match'],
    'Rewriting a flat tech-creator title/thumbnail before hitting publish.',
    [
      { label: 'Weak draft', detail: '“My Trip to an Abandoned Island Vlog #14” + busy 6-photo collage.' },
      { label: 'MrBeast-style', detail: '“I Survived 7 Days Stranded on a Desert Island” + clean split frame: panicked face, tiny shelter, huge storm.' }
    ],
    'Zero redundant words between title and thumbnail — the image shows the stakes, the title names the challenge.',
    'What is the #1 mistake creators make in thumbnails and titles?',
    ['Using bright colors', 'Repeating the exact same title text on a cluttered thumbnail with no visual story', 'Testing ideas before filming', 'Delivering on the promise in the intro'], 1,
    'Redundant text wastes prime visual space and slows comprehension past the split-second scroll window.',
    ['Thumbnail + title work as ONE team: never repeat the same words in both.', 'Design thumbnails at tiny phone-feed size first — if it reads small, it wins big.', 'Match the first 5 seconds straight to the click promise or viewers bounce immediately.']),

  mkt(3, 1, 'Spotify Wrapped',
    'Give people a mirror that makes them look cool, and they’ll run your ad campaign for free.',
    'Zero CAC', 'Engineered virality built on identity & nostalgia',
    'Spotify Wrapped transforms boring private listening logs into a shareable annual identity card. Every slide is pre-formatted for Instagram Stories (`9:16`), drenched in bold color, laced with playful humor, and designed around flattering personal identity (“You’re in the top 0.5% of fans!”)—so millions of users eagerly post free billboards for Spotify every December.',
    'Nobody wants to share a spreadsheet of their habits—everyone wants to share a concert poster starring their own taste!',
    'People don’t share YOUR product; they share a version of THEMSELVES that your product helps them display.',
    ['Ego-bait', 'Shareable artifact', 'Social proof', 'Data storytelling'],
    'Why Wrapped explodes every year while most “Year in Review” emails get deleted.',
    [
      { label: 'Boring report', detail: '“You logged 14,208 minutes across 612 sessions.” (Private, dry, unshareable.)' },
      { label: 'Wrapped framing', detail: '“Top 0.5% listener! Your Listening Personality: The Time Traveler.” (9:16 card built for IG Stories.)' }
    ],
    'One tap turns private customer data into a glowing badge of belonging — triggering FOMO among non-users.',
    'What psychological engine makes Spotify Wrapped spread organically every December?',
    ['Users get paid per share', 'Identity expression, flattering status & FOMO packaged in share-ready 9:16 cards', 'Mandatory posting to unlock music', 'Huge TV ad spending only'], 1,
    'Wrapped lets users broadcast taste and status effortlessly, turning customers into the distribution channel.',
    ['Look at the data your product already collects — turn it into a proud identity badge.', 'Design the share format natively for social feeds (zero cropping, bold contrast).', 'Tie sharing to a cultural calendar moment so everyone posts simultaneously (FOMO wave).']),

  // ---- Module 2: Brand & Positioning (3) ----
  mkt(4, 2, 'Old Apple Ads',
    'Never sell 1,000 megabytes when you can sell “1,000 songs in your pocket.”',
    'Identity > Specs', 'Sell who the customer becomes, not the circuit board',
    'From “1984” to “Think Different” to the iconic iPod silhouette ads, classic Apple marketing ruthlessly stripped away tech jargon. Instead of listing clock speeds and RAM, Apple connected its hardware to human rebellion, creativity, and joy—making every product feel like a badge for dreamers and misfits.',
    'Compare a spec sheet (“5 GB 1.8-inch HDD, FireWire 400”) with one crisp emotional line: “1,000 songs in your pocket.”',
    'Features inform the spreadsheet; emotional benefits and identity move the credit card.',
    ['Think Different', 'Benefit framing', 'Minimalism', 'Category emotion'],
    'Translating a technical product spec into an unforgettable old-Apple headline.',
    [
      { label: 'Engineer spec', detail: '“5000mAh Li-Po cell, 65W GaN PD charging, 180g aluminum chassis.”' },
      { label: 'Apple translation', detail: '“Power for your entire weekend. Lighter than your wallet.”' }
    ],
    'Simplicity removes cognitive friction and elevates the product above commodity price wars.',
    'In “Think Different,” what did Apple intentionally leave OUT of the ad?',
    ['Human faces', 'Product specs, prices, and even computers themselves', 'Music', 'A logo'], 1,
    '“Think Different” celebrated the values of its tribe rather than boasting about processors — cementing lifelong brand equity.',
    ['Translate every technical feature into one concrete human outcome.', 'Use clean visual contrast so your ad stands out immediately in a noisy feed.', 'Stand for a clear worldview your ideal customers want to identify with.']),

  mkt(5, 2, 'Nike’s Brand Storytelling',
    'Nike never talks about shoe foam—it talks about the moment you almost quit.',
    'Hero Arc', 'The customer is the hero; your brand is the quiet mentor',
    'Nike sells athletic shoes, yet its greatest ads barely mention stitching or rubber. Using classic myth storytelling, Nike honors the sweat, doubt, and grit inside ordinary and elite athletes alike—positioning the customer as the hero overcoming resistance and Nike simply as the spark that says “Just Do It.”',
    'Luke Skywalker is the hero, not Obi-Wan’s cloak. Nike is the mentor handing you courage at the starting line.',
    'Great brand storytelling validates a struggle your audience feels privately and celebrates their greatness.',
    ['Hero’s journey', 'Emotional resonance', 'Find Your Greatness', 'Brand archetype'],
    'Structuring a 30-second brand story Nike-style instead of a product demo.',
    [
      { label: 'Forgettable ad', detail: '“New dual-density midsole with 18% more bounce! Buy now for ₹9,999.”' },
      { label: 'Nike arc', detail: '5:00 AM rain. Heavy breathing. Alarm snooze almost hit. Foot steps out the door. “Just Do It.”' }
    ],
    'When people feel deeply understood by a brand, they defend it like a team jersey.',
    'In classic Nike storytelling, who plays the role of the HERO?',
    ['Nike’s CEO', 'The factory machines', 'The everyday or elite athlete pushing past self-doubt', 'The shoebox designer'], 2,
    'Making the customer the hero builds lasting emotional loyalty far stronger than any feature claim.',
    ['Honor the unglamorous struggle behind your customer’s goal.', 'Repeat one timeless belief consistently for decades rather than chasing weekly trends.', 'Let your product enable the victory — never steal the spotlight from the buyer.']),

  mkt(6, 2, 'Liquid Death’s Positioning',
    'It’s literally just canned water—yet fans tattoo the logo on their arms.',
    'Category of 1', 'Radical contrast + humor beats “better” in a boring aisle',
    'Water is the ultimate commodity: invisible, nearly free, and covered in identical pastel mountains. Liquid Death shattered the aisle by wrapping pure water inside heavy-metal tallboy cans called “Murder Your Thirst”—earning sober partygoers cool status, endless earned PR, and cult fan devotion without spending like Coca-Cola.',
    'Putting boring water in a sparkling mountain bottle gets ignored. Putting it in a punk-rock skull can makes the entire room ask “what is THAT?”',
    'Different beats better. In a crowded commodity category, personality and polarization become your moat.',
    ['Positioning', 'Pattern interrupt', 'Earned media', 'Commodity escape'],
    'Why a sober attendee loves holding a Liquid Death can at a bar or concert.',
    [
      { label: 'Problem', detail: 'Holding a clear plastic water bottle feels awkward and “uncool” at a loud party.' },
      { label: 'Positioning flip', detail: 'A tall matte metal can looks cooler than beer — solving a social friction point nobody noticed!' }
    ],
    'They didn’t change H₂O chemistry; they changed the social meaning of drinking water.',
    'What lesson does Liquid Death teach anyone entering a crowded, boring market?',
    ['Always cut your price to the cheapest', 'Look identical to market leaders so you blend in safely', 'Break category visual rules and solve an unspoken identity/social tension', 'Never use humor'], 2,
    'Extreme visual contrast earns free word-of-mouth attention that ad budgets can barely buy.',
    ['Study every cliché in your industry — then ruthlessly invert one of them.', 'Entertaining marketing gets shared voluntarily; boring ads get skipped.', 'Strong positioning picks a clear tribe (even if skeptics don’t “get it”).']),

  // ---- Module 3: Media, Offers & Direct Response (3) ----
  mkt(7, 2, 'Red Bull’s Media Empire',
    'Stop interrupting what people love — become the thing they line up to watch.',
    'Media > Ads', 'Own the attention channel so your product sells itself',
    'Instead of spending billions buying annoying 30-second commercials, Red Bull built an actual global media house: F1 teams, Stratos space jump, extreme sports documentaries, music festivals, and viral clips. The energy drink sits quietly in the corner of jaw-dropping stories people willingly watch for hours.',
    'Traditional ads rent a tiny billboard beside the highway. Red Bull built the entire stadium, hosted the concert, and sells drinks at the gate.',
    'A media brand lowers customer acquisition cost forever by earning attention you never have to re-rent.',
    ['Content moat', 'Owned media', 'Red Bull Stratos', 'Attention arbitrage'],
    'Comparing renting ads vs. building an owned media asset over 5 years.',
    [
      { label: 'Rented ads', detail: 'Spend ₹10L/mo → leads flow today. Stop paying tomorrow → traffic drops to zero instantly.' },
      { label: 'Media empire', detail: 'Build flagship shows/tools/communities tied to your brand worldview → compounding free reach.' }
    ],
    'When 38 million people watched Felix jump from space, Red Bull earned priceless global equity without shouting “buy our can!”',
    'What is the core strategic advantage of Red Bull’s “media company that sells drinks” model?',
    ['It eliminates manufacturing costs', 'People voluntarily seek out & share the brand’s content, creating durable earned attention', 'Energy drinks require TV licenses', 'It never needs a logo'], 1,
    'Turning marketing into genuine entertainment transforms an expense into a compounding equity asset.',
    ['Ask: “What would our audience happily watch even if we removed the sales pitch?”', 'Own distribution channels directly instead of renting expensive clicks forever.', 'Tie every wild content stunt back to one clear brand feeling (“Gives You Wiiings”).']),

  mkt(8, 3, 'Hormozi’s Offer Building',
    'Make an offer so stupidly good that people feel foolish saying no.',
    'V = (D×L)/(T×E)', 'Maximize Dream & Proof; crush Time Delay & Effort',
    'Alex Hormozi’s Value Equation explains why some people charge ₹1L effortlessly while rivals struggle at ₹5k. Perceived value skyrockets when you amplify Dream Outcome and Likelihood of Success — and ruthlessly shrink Time Delay and Effort/Sacrifice. Bundle bonuses, clear guarantees, and honest scarcity around the real core obstacle to build a Grand Slam Offer.',
    'Compare “Gym membership + workout PDF” (slow, hard work!) vs. “Done-with-you 6-week body reset, meals mapped, coach texts daily, pay-less guarantee.”',
    'Price wars happen when your offer looks identical to everyone else’s — differentiate the VALUE, not the discount.',
    ['Value Equation', 'Grand Slam Offer', 'Risk reversal', 'Time-to-value'],
    'Turning a commoditized freelance web-design offer into a Grand Slam Offer.',
    [
      { label: 'Weak offer', detail: '“I build nice React websites for ₹30,000.” (Buyer wonders: will it even bring leads?)' },
      { label: 'Grand Slam flip', detail: '“High-converting clinic booking site live in 7 days — we write copy + set up ads, or we work free until booked.”' }
    ],
    'Notice the flip: faster speed (T↓), less client work (E↓), higher certainty (L↑), clearer cash outcome (D↑)!',
    'According to Hormozi’s Value Equation, what explodes perceived value fastest?',
    ['Adding more technical jargon', 'Raising effort required from the customer', 'Driving Time Delay and Effort/Sacrifice as close to zero as possible', 'Lowering the Dream Outcome'], 2,
    'People pay massive premiums for speed, certainty, and done-for-you convenience.',
    ['Audit every product step: where do buyers wait too long or work too hard?', 'Reverse risk with a credible guarantee tied to the buyer’s biggest fear.', 'Sell the transformation/outcome — never the hours or raw deliverable list.'],
    {
      title: 'Hormozi’s Value Equation',
      intro: 'Push the top two UP and drive the bottom two DOWN toward zero:',
      latex: '\\text{Value} = \\frac{\\text{Dream Outcome} \\times \\text{Perceived Likelihood}}{\\text{Time Delay} \\times \\text{Effort \\& Sacrifice}}',
      fallback: 'Value = (Dream Outcome × Perceived Likelihood) / (Time Delay × Effort & Sacrifice)',
      terms: [
        { symbol: 'Dream Outcome', meaning: 'How badly they want the end result (bigger ↑).' },
        { symbol: 'Likelihood', meaning: 'Proof, guarantees & case studies making success believable (↑).' },
        { symbol: 'Time Delay', meaning: 'Wait between paying and seeing real results (shrink ↓).' },
        { symbol: 'Effort', meaning: 'Friction, homework & pain the buyer must endure (shrink ↓).' }
      ]
    }),

  mkt(9, 3, 'Old-School Direct Response (Ogilvy & Halbert)',
    'On average, 5× as many people read the headline as read the body copy.',
    '80¢ Headline', 'Specificity, starving crowd & one unmistakable CTA',
    'Legends like David Ogilvy and Gary Halbert wrote copy measured by cash register receipts — not ad awards. Their timeless playbook: first find a starving crowd (demand > cleverness), write a magnetic specific headline carrying a clear promise, prove claims with vivid concrete facts (not vague fluff), write like a human friend (slippery slide), and ask for the exact next action.',
    'Ogilvy famously didn’t shout “World’s quietest car!” — he wrote: “At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock.”',
    'Clarity and specificity beat clever wordplay every single time — and the market always beats the copywriter.',
    ['Ogilvy', 'Halbert', 'Starving crowd', 'Specificity'],
    'Comparing vague modern fluff vs. Ogilvy-style specific direct response.',
    [
      { label: 'Vague fluff', detail: '“Unlock synergistic next-gen productivity solutions for your growing business!”' },
      { label: 'Direct response', detail: '“Cut weekly invoice chasing from 6 hours to 12 minutes — try free on 10 clients today.”' }
    ],
    'Specific numbers feel instantly verifiable; vague adjectives scream “ignore this ad!”',
    'Gary Halbert famously asked: “If we both opened a burger stand, what ONE advantage would you want most?” What was his answer?',
    ['A neon sign', 'A starving crowd', 'Gold-plated napkins', 'A clever 4-word slogan'], 1,
    'Even average copy sells massively to desperate buyers; brilliant copy dies in front of an indifferent crowd.',
    ['Spend half your writing time testing headlines — if it fails, nobody reads line 2.', 'Replace vague hype (“best/fastest”) with concrete proof and numbers.', 'Every direct-response piece ends with ONE frictionless, unmistakable Call to Action.'])
];
