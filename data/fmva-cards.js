// ============================================================
// Track 4: Selective CFI FMVA Playbook (2026 Curriculum)
// 4 Modules · 12 Full Study Decks (with inline Briefs & Examples!)
// ============================================================

export const FMVA_CARDS = [
  // ---------- MODULE 1: Strategy & Institutional Standards ----------
  {
    id: 'fmva-1-1',
    track: 'fmva',
    code: 'FMVA-1.1',
    unitId: 'fmva-m1',
    unitLabel: 'Module 1 · Strategy & Standards',
    topicId: 'fmva-strategy',
    topicTag: '80/20 Playbook · Strategy',
    difficulty: 'Foundation',
    title: 'Selective Extraction vs. Full FMVA Badge',
    readTimeMin: 4,
    baseLikes: 242,
    summary: 'With CFA Level I (1590/1600), NISM Series-VIII, B.Com + MSc Math, and Greenback Forex treasury experience, you don’t need another badge—you need 1 audited, driver-based portfolio model built from the ~20% of FMVA that drives ~80% of hiring.',
    objectives: [
      'Separate high-ROI operational modeling from low-ROI certificate grinding.',
      'Anchor learning around 1 flagship Live Unit Economics & Cash Control Model.',
      'Focus study time (~26–30h max, faster template-first) on proof of work.'
    ],
    prerequisites: ['Target role: BizOps / Financial Analyst / Founder’s Office'],
    keyTerms: ['Proof of work', '80/20 extraction', 'Driver-based model', 'Template-first'],
    slides: [
      {
        type: 'cover',
        hook: 'Why skip 100 hours chasing an FMVA badge?',
        subtitle: 'Extract the ~20% of CFI FMVA (Feb 2026) that wins BizOps & Founder’s Office offers.',
        metric: { value: '~26 hrs', label: '7 Core + 3 Electives instead of 100+ hr certificate grind' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Credibility is already solved—now prove execution',
        paragraphs: [
          'CFA Level I (1590/1600), NISM Series-VIII, MSc Mathematics, and derivative valuation experience at Greenback Forex already prove your finance theory. Startup founders and BizOps leads don’t hire off a second badge on LinkedIn.',
          'They hire the person who turns messy operational assumptions into a clean Excel model showing CM1/CM2 margin leaks, monthly cash runway, Best/Base/Worst scenarios, and a sharp 1-page dashboard.'
        ],
        analogy: 'Buying a second gym membership badge doesn’t impress anyone—lifting the actual weight (shipping 1 clean, defensible workbook) does.',
        remember: 'Treat FMVA as a tactical template library, not a school exam.'
      },
      {
        type: 'diagram', kicker: '80/20 map', title: 'What to DO vs. SKIP (Feb 2026 Lineup)',
        diagramId: 'fmva-80-20',
        caption: 'Figure 1 · Cut IB/PE valuation fluff and sector tracks; put 100% of hours into operational drivers, cash runway, and executive clarity.'
      },
      {
        type: 'example', kicker: 'Real-world scenario', title: 'What actually gets callbacks',
        problem: 'Compare two applicants for a Founder’s Office role at a capital-intensive drone/space startup.',
        steps: [
          { label: 'Applicant A', detail: 'Lists “CFI FMVA Certified” with no link or live workbook.' },
          { label: 'Applicant B', detail: 'Links a clean Live Unit Economics & Cash Control Model right on resume/LinkedIn.' },
          { label: 'Founder opens workbook', detail: 'Sees green Checks=OK, CM1/CM2 drivers, 12-mo cash runway dip, and 1-page Exec Summary.' },
          { label: 'Hiring outcome', detail: 'Applicant B skips straight into case-study / founder conversation!' }
        ],
        answer: 'One shipped, audited model beats ten course certificates.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'With CFA L1 (1590/1600) already on your resume, which approach maximizes ROI for BizOps / Founder’s Office?',
        options: [
          'Grind linearly from Module 1 to Module 14 + pass the final exam.',
          'Extract the 7 operational Core + 3 Elective modules and build 1 flagship workbook.',
          'Focus solely on Mining and Bank Valuation electives.',
          'Re-watch Accounting Fundamentals videos.'
        ],
        correctIndex: 1,
        explanation: 'Selective template-first extraction builds concrete proof of work in a fraction of the time.'
      },
      {
        type: 'takeaways', title: 'Focus ruthlessly on proof of work',
        bullets: [
          'You already have theory credibility—now demonstrate operational execution.',
          'Target 7 Core + 3 Electives (~26h, much faster template-first).',
          'Anchor everything to your Live Unit Economics & Cash Control Model.'
        ]
      }
    ]
  },

  {
    id: 'fmva-1-2',
    track: 'fmva',
    code: 'FMVA-1.2',
    unitId: 'fmva-m1',
    unitLabel: 'Module 1 · Strategy & Standards',
    topicId: 'fmva-strategy',
    topicTag: 'Formatting · Core (~3h)',
    difficulty: 'Foundation',
    title: 'Financial Modeling Guidelines (~3h)',
    readTimeMin: 3,
    baseLikes: 196,
    summary: 'Institutional formatting makes a founder or VP of Finance trust your workbook in the first 5 seconds: blue hardcoded inputs, black same-sheet formulas, green cross-sheet links, and left-to-right tab flow.',
    objectives: [
      'Apply universal blue/black/green color coding consistently.',
      'Structure tabs cleanly from Cover → Exec Summary → Inputs → Engine → Checks.',
      'Separate assumptions strictly from calculations.'
    ],
    prerequisites: ['Basic Excel fluency'],
    keyTerms: ['Blue inputs', 'Black formulas', 'Green links', 'Tab architecture'],
    slides: [
      {
        type: 'cover',
        hook: 'How does a VP of Finance spot an amateur spreadsheet in 5 seconds?',
        subtitle: 'Financial Modeling Guidelines: color coding & tab discipline.',
        metric: { value: 'Blue · Blk · Grn', label: 'inputs · formulas · cross-sheet links' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Make your workbook readable without you in the room',
        paragraphs: [
          'A sloppy spreadsheet hides hardcoded numbers inside formulas like `=B12*1.15`, making audits impossible and causing silent errors when someone updates assumptions.',
          'Institutional guidelines solve this visually: blue font = editable assumption, black font = formula on the same tab, green font = link pulling from another tab. Tabs flow left to right so anyone immediately finds the summary and the inputs.'
        ],
        analogy: 'It’s like color-coded electrical wiring inside a house—any electrician can open the panel and know which wire is live without guessing.',
        remember: 'Never bury a hardcoded number inside a black formula cell.'
      },
      {
        type: 'diagram', kicker: 'Standards', title: 'Color-coding & left-to-right tab flow',
        diagramId: 'fmva-guidelines',
        caption: 'Figure 1 · Put Cover and Executive Summary up front so busy founders get answers instantly without scrolling.'
      },
      {
        type: 'example', kicker: 'Before vs. after', title: 'Spotting a hidden hardcode',
        problem: 'Revenue cell C5 reads `=B5*1.08` (black font) instead of linking to an Assumptions tab.',
        steps: [
          { label: 'Why it breaks', detail: 'Nobody knows where 8% came from, and Scenario switches can’t change it!' },
          { label: 'Move input out', detail: 'Place `8.0%` in Assumptions tab cell B12 formatted in BLUE.' },
          { label: 'Link cleanly', detail: 'Change C5 to `=B5*(1+Assumptions!B12)` formatted in GREEN.' },
          { label: 'Result', detail: 'Anyone can stress-test growth instantly with zero broken formulas.' }
        ],
        answer: 'One cell = one role (either pure input OR pure formula).'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'In institutional financial modeling, what color represents a formula linking to a cell on a DIFFERENT worksheet tab?',
        options: ['Red', 'Blue', 'Green', 'Black'],
        correctIndex: 2,
        explanation: 'Blue = hardcoded input, Black = same-sheet formula, Green = cross-sheet link.'
      },
      {
        type: 'takeaways', title: 'Polish signals seniority instantly',
        bullets: [
          'Blue = input · Black = formula · Green = cross-sheet link.',
          'Order tabs cleanly: Cover → Exec Sum → Inputs → Schedules → 3-Stmt → Checks.',
          'Keep formulas short, consistent across columns, and free of hidden hardcodes.'
        ]
      }
    ]
  },

  // ---------- MODULE 2: Core Modeling Engine (~18.5h) ----------
  {
    id: 'fmva-2-1',
    track: 'fmva',
    code: 'FMVA-2.1',
    unitId: 'fmva-m2',
    unitLabel: 'Module 2 · Core Engine',
    topicId: 'fmva-core',
    topicTag: 'Highest-ROI Core (~8h)',
    difficulty: 'Core',
    title: 'Operational Modeling (~8h)',
    readTimeMin: 4,
    baseLikes: 258,
    summary: 'Arguably the #1 highest-ROI course in the entire FMVA lineup for BizOps and Founder’s Office. Build revenue, variable cost, CM1/CM2 margin leaks, and working capital schedules from real operational drivers.',
    objectives: [
      'Model Revenue = Volume × Price instead of flat % growth.',
      'Separate direct COGS (CM1) from fulfillment/acquisition costs (CM2).',
      'Link operational schedules straight into working capital and headcount.'
    ],
    prerequisites: ['Financial Modeling Guidelines'],
    keyTerms: ['CM1 / CM2', 'Driver schedule', 'Working capital', 'Margin leak'],
    slides: [
      {
        type: 'cover',
        hook: 'Why is “Operational Modeling” the single highest-ROI FMVA course?',
        subtitle: 'Model real volume, unit costs, CM1/CM2 margin leaks & schedules from scratch.',
        metric: { value: '~8 hrs', label: 'core backbone of every BizOps & Founder’s Office case study' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Stop modeling percentages—model how the business actually works',
        paragraphs: [
          'Bankers often shortcut forecasts with “COGS = 40% of revenue.” Founders and operators can’t make decisions off that! Operational modeling breaks revenue and costs down into real knobs: units sold, average selling price (ASP), raw BOM cost, shipping, payment fees, and headcount.',
          'Separating CM1 (price minus direct product cost) from CM2 (CM1 minus shipping, support, discounts, & variable marketing) exposes exactly where growth loses money before you scale.'
        ],
        analogy: 'A % shortcut is guessing fuel cost as “10% of road trip value.” Operational modeling multiplies miles ÷ mpg × gas price so you know the exact lever to pull.',
        remember: 'Build every key line item from Volume × Rate drivers—never blind percentages.'
      },
      {
        type: 'image', kicker: 'Architecture visual', title: 'From operational inputs to Executive Summary',
        src: './assets/fmva-model-engine.jpg',
        alt: 'Minimalist isometric illustration of blue driver tiles feeding financial statement slabs and a glowing executive dashboard',
        caption: 'Figure 1 · Clean driver inputs on the left feed modular schedules, linked statements, and a founder-ready dashboard.'
      },
      {
        type: 'diagram', kicker: 'Driver waterfall', title: 'Revenue → CM1 → CM2 → Schedules',
        diagramId: 'fmva-operational',
        caption: 'Figure 2 · Separating CM1 and CM2 spots hidden margin leaks like free-shipping subsidies or rising CAC instantly.'
      },
      {
        type: 'example', kicker: 'Worked example', title: 'Finding a hidden CM2 leak',
        problem: 'ASP = $100, direct COGS = $55, shipping + gateway = $18, variable ad/CAC per order = $31.',
        steps: [
          { label: 'CM1 (Gross Margin)', detail: '$100 − $55 = $45 (45% — looks great on the surface!).' },
          { label: 'Subtract fulfillment & fees', detail: '$45 − $18 = $27 left per order.' },
          { label: 'Subtract variable CAC', detail: '$27 − $31 = −$4 per order (losing money on every sale!).' },
          { label: 'BizOps insight', detail: 'Scaling volume accelerates cash burn until pricing, shipping, or CAC improves.' }
        ],
        answer: 'CM1 = $45 (+45%)  ·  CM2 = −$4 (−4% margin leak!)'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Why do BizOps teams break contribution margin into CM1 and CM2 instead of tracking only gross margin?',
        options: [
          'Tax laws require CM2.',
          'CM2 reveals variable fulfillment, payment, and acquisition costs that erase profit even when CM1 looks strong.',
          'CM1 ignores revenue.',
          'CM2 only applies to banks.'
        ],
        correctIndex: 1,
        explanation: 'A product with 45% CM1 can still lose cash on every order once shipping, returns, support, and paid CAC are subtracted.'
      },
      {
        type: 'takeaways', title: 'Build schedules founders actually run on',
        bullets: [
          'Model units × price and unit variable costs directly.',
          'Track CM1 and CM2 separately to catch silent margin leaks.',
          'Feed schedules straight into working capital & cash statements.'
        ]
      }
    ]
  },

  {
    id: 'fmva-2-2',
    track: 'fmva',
    code: 'FMVA-2.2',
    unitId: 'fmva-m2',
    unitLabel: 'Module 2 · Core Engine',
    topicId: 'fmva-core',
    topicTag: '3-Statement (~6.5h)',
    difficulty: 'Core',
    title: '3-Statement Modeling (~6.5h)',
    readTimeMin: 3,
    baseLikes: 207,
    summary: 'Skip “Introduction to 3-Statement Modeling” (already covered in CFA Level I) and jump straight into dynamically linking Income Statement → Cash Flow Statement → Balance Sheet so unit economics flow automatically into cash runway.',
    objectives: [
      'Link Net Income, D&A, Working Capital, CapEx, and Ending Cash cleanly.',
      'Ensure Balance Sheet updates dynamically when any driver changes.',
      'Tie operational assumptions straight to bank balance and runway.'
    ],
    prerequisites: ['CFA L1 accounting linking / Operational Modeling'],
    keyTerms: ['IS / BS / CFS', 'Retained Earnings', 'Ending Cash', 'Dynamic link'],
    slides: [
      {
        type: 'cover',
        hook: 'Skip the intro—wire the 3 statements into one living cash machine.',
        subtitle: 'Income Statement → Cash Flow Statement → Balance Sheet dynamic links.',
        metric: { value: 'A = L + E', label: 'must balance to $0.00 across every single scenario' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'One change ripples accurately everywhere',
        paragraphs: [
          'Because you already know accounting links from CFA Level I, skip the basic intro videos and focus solely on Excel wiring: Net Income flows into Operating Cash Flow and Retained Earnings; Ending Cash flows from CFS onto the Balance Sheet.',
          'When wired dynamically, tweaking pricing, hiring 2 engineers, or extending customer payment terms by 15 days updates profit, working capital, cash balance, and runway instantly.'
        ],
        analogy: 'Think of the 3 statements like connected water tanks: Profit fills the Cash tank only after Working Capital pipes (receivables, inventory, payables) adjust the level.',
        remember: 'If Assets − (Liabilities + Equity) ≠ 0, a link is broken—stop and fix it immediately.'
      },
      {
        type: 'diagram', kicker: 'Linkage map', title: 'How IS, CFS, and BS lock together',
        diagramId: 'fmva-3stmt',
        caption: 'Figure 1 · Ending Cash comes strictly from the Cash Flow Statement; Retained Earnings updates from Net Income − Dividends.'
      },
      {
        type: 'example', kicker: 'Worked trace', title: 'Tracing +$100 credit sale across all 3 statements',
        problem: 'You ship $100 of hardware (COGS $0 to isolate) on Net-60 invoice—no cash received yet.',
        steps: [
          { label: 'Income Statement', detail: 'Revenue +$100 → Net Income +$100 (ignoring tax).' },
          { label: 'Cash Flow Statement', detail: 'Net Income +$100, Δ AR (−$100 cash use) → Ending Cash $0 change!' },
          { label: 'Balance Sheet', detail: 'Assets: AR +$100. Equity: Retained Earnings +$100.' },
          { label: 'Check', detail: 'Assets (+$100) = L + E (+$100). Balanced at $0.00 diff!' }
        ],
        answer: 'Profit rose +$100, Cash moved $0—classic working-capital reality!'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'In a properly linked 3-statement model, where should Balance Sheet Cash pull from?',
        options: [
          'Hardcoded from bank estimate.',
          'Ending Cash on the Cash Flow Statement.',
          'Net Income on the Income Statement.',
          'Total Revenue × 0.15.'
        ],
        correctIndex: 1,
        explanation: 'Pulling Ending Cash from the CFS guarantees your balance sheet reconciles all operating, investing, and financing cash movements.'
      },
      {
        type: 'takeaways', title: 'One living engine, zero broken links',
        bullets: [
          'Skip Intro to 3-Statement—go straight to dynamic Excel linking.',
          'Let Ending Cash flow strictly from CFS → Balance Sheet.',
          'Verify balance check stays $0.00 under every scenario toggle.'
        ]
      }
    ]
  },

  {
    id: 'fmva-2-3',
    track: 'fmva',
    code: 'FMVA-2.3',
    unitId: 'fmva-m2',
    unitLabel: 'Module 2 · Core Engine',
    topicId: 'fmva-core',
    topicTag: 'Auditing (~2.5h)',
    difficulty: 'Core',
    title: 'Auditing & Balancing a 3-Statement Model (~2.5h)',
    readTimeMin: 3,
    baseLikes: 184,
    summary: 'An automated Checks & Alerts strip at the top of your workbook is one of the strongest signals of modeling maturity in any interview—catching balance diffs, sign flips, and negative cash instantly.',
    objectives: [
      'Build automated Balance Sheet, Cash Tie-Out, and Runway Alert flags.',
      'Follow systematic troubleshooting when a Balance Sheet goes out of balance.',
      'Avoid hiding errors with sloppy IFERROR wrappers.'
    ],
    prerequisites: ['3-Statement Modeling'],
    keyTerms: ['Checks strip', 'Reconciliation flag', 'Sign flip', 'Audit trail'],
    slides: [
      {
        type: 'cover',
        hook: 'What separates a senior model from a fragile spreadsheet?',
        subtitle: 'Automated Checks & Alerts flags that catch mistakes before the founder does.',
        metric: { value: 'ALL OK ✓', label: 'master error banner visible on Row 1 of your Executive Summary' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Build self-diagnosing spreadsheets',
        paragraphs: [
          'Every real-world model gets edited under deadline pressure. One accidental sign flip (+AR instead of −AR) silently ruins cash runway projections unless automated check rows scream immediately.',
          'Add a dedicated Checks tab plus a single red/green master banner on Row 1 of your Executive Summary covering BS balance = 0, CFS ending cash = BS cash, sum of parts = totals, and minimum cash alerts.'
        ],
        analogy: 'Automated checks are your spreadsheet’s dashboard warning lights—better a glowing red light than driving blind with no oil.',
        remember: 'If your BS is off by $40, check $40 first, then $20 (classic sign-flip!).'
      },
      {
        type: 'diagram', kicker: 'Check strip', title: '4 must-have automated alerts',
        diagramId: 'fmva-audit',
        caption: 'Figure 1 · Use a small tolerance (e.g., 0.01) for floating-point rounding so real errors trigger immediately.'
      },
      {
        type: 'example', kicker: 'Debugging trick', title: 'The classic “divide diff by 2” rule',
        problem: 'Your Balance Sheet is out of balance by exactly +$60,000 in Month 4.',
        steps: [
          { label: 'Step 1: Search $60k', detail: 'Look for a schedule row missing its link into BS or CFS.' },
          { label: 'Step 2: Search $30k ($60k ÷ 2)', detail: 'A +$30k sign flip instead of −$30k creates a $60k swing!' },
          { label: 'Step 3: Check trend', detail: 'Constant diff across months = missing opening item; growing diff = recurring link bug.' },
          { label: 'Step 4: Confirm', detail: 'Flip wrong sign on Δ Inventory → diff drops to $0.00 across all 12 months!' }
        ],
        answer: 'Diff = X → missing link · Diff = 2X → reversed +/- sign.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Your Balance Sheet diff is $100,000 too high. Which common bug creates an exact $100k swing?',
        options: [
          'Font color is black instead of green.',
          'A $50,000 cash item had the wrong +/- sign (+$50k instead of −$50k).',
          'Gridlines are hidden.',
          'Zoom level is 80%.'
        ],
        correctIndex: 1,
        explanation: 'Reversing the sign of a $50k item creates a 2 × $50k = $100k discrepancy every time!'
      },
      {
        type: 'takeaways', title: 'Never ship an unchecked model',
        bullets: [
          'Add BS = 0, CFS tie-out, and Cash < 0 alerts on Row 1.',
          'Use ABS(diff) > 0.01 tolerance—never wrap broken formulas in blind IFERROR.',
          'Diff ÷ 2 instantly spots classic sign-flip bugs.'
        ]
      }
    ]
  },

  {
    id: 'fmva-2-4',
    track: 'fmva',
    code: 'FMVA-2.4',
    unitId: 'fmva-m2',
    unitLabel: 'Module 2 · Core Engine',
    topicId: 'fmva-core',
    topicTag: 'Forecasting (~1.5h)',
    difficulty: 'Foundation',
    title: 'Forecasting Techniques (~1.5h)',
    readTimeMin: 3,
    baseLikes: 168,
    summary: 'Replace “we grow 30% a year because vibes” with anchored trend analysis, seasonality, and driver-based assumptions you can calmly defend in a Founder’s Office interview.',
    objectives: [
      'Use historical trend lines and moving averages to anchor base assumptions.',
      'Separate seasonality from underlying growth rate.',
      'Document concise assumption rationale right beside every blue input.'
    ],
    prerequisites: ['Operational Modeling'],
    keyTerms: ['Trend anchor', 'Seasonality', 'Base/Up/Down', 'Assumption note'],
    slides: [
      {
        type: 'cover',
        hook: 'Can you defend EVERY growth assumption in your model?',
        subtitle: 'Forecasting Techniques (added Feb 2026): anchor projections in reality.',
        metric: { value: '~1.5 hrs', label: 'turn arbitrary % guesses into defensible driver forecasts' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Why arbitrary growth rates fail interview scrutiny',
        paragraphs: [
          'The fastest way to lose credibility in a case study is typing `30%` growth with zero explanation. Founders immediately ask: “Where does that come from—more ads, higher pricing, better retention, or wishful thinking?”',
          'Forecasting Techniques gives quick tools—historical averages, trend smoothing, and driver decomposition—so your Base case stays grounded and Upside/Downside shifts trace to real operational bets.'
        ],
        analogy: 'Predicting next month’s running pace by averaging your last 4 runs beats randomly guessing “I’ll run 30% faster because I feel motivated.”',
        remember: 'Pair every blue assumption cell with a 1-line source or rationale note.'
      },
      {
        type: 'diagram', kicker: 'Contrast', title: 'Arbitrary % vs. Defensible Driver Projection',
        diagramId: 'fmva-forecast',
        caption: 'Figure 1 · Decomposing growth into leads × conversion × price − churn instantly shows what must go right.'
      },
      {
        type: 'example', kicker: 'Real-world scenario', title: 'Defending a Q3 revenue jump',
        problem: 'Revenue is projected to rise +25% in Q3. Explain it in 10 seconds to a CFO.',
        steps: [
          { label: 'Weak answer', detail: '“I applied a 25% growth assumption across the board.”' },
          { label: 'Anchored Base', detail: 'Trailing 3-month lead volume grew 4%/mo; conversion held steady at 3.2%.' },
          { label: 'Specific lever', detail: 'Adding 1 new sales rep ramps pipeline +12%; historical Q3 seasonality adds +8%.' },
          { label: 'Downside bound', detail: 'If ramp lags 2 months, revenue grows just +9% — immediately visible in cash runway!' }
        ],
        answer: 'Every number should tell an honest operational story.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Which forecasting input holds up best in a Founder’s Office interview?',
        options: [
          '“Flat 50% MoM growth everywhere.”',
          '“Trailing 3-month retention + explicit conversion rate + new rep ramp schedule.”',
          '“Match competitor’s press release.”',
          '“Copied from a random YouTube model.”'
        ],
        correctIndex: 1,
        explanation: 'Tying forecasts to observable historical rates and explicit operational levers lets leaders debate the real business, not spreadsheet magic.'
      },
      {
        type: 'takeaways', title: 'Anchor every projection',
        bullets: [
          'Anchor Base case in trailing actuals and seasonality.',
          'Tie Upside/Downside to specific operational drivers.',
          'Add a brief rationale column right next to every blue input.'
        ]
      }
    ]
  },

  // ---------- MODULE 3: Scenarios & Executive Story (~4.5h) ----------
  {
    id: 'fmva-3-1',
    track: 'fmva',
    code: 'FMVA-3.1',
    unitId: 'fmva-m3',
    unitLabel: 'Module 3 · Scenarios & Story',
    topicId: 'fmva-decision',
    topicTag: 'Scenarios (~1.5h)',
    difficulty: 'Core',
    title: 'Scenario & Sensitivity Analysis (~1.5h)',
    readTimeMin: 3,
    baseLikes: 229,
    summary: 'Single-point forecasts are always wrong. Wire a dynamic Best/Base/Worst switch (`CHOOSE` / `INDEX-MATCH`) plus two-way Excel Data Tables to stress-test CM1/CM2, pricing, churn, and CAC.',
    objectives: [
      'Build one master scenario switch driving the entire workbook.',
      'Construct 2-way sensitivity matrices (e.g., Price × CAC → CM2%).',
      'Spot the #1 break-even threshold that threatens cash survival.'
    ],
    prerequisites: ['Operational & 3-Statement Modeling'],
    keyTerms: ['CHOOSE / INDEX', 'Data Table', 'Best/Base/Worst', 'Break-even'],
    slides: [
      {
        type: 'cover',
        hook: 'What breaks your cash runway FIRST: churn, pricing, or CAC?',
        subtitle: 'Scenario switches & 2-way Excel sensitivity tables.',
        metric: { value: '3 cases', label: 'Best · Base · Worst wired to one live toggle cell' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Replace fragile guesses with decision ranges',
        paragraphs: [
          'Nobody can predict next year’s exact churn or CAC—so good operators stop arguing over one magic number and ask: “At what CAC or price do we still hit 12 months of runway?”',
          'A single toggle cell (1 = Best, 2 = Base, 3 = Worst) powered by `CHOOSE()` or `INDEX()` flips the entire workbook instantaneously. Two-way Data Tables map whole grids of outcomes side by side.'
        ],
        analogy: 'Scenarios are like checking weather radar for sunny, windy, and storm conditions before booking a flight—instead of praying for clear skies.',
        remember: 'Always highlight the exact downside break-even cell where CM2 or Cash turns negative.'
      },
      {
        type: 'diagram', kicker: 'Interactive switch', title: 'Scenario Toggle + Two-Way CM2% Matrix',
        diagramId: 'fmva-scenarios',
        caption: 'Figure 1 · Founders love seeing one clear matrix revealing exactly how high CAC can climb before unit economics break.'
      },
      {
        type: 'spec', kicker: 'Excel formulas', title: 'Clean dynamic scenario formulas',
        code: `// Active driver driven by cell C4 (1=Best, 2=Base, 3=Worst)
=CHOOSE($C$4, D10, E10, F10)
=INDEX(D10:F10, 1, $C$4)

// Tip: Use Data -> What-If Analysis -> Data Table
// for 2-way Price (rows) x CAC (columns) -> CM2% / Runway`,
        promptTip: 'Color-code the Base cell softly and conditionally format negative CM2/Cash cells light red so danger zones pop immediately.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Which Excel pattern cleanly switches EVERY assumption across a 10-tab model between Best, Base, and Worst?',
        options: [
          'Saving 3 separate .xlsx files on your Desktop.',
          'Manually overwriting blue cells before every meeting.',
          'One master toggle cell (1/2/3) referenced by CHOOSE/INDEX rows in Assumptions.',
          'Hardcoding values inside IF statements on every tab.'
        ],
        correctIndex: 2,
        explanation: 'One toggle cell keeps all 3 scenarios live, consistent, auditable, and side-by-side inside one workbook.'
      },
      {
        type: 'takeaways', title: 'Stress-test before reality does',
        bullets: [
          'Wire 1 live Best/Base/Worst switch using CHOOSE or INDEX.',
          'Add 2-way Data Tables on Pricing × CAC and Churn × Growth.',
          'Highlight the exact downside threshold where cash runs short.'
        ]
      }
    ]
  },

  {
    id: 'fmva-3-2',
    track: 'fmva',
    code: 'FMVA-3.2',
    unitId: 'fmva-m3',
    unitLabel: 'Module 3 · Scenarios & Story',
    topicId: 'fmva-decision',
    topicTag: 'Dashboards (~3h)',
    difficulty: 'Core',
    title: 'Excel Data Viz & 1-Page Founder Dashboard (~3h)',
    readTimeMin: 3,
    baseLikes: 237,
    summary: 'Founders rarely scroll through 12 tabs of formulas. Distill your model into ONE crisp Executive Summary page: 4 KPI cards (Runway, Burn, CM2, Check=OK), Base vs. Worst cash curve, and top sensitivity levers.',
    objectives: [
      'Design a clutter-free 1-page Executive Summary / Founder View.',
      'Pick the right chart per question (cash curve, waterfall, tornado bar).',
      'Lead with 3 concise headline takeaways tied to decisions.'
    ],
    prerequisites: ['Scenarios & Sensitivity Analysis'],
    keyTerms: ['Executive Summary', 'KPI strip', 'Tornado chart', 'Signal density'],
    slides: [
      {
        type: 'cover',
        hook: 'Turn a 12-tab model into ONE page a founder can decide from.',
        subtitle: 'Excel Data Visualization & Executive Summary dashboards.',
        metric: { value: '1 page', label: 'Runway · Burn · CM2 · Check=OK + 2 decision charts' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Executives buy clarity, not cell counts',
        paragraphs: [
          'Your deep schedules prove the numbers are airtight; your Executive Summary makes the numbers actionable. A busy founder should open tab 2 and immediately see: How long do we survive? What is our unit margin? Which lever matters most?',
          'Strip chart junk (3D bars, heavy borders, rainbow legends). Stick to 4 top KPI cards, 1 Base-vs-Worst cash line chart, 1 horizontal sensitivity bar chart, and a 3-bullet narrative callout.'
        ],
        analogy: 'A car engine has hundreds of moving parts (your schedules); the dashboard shows speed, fuel, and warning lights at a single glance.',
        remember: 'If a chart doesn’t answer a real business question, delete it.'
      },
      {
        type: 'diagram', kicker: 'Layout blueprint', title: 'Anatomy of a crisp Founder View tab',
        diagramId: 'fmva-dashboard',
        caption: 'Figure 1 · Put ALL OK ✓ right next to Runway, Burn, and CM2 so readers trust the numbers immediately.'
      },
      {
        type: 'example', kicker: 'Narrative polish', title: '3 executive talking points on the dashboard',
        problem: 'Your dashboard shows 14.2 mo runway in Base, 8.1 mo in Worst.',
        steps: [
          { label: 'Headline', detail: '“Base runway is 14.2 months; Worst-case drops to 8.1 months — raise trigger at Month 5.”' },
          { label: 'Top lever', detail: '“+10% pricing adds +3.4 months runway—2× stronger than cutting CAC 20%.”' },
          { label: 'Cash risk', detail: '“Collecting receivables 15 days faster unlocks +$95k cash with zero equity dilution.”' },
          { label: 'Audit signal', detail: '“All 4 automated reconciliation checks green across Best/Base/Worst.”' }
        ],
        answer: 'Numbers + implication + next decision = Founder’s Office superpower.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Which visual BEST compares which single assumption moves cash runway the most?',
        options: [
          'A 3D pie chart of expenses.',
          'A sorted horizontal bar / tornado sensitivity chart.',
          'A raw 500-row ledger table.',
          'A decorative word cloud.'
        ],
        correctIndex: 1,
        explanation: 'A sorted horizontal sensitivity bar (tornado) instantly ranks top levers from highest to lowest impact.'
      },
      {
        type: 'takeaways', title: 'Make tab 2 unforgettable',
        bullets: [
          '4 KPIs top: Runway · Monthly Burn · CM2% · Checks=OK.',
          '2 clean charts: Base vs Worst Cash + Sensitivity Levers.',
          'End with 3 decision-oriented takeaways—zero chart clutter.'
        ]
      }
    ]
  },

  // ---------- MODULE 4: Electives, Unit Econ & Execution ----------
  {
    id: 'fmva-4-1',
    track: 'fmva',
    code: 'FMVA-4.1',
    unitId: 'fmva-m4',
    unitLabel: 'Module 4 · Electives & Launch',
    topicId: 'fmva-electives',
    topicTag: '2026 Elective #1',
    difficulty: 'Core',
    title: 'Monthly Cash Flow Modeling (2026 Elective)',
    readTimeMin: 3,
    baseLikes: 233,
    summary: 'Moved from Core to Elective in Feb 2026—and still ESSENTIAL for startups. Annual models hide lethal mid-year cash troughs caused by inventory buys, receivables/payables lags, and payroll timing.',
    objectives: [
      'Convert annual statements into monthly cash conversion & runway tracking.',
      'Model AR (DSO), Inventory (DIO), and AP (DPO) cash timing lags.',
      'Spot intra-year cash crunches common in hardware/drone/defense/space tech.'
    ],
    prerequisites: ['3-Statement Modeling'],
    keyTerms: ['CCC', 'DSO / DIO / DPO', 'Cash trough', 'Monthly runway'],
    slides: [
      {
        type: 'cover',
        hook: 'How can a “profitable” startup still hit $0 in the bank in Month 3?',
        subtitle: 'Monthly Cash Flow Modeling (moved to Elective in Feb 2026 — DO NOT skip!).',
        metric: { value: 'DIO+DSO−DPO', label: 'working-capital timing gap decides startup survival' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Startups die of monthly cash timing, not annual loss',
        paragraphs: [
          'Capital-intensive startups (hardware, drones, defense, space tech) pay suppliers and payroll months BEFORE customers pay invoices. An annual P&L can look totally healthy while the bank account hits zero in Month 3!',
          'Even though CFI moved Monthly Cash Flow Modeling to Electives in February 2026, it belongs at the heart of your Cash Control workbook—exposing exact trough dates and fundraising deadlines.'
        ],
        analogy: 'You might earn $120k a year on paper—but if rent is due on the 1st and your paycheck arrives on the 25th, you still run out of cash in between.',
        remember: 'Always track month-by-month minimum cash balance, not just year-end totals.'
      },
      {
        type: 'diagram', kicker: 'Cash lag', title: 'The 4-month working-capital timing squeeze',
        diagramId: 'fmva-monthly-cf',
        caption: 'Figure 1 · Shortening DSO (faster collections) or stretching DPO (vendor terms) immediately frees cash with zero dilution.'
      },
      {
        type: 'example', kicker: 'Worked math', title: 'Cash Conversion Cycle on a hardware batch',
        problem: 'Hold parts/inventory 45 days (DIO), customers pay Net-60 (DSO), suppliers grant Net-30 (DPO).',
        steps: [
          { label: 'Compute CCC', detail: '45 + 60 − 30 = 75 days of cash locked up in every order cycle!' },
          { label: 'If monthly spend = $100k', detail: 'Roughly ~$250k of working capital stays permanently tied up.' },
          { label: 'Negotiate DPO 30 → 45', detail: 'CCC drops to 60 days — frees ~$50k cash instantly!' },
          { label: 'Or require 50% upfront', detail: 'Halves DSO on customer orders and flattens the Month 3 trough.' }
        ],
        answer: 'CCC = 75 days  ·  Cutting 15 days frees ~$50k non-dilutive cash!'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Which lever immediately REDUCES your cash conversion cycle without raising outside funding?',
        options: [
          'Letting customers pay 30 days later.',
          'Collecting deposits upfront or negotiating longer supplier payment terms (higher DPO).',
          'Buying double inventory just in case.',
          'Switching to annual-only reporting.'
        ],
        correctIndex: 1,
        explanation: 'Lowering DIO/DSO or raising DPO shrinks the cash gap and keeps cash inside the bank account longer.'
      },
      {
        type: 'takeaways', title: 'Track cash monthly—always',
        bullets: [
          'Don’t skip Monthly Cash Flow Modeling just because it moved to Elective in 2026.',
          'Formula: CCC = DIO + DSO − DPO.',
          'Flag the lowest monthly cash balance directly on your Executive Summary.'
        ]
      }
    ]
  },

  {
    id: 'fmva-4-2',
    track: 'fmva',
    code: 'FMVA-4.2',
    unitId: 'fmva-m4',
    unitLabel: 'Module 4 · Electives & Launch',
    topicId: 'fmva-electives',
    topicTag: '2026 Elective #2',
    difficulty: 'Core',
    title: 'Startup / e-Commerce Model & Unit Economics',
    readTimeMin: 3,
    baseLikes: 221,
    summary: 'One of the closest templates in CFI’s entire library to real Founder’s Office & BizOps work—modeling CAC, retention cohorts, CM1/CM2, LTV, and payback period from scratch.',
    objectives: [
      'Calculate CAC, CM1/CM2, LTV, LTV:CAC, and payback period cleanly.',
      'Model retention / cohort decay instead of assuming customers stay forever.',
      'Generalize this template across any B2B or B2C interview case study.'
    ],
    prerequisites: ['Operational & Monthly Cash Flow Modeling'],
    keyTerms: ['CAC', 'LTV', 'Payback period', 'Retention cohort'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you prove a startup’s growth engine actually pays back?',
        subtitle: 'Startup / e-Commerce Model: CAC, cohorts, LTV & payback.',
        metric: { value: 'LTV:CAC ≥ 3×', label: 'classic sanity benchmark with ≤ 12 mo payback' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Your universal B2B / B2C case-study template',
        paragraphs: [
          'CFI’s Startup / e-Commerce workbook mirrors the exact spreadsheets founders live inside daily: how much it costs to acquire a customer (CAC), how long they stay (cohorts/churn), what margin remains after direct & fulfillment costs (CM2), and how many months until you earn CAC back.',
          'Once you master this layout, you can adapt it in 30 minutes to practically any SaaS, D2C, marketplace, or B2B hardware case study.'
        ],
        analogy: 'Buying customers with ads is like buying a vending machine: CAC is the machine cost, CM2/month is monthly profit, Payback is months until you break even.',
        remember: 'Always compute LTV using CM2 gross profit—NEVER raw top-line revenue!'
      },
      {
        type: 'diagram', kicker: 'Unit economics stack', title: 'From CAC through CM1/CM2 to LTV',
        diagramId: 'fmva-unit-econ',
        caption: 'Figure 1 · Strong acquisition means nothing if churn kills LTV before CAC pays back.'
      },
      {
        type: 'example', kicker: 'Worked math', title: 'Spot the hidden LTV inflation mistake',
        problem: 'ARPU = $100/mo, CM2 margin = 60%, monthly churn = 5%, CAC = $360.',
        steps: [
          { label: 'Monthly contribution', detail: '$100 × 60% = $60/mo (NOT $100!).' },
          { label: 'Compute LTV', detail: '$60 ÷ 0.05 = $1,200 (Revenue LTV would wrongly inflate it to $2,000!).' },
          { label: 'LTV : CAC ratio', detail: '$1,200 ÷ $360 = 3.33× (healthy!).' },
          { label: 'CAC Payback', detail: '$360 ÷ $60 = 6.0 months — cash comes back cleanly in half a year.' }
        ],
        answer: 'LTV = $1,200  ·  LTV:CAC = 3.33×  ·  Payback = 6 months'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'Which numerator MUST be used to calculate an honest SaaS/e-commerce LTV?',
        options: [
          'Total top-line revenue ignoring costs.',
          'Contribution margin (CM1/CM2) per customer per period.',
          'Total company payroll.',
          'Marketing spend.'
        ],
        correctIndex: 1,
        explanation: 'Using top-line revenue instead of contribution margin massively overstates LTV and misleads CAC spending.'
      },
      {
        type: 'takeaways', title: 'Your reusable case-study backbone',
        bullets: [
          'Always compute LTV from CM2 ÷ Churn—never raw revenue.',
          'Track BOTH LTV:CAC (efficiency) and Payback months (cash speed).',
          'Generalize the Startup/e-Comm cohort layout for any BizOps case.'
        ]
      }
    ]
  },

  {
    id: 'fmva-4-3',
    track: 'fmva',
    code: 'FMVA-4.3',
    unitId: 'fmva-m4',
    unitLabel: 'Module 4 · Electives & Launch',
    topicId: 'fmva-electives',
    topicTag: 'Elective #3 + Skip List',
    difficulty: 'Foundation',
    title: 'Strategy vs. Comms Elective & What to Skip',
    readTimeMin: 3,
    baseLikes: 173,
    summary: 'Pick your 3rd elective cleanly—Corporate & Business Strategy for Founder’s Office memos, OR Communication & Presentation Skills (new 2026 replacement) for sharper executive storytelling—and ruthlessly skip IB/sector fluff.',
    objectives: [
      'Choose Elective #3 based on whether you need strategy framing or storytelling.',
      'Maintain discipline against skipping into low-ROI Mining/Real Estate/Bank tracks.',
      'Avoid redundant CFA-overlap courses.'
    ],
    prerequisites: ['Selective extraction strategy'],
    keyTerms: ['Corporate Strategy', 'Finance Comms', 'Opportunity cost', 'Skip list'],
    slides: [
      {
        type: 'cover',
        hook: 'Which 3rd elective should you take—and what stays permanently skipped?',
        subtitle: 'Strategy vs. Finance Comms (2026) + the full FMVA skip matrix.',
        metric: { value: 'Hard cap', label: 'say NO to sector valuation & exam-prep rabbit holes' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Protect your hours like scarce startup cash',
        paragraphs: [
          'Every hour spent on Mining Valuation or DCF Pitchbooks is an hour NOT spent polishing your flagship workbook or sending outreach to founders. Saying no cleanly is the whole secret of the selective playbook.',
          'For Elective #3: pick Corporate & Business Strategy if you want frameworks for Founder’s Office strategic memos; swap it for Communication & Presentation Skills for Finance Professionals (which replaced Presentation of Financial Information in 2026) if you want tighter executive narration.'
        ],
        analogy: 'Think of study time like startup runway—invest only in the 3 channels driving real interviews, pause every shiny distraction.',
        remember: 'Revisit skipped IB/sector courses ONLY if your target role list actually changes.'
      },
      {
        type: 'diagram', kicker: 'Decision matrix', title: 'Final 2026 Elective Selection Map',
        diagramId: 'fmva-elective-map',
        caption: 'Figure 1 · Zero wasted hours on Bank, Mining, or Real Estate valuation unless you target those industries.'
      },
      {
        type: 'table', kicker: 'Full skip audit', title: 'Why each skipped course is redundant right now',
        columns: ['Skipped Course', 'Why skip now', 'Revisit only if…'],
        rows: [
          { cells: ['Accounting / Math / Excel Crash', 'Redundant with B.Com/MSc/CFA L1', 'Never'] },
          { cells: ['DCF / Comps / Pitchbooks', 'IB/PE focus, low BizOps lift', 'Pivoting to IB/PE'] },
          { cells: ['Mining / Real Estate / Banks', 'Niche vertical models', 'Targeting that sector'] },
          { cells: ['Ethics / Exam Prep', 'Already heavy in CFA L1', 'Chasing badge only'], highlight: true }
        ]
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'If you want sharper storytelling when walking founders through your Excel dashboard, which 2026 elective fits best?',
        options: [
          'Mining Financial Model & Valuation',
          'Communication and Presentation Skills for Finance Professionals',
          'Introduction to Bank Valuation',
          'Professional Ethics'
        ],
        correctIndex: 1,
        explanation: 'It replaced Presentation of Financial Information in Feb 2026 and directly sharpens executive narrative around numbers.'
      },
      {
        type: 'takeaways', title: 'Opportunity cost matters',
        bullets: [
          'Elective #3 = Corporate Strategy (memos) OR Finance Comms (storytelling).',
          'Skip IB/PE valuation, sector niches, and redundant CFA L1 topics.',
          'Every saved hour goes straight into your live portfolio model.'
        ]
      }
    ]
  },

  {
    id: 'fmva-4-4',
    track: 'fmva',
    code: 'FMVA-4.4',
    unitId: 'fmva-m4',
    unitLabel: 'Module 4 · Electives & Launch',
    topicId: 'fmva-electives',
    topicTag: 'Execution Workflow',
    difficulty: 'Core',
    title: 'Template-First Workflow & Portfolio Launch',
    readTimeMin: 3,
    baseLikes: 249,
    summary: 'Never watch videos passively from minute 0. Open the completed Excel template first, reverse-engineer the formulas, watch video lessons ONLY on demand, port patterns immediately into your Live Unit Economics & Cash Control Model, and log 2–3 interview talking points.',
    objectives: [
      'Execute the 6-step template-first reverse-engineering loop.',
      'Build one flagship model you understand down to every single cell.',
      'Prepare crisp 2–3 bullet talking points per feature for interviews.'
    ],
    prerequisites: ['All prior FMVA Playbook cards'],
    keyTerms: ['Template-first', 'Reverse-engineer', 'On-demand video', 'Talking points'],
    slides: [
      {
        type: 'cover',
        hook: 'Open the finished Excel file BEFORE watching 1 minute of video.',
        subtitle: 'The 6-step template-first loop to ship your flagship workbook fast.',
        metric: { value: '6 steps', label: 'audit → port → document talking points → ship' }
      },
      {
        type: 'brief', kicker: 'In plain English', title: 'Active rebuilding beats passive binge-watching',
        paragraphs: [
          'Watching 26 hours of someone else clicking Excel creates an illusion of fluency—then you freeze on a live case study. Template-first flips it: download the finished workbook first, trace how inputs feed statements, and watch a video ONLY when you meet an unfamiliar formula or switch.',
          'Most importantly, port every pattern immediately into your OWN Live Unit Economics & Cash Control Model with your own assumptions—so you can defend every single lever under founder questioning.'
        ],
        analogy: 'You don’t learn guitar by watching 30 hours of concert videos. You learn by picking up a song tab (the finished template) and playing it yourself.',
        remember: 'Downloaded CFI files in a folder don’t get interviews—shipped, defensible models do.'
      },
      {
        type: 'diagram', kicker: 'Execution loop', title: '6-Step Template-First Workflow',
        diagramId: 'fmva-template-first',
        caption: 'Figure 1 · Cap sessions to 1–2 hours of active building—zero passive linear bingeing.'
      },
      {
        type: 'example', kicker: 'Interview prep', title: '3 talking points to attach to your model',
        problem: 'A founder says: “Walk me through the model you linked on your resume.”',
        steps: [
          { label: 'Problem solved', detail: '“Shows monthly cash trough, CM1/CM2 margin leaks, and runway—not just annual P&L.”' },
          { label: 'Biggest lever', detail: '“Pricing +10% extends runway 3.4 months; DSO −15 days unlocks $95k cash non-dilutively.”' },
          { label: 'Error proofing', detail: '“Built automated Row-1 checks for BS=0, CFS tie-out, and negative cash across Best/Base/Worst.”' },
          { label: 'Close strong', detail: '“Happy to plug in your actual unit assumptions live on this call.”' }
        ],
        answer: 'Knowing your model cold turns interviews into working sessions.'
      },
      {
        type: 'quiz', kicker: 'Quick check',
        question: 'What is Step 2 in the Template-First Method right after picking 1 priority module?',
        options: [
          'Watch all 8 hours of videos at 1× speed taking notes.',
          'Open the completed Excel workbook and reverse-engineer its architecture before watching videos.',
          'Study for the final multiple-choice exam.',
          'Save the file in a folder and move to the next module.'
        ],
        correctIndex: 1,
        explanation: 'Inspecting the finished workbook first lets you watch videos strictly on-demand for formulas or switches you actually need.'
      },
      {
        type: 'takeaways', title: 'Ship one unforgettable workbook',
        bullets: [
          'Finished .xlsx first → audit → on-demand video → port to your model.',
          'Cap sessions at 1–2 focused hours—never grind Module 1→14 linearly.',
          'Link your Live Unit Economics & Cash Control Model right on your resume!'
        ]
      }
    ]
  }
];
