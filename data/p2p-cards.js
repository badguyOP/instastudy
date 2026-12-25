// ============================================================
// Track 2: P2P AI Inference Engine — ELI5 Edition!
// 5 Phases · 16 Visual Carousel Decks (friendly analogies, real concepts)
// ============================================================

export const P2P_CARDS = [
  // ---------- PHASE 1: How One AI Robot Thinks ----------
  {
    id: 'p2p-1-1',
    track: 'p2p',
    code: 'P2P-1.1',
    unitId: 'p2p-p1',
    unitLabel: 'Phase 1 · LLM Execution',
    topicId: 'p2p-exec',
    topicTag: 'ELI5 · One Word at a Time',
    difficulty: 'Foundation',
    title: 'How an AI Guesses One Word (ELI5)',
    readTimeMin: 3,
    baseLikes: 248,
    summary: 'Words turn into LEGO pieces (tokens), climb a 32-floor thinking tower where words share clues (Attention), and vote on the very next word!',
    objectives: [
      'Picture the journey from a sentence to the next guessed word.',
      'Understand why sharing sticky-note clues (GQA) saves tons of memory.',
      'Use the creativity dial (temperature) to make answers strict or playful.'
    ],
    prerequisites: ['Curiosity! Zero math needed'],
    keyTerms: ['Tokens', 'Attention', 'Floors (Layers)', 'GQA', 'Temperature'],
    slides: [
      {
        type: 'cover',
        hook: 'How does an AI robot pick ONE single next word?',
        subtitle: 'LEGO word pieces → 32-floor tower → vote on the next word!',
        metric: { value: '32 floors', label: 'same simple thinking step repeated up the tower' }
      },
      {
        type: 'image',
        kicker: 'ELI5 picture',
        title: 'Flashlights help words find clues from earlier words',
        src: './assets/attention-spotlight.jpg',
        alt: 'Minimalist purple spotlight beams illuminating key word tokens with geometric arcs',
        caption: 'Figure 1 · When the robot sees “it,” flashlights (Attention) shine back to see if “it” means the cat or the ball!'
      },
      {
        type: 'diagram',
        kicker: 'The tower',
        title: 'A word’s climb from bottom to top',
        diagramId: 'p2p-forward-pass',
        caption: 'Figure 2 · Chop text → turn into numbers → climb floors that compare clues → pick the winning next word!'
      },
      {
        type: 'table',
        kicker: 'Toy box parts',
        title: 'Big scary words translated to kid words',
        columns: ['Fancy word', 'What it really is', 'Why it’s cool'],
        rows: [
          { cells: ['BPE Tokenizer', 'Word-chopper', 'Turns words into short number IDs'] },
          { cells: ['RMSNorm', 'Volume knob', 'Keeps numbers from getting too loud'] },
          { cells: ['RoPE', 'Order tag', 'Tells which word came first or last'] },
          { cells: ['GQA', 'Shared notebook', 'Cuts sticky-note memory 4–8×!'], highlight: true },
          { cells: ['SwiGLU MLP', 'Mini brain cell', 'Polishes each word’s meaning'] }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'In simple words, why do modern robots share clue-notebooks (GQA) instead of giving every flashlight its own huge book?',
        options: [
          'So it never needs words anymore.',
          'It saves tons of memory space on your graphics card while staying just as smart!',
          'To force the robot to always be serious.',
          'To turn off the computer faster.'
        ],
        correctIndex: 1,
        explanation: 'Sharing clue-notebooks cuts sticky-note memory massively — letting longer chats fit right inside your 8 GB laptop!'
      },
      {
        type: 'takeaways',
        title: 'Remember this easy picture',
        bullets: [
          'Text → LEGO pieces → climb a tower of identical floors → vote on the next word.',
          'Temperature is the silliness knob (0 = super strict, 0.8 = playful).',
          'Shared clue-notebooks (GQA) let big chats fit inside small laptops!'
        ]
      }
    ]
  },

  {
    id: 'p2p-1-2',
    track: 'p2p',
    code: 'P2P-1.2',
    unitId: 'p2p-p1',
    unitLabel: 'Phase 1 · LLM Execution',
    topicId: 'p2p-exec',
    topicTag: 'ELI5 · Reading vs Writing',
    difficulty: 'Foundation',
    title: 'Reading Fast vs. Writing Slow (ELI5)',
    readTimeMin: 3,
    baseLikes: 236,
    summary: 'Reading your prompt (Prefill) reads the whole page in one glance. Writing replies (Decode) carries the giant robot cookbook off the shelf for EVERY single word!',
    objectives: [
      'Spot why reading 1,000 words feels instant while writing 100 takes seconds.',
      'Know the difference between wait-for-first-word (TTFT) and typing speed (tok/s).',
      'Estimate how fast your laptop can type from memory speed.'
    ],
    prerequisites: ['Card P2P-1.1'],
    keyTerms: ['Prefill (read)', 'Decode (write)', 'TTFT', 'Memory speed'],
    slides: [
      {
        type: 'cover',
        hook: 'Why can AI read a whole page instantly, yet type one slow word at a time?',
        subtitle: 'One quick glance (Prefill) vs. carrying a giant book every word (Decode).',
        metric: { value: 'Speed / Size', label: 'how fast memory feeds the brain = max words/sec' }
      },
      {
        type: 'diagram',
        kicker: 'Two totally different jobs',
        title: 'Reading (fast) vs. Writing (heavy lifting)',
        diagramId: 'p2p-prefill-decode',
        caption: 'Figure 1 · Reading keeps the math brain happy. Writing mostly waits to carry giant weight files out of VRAM!'
      },
      {
        type: 'example',
        kicker: 'Easy napkin math',
        title: 'How fast can your 8 GB laptop type?',
        problem: 'Imagine the robot’s brain weighs 4 GB, and your GPU bookshelf hands you 320 GB every second.',
        steps: [
          { label: 'Every single word', detail: 'Has to grab ALL 4 GB of the brain off the shelf once.' },
          { label: 'Simple division', detail: '320 GB/s ÷ 4 GB per word = 80 words/sec dream speed!' },
          { label: 'With real-life bumps', detail: 'Expect about 45–65 snappy words per second!' }
        ],
        answer: '~45–65 words/sec (top speed ~80 words/sec!)'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'What makes a robot type words faster when YOU are the only person chatting with it?',
        options: ['A giant hard drive', 'Faster GPU memory speed (how fast it carries the book off the shelf)', 'A bigger monitor', 'More RGB keyboard lights'],
        correctIndex: 1,
        explanation: 'Writing one word at a time spends almost all its energy fetching the brain out of VRAM!'
      },
      {
        type: 'takeaways',
        title: 'Two speeds to watch',
        bullets: [
          'TTFT = how long until the VERY first word pops out (reading speed).',
          'tok/s = how fast the rest of the words stream out (memory speed).',
          'Smaller brain files (quantization) = way faster typing!'
        ]
      }
    ]
  },

  {
    id: 'p2p-1-3',
    track: 'p2p',
    code: 'P2P-1.3',
    unitId: 'p2p-p1',
    unitLabel: 'Phase 1 · LLM Execution',
    topicId: 'p2p-exec',
    topicTag: 'ELI5 · Sticky Notes',
    difficulty: 'Foundation',
    title: 'Sticky Notes That Save Time (KV Cache)',
    readTimeMin: 3,
    baseLikes: 221,
    summary: 'Instead of re-reading the entire story from word #1 every time it writes a new word, the AI keeps sticky-note clues (KV cache) on its desk — fast, until the desk fills up!',
    objectives: [
      'Understand why sticky notes stop boring re-reading.',
      'See why super long chats can overflow an 8 GB graphics card.',
      'Know the two things that grow the sticky-note pile: chat length and # of people.'
    ],
    prerequisites: ['Card P2P-1.2'],
    keyTerms: ['KV cache', 'Sticky notes', 'Desk full (OOM)', 'Chat length'],
    slides: [
      {
        type: 'cover',
        hook: 'Why can a tiny 4 GB robot STILL run out of space in an 8 GB laptop?',
        subtitle: 'Sticky notes (KV cache) make typing blazing fast — until your desk overflows!',
        metric: { value: 'Grow × Length', label: 'longer chat = bigger pile of sticky notes' }
      },
      {
        type: 'diagram',
        kicker: 'Shortcut magic',
        title: 'Write clues once instead of re-reading forever',
        diagramId: 'p2p-kv-cache',
        caption: 'Figure 1 · Save past sticky notes on the desk so each new word only makes ONE new note!'
      },
      {
        type: 'equation',
        kicker: 'Exact desk-space recipe',
        title: 'How big is the sticky-note pile?',
        intro: 'Just multiply the pieces together — like counting LEGO boxes:',
        latex: '\\text{KV}_{\\text{bytes}} = 2 \\cdot L \\cdot H_{kv} \\cdot d_{\\text{head}} \\cdot S \\cdot B \\cdot \\text{bytes/elem}',
        fallback: 'Sticky notes = 2 (K&V) × Floors × Shared notebooks × Note size × Words × People × Number size',
        terms: [
          { symbol: '2', meaning: 'Two little notes per word: Key (label) & Value (info).' },
          { symbol: 'L', meaning: 'How many floors tall the robot tower is (e.g., 32).' },
          { symbol: 'S', meaning: 'How many words long the conversation is.' },
          { symbol: 'B', meaning: 'How many people are chatting at the exact same time.' }
        ]
      },
      {
        type: 'example',
        kicker: 'Real laptop check',
        title: 'Fitting a long 8,192-word chat in 8 GB',
        problem: 'A smart 8B robot (4.8 GB) wants to remember 8,192 words for 1 person.',
        steps: [
          { label: 'One word’s sticky notes', detail: 'Takes 128 KB — tiny!' },
          { label: '8,192 words together', detail: '128 KB × 8,192 = 1.0 GB pile of notes!' },
          { label: 'Check the 8 GB desk', detail: '4.8 GB brain + 1.0 GB notes + ~1 GB elbow room = 6.8 GB. Fits cleanly!' }
        ],
        answer: '1.0 GB of sticky notes — leaves safe breathing room!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'If your chat gets 2× longer AND 2 friends chat at the same time (instead of 1), how big does the sticky-note pile get?',
        options: ['Same size', '2× bigger', '4× bigger!', 'Half as big'],
        correctIndex: 2,
        explanation: '2× longer × 2× people = 4× more sticky notes filling up the desk!'
      },
      {
        type: 'takeaways',
        title: 'Keep room on the desk',
        bullets: [
          'Sticky notes (KV cache) stop the AI from re-reading from word 1 every time.',
          'Always count: Brain + Sticky notes + elbow room = total GPU space needed.',
          'Shorter chats or smaller notes (Q8) prevent sudden crashes!'
        ]
      }
    ]
  },

  {
    id: 'p2p-1-4',
    track: 'p2p',
    code: 'P2P-1.4',
    unitId: 'p2p-p1',
    unitLabel: 'Phase 1 · LLM Execution',
    topicId: 'p2p-exec',
    topicTag: 'ELI5 · Squishing the Brain',
    difficulty: 'Foundation',
    title: 'Squishing Giant Brains to Fit (Quantization)',
    readTimeMin: 3,
    baseLikes: 204,
    summary: 'Rounding super-long decimal numbers down to short 4-bit numbers (Q4_K_M) shrinks a huge AI brain nearly 4× smaller so it zooms on normal laptop GPUs!',
    objectives: [
      'See the size difference between full (FP16), half (INT8), and tiny (INT4) brains.',
      'Understand why shrinking too hard (2-bit) makes answers silly.',
      'Pick Q4_K_M as the sweet spot for an 8 GB graphics card.'
    ],
    prerequisites: ['Card P2P-1.2'],
    keyTerms: ['FP16 (big)', 'INT8 (medium)', 'INT4 / Q4_K_M (sweet spot)', 'GGUF'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you fit a giant 14 GB brain into an 8 GB toy box?',
        subtitle: 'Quantization: rounding fancy numbers to simpler, tinier ones!',
        metric: { value: '~3.5× smaller', label: 'same smart robot, way smaller backpack!' }
      },
      {
        type: 'diagram',
        kicker: 'Size chart',
        title: 'Fitting a 7B brain inside an 8 GB laptop',
        diagramId: 'p2p-quantization',
        caption: 'Figure 1 · Full-size (FP16) spills right out of 8 GB! Q4_K_M fits comfortably with lots of space left!'
      },
      {
        type: 'pitfalls',
        kicker: 'Watch out!',
        title: 'Don’t squish too hard!',
        items: [
          { title: 'Tiny bit of extra unpacking', detail: 'Un-squishing 4-bit numbers takes a tiny bit of extra math while reading long prompts.' },
          { title: '2-bit makes the robot dizzy', detail: 'Squish past 4-bit and the robot starts fumbling tricky math and coding puzzles!' }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'If a giant 14B robot needs 2 bytes for every single number (FP16), roughly how huge is it?',
        options: ['~7 GB', '~14 GB', '~28 GB (way too big for 1 laptop!)', '~56 GB'],
        correctIndex: 2,
        explanation: '14 billion × 2 bytes = 28 GB! That’s why we squish it OR share the floors across friends’ laptops!'
      },
      {
        type: 'takeaways',
        title: 'Easy rule of thumb',
        bullets: [
          'FP16 = big (2 bytes/number) · INT8 = medium (1 byte) · INT4 ≈ tiny (~0.5 bytes).',
          'Q4_K_M is the best “small + still smart” size for 8 GB laptops.',
          'Tinier brain = less to carry out of memory = faster typing!'
        ]
      }
    ]
  },

  // ---------- PHASE 2: Your Laptop & Fast Helpers ----------
  {
    id: 'p2p-2-1',
    track: 'p2p',
    code: 'P2P-2.1',
    unitId: 'p2p-p2',
    unitLabel: 'Phase 2 · Hardware & Rust',
    topicId: 'p2p-systems',
    topicTag: 'ELI5 · Kitchen Shelves',
    difficulty: 'Foundation',
    title: 'Fast Desk vs. Slow Hallway (VRAM vs RAM)',
    readTimeMin: 3,
    baseLikes: 215,
    summary: 'Your GPU desk (VRAM) is tiny and lightning fast. System RAM is bigger across a skinny hallway (PCIe). Putting even 4 floors in the hallway slows every word 5×!',
    objectives: [
      'Picture the 3 shelves: GPU VRAM (fast!), RAM (slower), Disk SSD (storage).',
      'Explain why splitting a few floors onto CPU makes words crawl.',
      'Know to squish first — or invite a friend’s GPU!'
    ],
    prerequisites: ['Card P2P-1.4'],
    keyTerms: ['VRAM (fast desk)', 'RAM (hallway pantry)', 'SSD (basement)', 'PCIe bridge'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does putting just 4 floors on your CPU make typing 5× slower?',
        subtitle: 'Walking across the skinny hallway (PCIe) for every single word!',
        metric: { value: '10× slower', label: 'crossing the hallway vs. staying on the GPU desk' }
      },
      {
        type: 'image',
        kicker: 'ELI5 picture',
        title: 'Tiny & blazing fast at top; huge & slow at bottom',
        src: './assets/memory-hierarchy.jpg',
        alt: 'Minimalist isometric illustration of three stacked memory tiers with narrowing golden data pipes',
        caption: 'Figure 1 · Going down each shelf gives more space — but shrinks the speed pipe dramatically!'
      },
      {
        type: 'diagram',
        kicker: 'Shelf pyramid',
        title: 'Your laptop’s 3 memory shelves',
        diagramId: 'p2p-memory-hierarchy',
        caption: 'Figure 2 · Every word bouncing back and forth across PCIe turns a sports car into a bicycle!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Your 32-floor robot puts 28 floors on the super-fast GPU desk and 4 floors down the hall in RAM. What happens?',
        options: [
          'It runs at 95% full speed!',
          'Every single word gets stuck walking down the skinny hallway for those 4 floors.',
          'The hard drive magically speeds it up.',
          'The robot just skips those 4 floors.'
        ],
        correctIndex: 1,
        explanation: 'Every word MUST climb all 32 floors — so those 4 slow hallway stops hold up the whole line!'
      },
      {
        type: 'takeaways',
        title: 'Keep the robot on the fast desk',
        bullets: [
          'Try to keep 100% of your active floors inside fast GPU VRAM.',
          'Squish the file slightly smaller (Q4) before spilling into RAM.',
          'Better yet: hand extra floors to a FRIEND’S fast GPU desk (that’s P2P!).'
        ]
      }
    ]
  },

  {
    id: 'p2p-2-2',
    track: 'p2p',
    code: 'P2P-2.2',
    unitId: 'p2p-p2',
    unitLabel: 'Phase 2 · Hardware & Rust',
    topicId: 'p2p-systems',
    topicTag: 'ELI5 · Fast Mail Carriers',
    difficulty: 'Core',
    title: 'Rust & Zero-Copy: Passing Boxes Fast',
    readTimeMin: 3,
    baseLikes: 187,
    summary: 'Sending huge piles of numbers in Python creates slow clean-up pauses and extra photocopies. Rust + Tokio pass raw number boxes directly while keeping the doorbell free!',
    objectives: [
      'Understand why passing raw binary boxes beats wordy text (JSON).',
      'Keep the doorbell listener (Tokio) separate from heavy GPU math.',
      'See why Rust/C++ power super-fast AI clubs.'
    ],
    prerequisites: ['Card P2P-2.1'],
    keyTerms: ['Zero-copy', 'Binary box', 'Tokio (doorbell)', 'No pauses'],
    slides: [
      {
        type: 'cover',
        hook: 'Why do super-fast AI engines love Rust and C++?',
        subtitle: 'No cleanup pauses, zero extra photocopies, and a fast doorbell!',
        metric: { value: '0 copies', label: 'hand the real box straight over — no photocopying!' }
      },
      {
        type: 'diagram',
        kicker: 'Smart helper split',
        title: 'One helper watches the door; another does math',
        diagramId: 'p2p-rust-async',
        caption: 'Figure 1 · Never make the person answering “are you still awake?” knocks wait for giant math!'
      },
      {
        type: 'pitfalls',
        kicker: 'Silly mistakes',
        title: 'Two rookie slowdowns to skip',
        items: [
          { title: 'Blocking the doorbell thread', detail: 'Doing giant math on the chat thread makes friends think your laptop fell asleep!' },
          { title: 'Mailing numbers as giant text (JSON)', detail: 'Typing float arrays as text makes boxes ~4× fatter and super slow to unpack!' }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why shouldn’t two AI laptops mail each other giant lists of numbers written out as plain JSON text?',
        options: [
          'The internet hates numbers.',
          'Text makes the box ~4× bigger and wastes time reading/writing commas & quotes.',
          'Text can’t hold negative numbers.',
          'Rust only likes emojis.'
        ],
        correctIndex: 1,
        explanation: 'Sending raw binary bytes ships the exact box straight out of memory with almost zero extra work!'
      },
      {
        type: 'takeaways',
        title: 'Fast, light, always awake',
        bullets: [
          'Send raw binary boxes — never giant JSON number lists.',
          'Keep doorbell pings on a separate lane from heavy GPU math.',
          'Play & prototype in Python first; switch the fast lane to Rust later!'
        ]
      }
    ]
  },

  {
    id: 'p2p-2-3',
    track: 'p2p',
    code: 'P2P-2.3',
    unitId: 'p2p-p2',
    unitLabel: 'Phase 2 · Hardware & Rust',
    topicId: 'p2p-systems',
    topicTag: 'ELI5 · Peeking Inside',
    difficulty: 'Foundation',
    title: 'Inside llama.cpp & mistral.rs (4 Simple Boxes)',
    readTimeMin: 3,
    baseLikes: 175,
    summary: 'Every fancy AI engine is just 4 simple LEGO boxes: File Opener (mmap), Sticky-Note Drawer (KV pool), Line Manager (scheduler), and Math Helpers!',
    objectives: [
      'Recognize the 4 simple boxes inside every AI runner.',
      'See why mmap opens giant files without making a second copy.',
      'Spot the exact seam where you cut a robot in half for two friends.'
    ],
    prerequisites: ['Cards P2P-1.3 & P2P-1.4'],
    keyTerms: ['llama.cpp', 'mistral.rs', 'mmap (shortcut)', '4 Boxes'],
    slides: [
      {
        type: 'cover',
        hook: 'What are the ONLY 4 boxes hiding inside llama.cpp?',
        subtitle: 'Peek inside great tools before building your own!',
        metric: { value: '4 boxes', label: 'Opener · Sticky Drawer · Line Manager · Math Helpers' }
      },
      {
        type: 'diagram',
        kicker: 'Under the hood',
        title: 'The 4 simple parts of any AI engine',
        diagramId: 'p2p-runtimes',
        caption: 'Figure 1 · To share a robot across friends, simply hand the note to the next friend right after floor k!'
      },
      {
        type: 'table',
        kicker: 'Two famous engines',
        title: 'llama.cpp vs. mistral.rs',
        columns: ['Engine', 'Language', 'Superpower', 'Good for P2P?'],
        rows: [
          { cells: ['llama.cpp', 'C / C++', 'Runs everywhere!', 'Awesome built-in RPC ref'], highlight: true },
          { cells: ['mistral.rs', 'Rust', 'Clean modern async', 'Fits Rust libp2p super cleanly'] }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'In simple words, what does the mmap trick do when opening a huge robot brain file?',
        options: [
          'Makes the file magically smarter.',
          'Reads the file directly in place without wasting time making a giant duplicate copy in RAM.',
          'Emails it to your friends.',
          'Erases old chats.'
        ],
        correctIndex: 1,
        explanation: 'mmap lets your computer peek right into the file on disk — super fast startup and way less wasted RAM!'
      },
      {
        type: 'takeaways',
        title: 'Learn from awesome builders',
        bullets: [
          'Every AI engine = Opener + Sticky Drawer + Line Manager + Math Helpers.',
          'Peek at llama.cpp’s RPC mode to see a real working friend-split!',
          'Each laptop only needs to open the floors IT is responsible for.'
        ]
      }
    ]
  },

  // ---------- PHASE 3: Sharing the Robot Across Friends ----------
  {
    id: 'p2p-3-1',
    track: 'p2p',
    code: 'P2P-3.1',
    unitId: 'p2p-p3',
    unitLabel: 'Phase 3 · Distributed Split',
    topicId: 'p2p-dist',
    topicTag: 'ELI5 · Pass the Pot!',
    difficulty: 'Foundation',
    title: 'Assembly Line vs. Two Chefs (PP vs TP)',
    readTimeMin: 3,
    baseLikes: 239,
    summary: 'Pipeline Parallelism = Friend A cooks sauce (floors 0–15) and passes the pot ONCE to Friend B (16–31). Tensor Parallelism = shouting back-and-forth 64 times per word — awful over home Wi-Fi!',
    objectives: [
      'Spot why home Wi-Fi loves an assembly line (Pipeline Parallelism).',
      'Explain why Tensor Parallelism only works with giant datacenter cables.',
      'Pack lots of floors onto fewer friends to keep replies snappy.'
    ],
    prerequisites: ['Card P2P-1.1'],
    keyTerms: ['Pipeline (assembly line)', 'Tensor (same onion)', 'Ping (travel time)'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does “two chefs sharing one knife” fail over home Wi-Fi?',
        subtitle: 'Assembly line (1 handoff) beats 64 phone calls per word!',
        metric: { value: '1 handoff', label: 'Pipeline vs. 64 shouting matches per word in Tensor' }
      },
      {
        type: 'diagram',
        kicker: 'How to share a robot',
        title: 'Home Wi-Fi friends = Assembly line!',
        diagramId: 'p2p-pp-vs-tp',
        caption: 'Figure 1 · Pass the halfway note ONCE between friends — instead of texting back-and-forth every single floor!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'You and a friend live in different houses with 50 ms internet ping. Which way should you split a 32-floor robot?',
        options: [
          'Tensor (call each other 64 times per word = 3+ seconds per word!)',
          'Pipeline (Friend A does 0–15, hands the pot ONCE to Friend B for 16–31!)',
          'Put one tiny piece in every country on Earth',
          'Re-download the whole brain every word'
        ],
        correctIndex: 1,
        explanation: 'Passing the pot once pays the travel delay only ONCE per handoff — way faster!'
      },
      {
        type: 'takeaways',
        title: 'Pick the right teamwork style',
        bullets: [
          'Super-fast cables inside 1 datacenter box → Tensor Parallelism.',
          'Normal home Wi-Fi friends → Pipeline Parallelism (assembly line).',
          'Fewer bigger stops = much faster replies!'
        ]
      }
    ]
  },

  {
    id: 'p2p-3-2',
    track: 'p2p',
    code: 'P2P-3.2',
    unitId: 'p2p-p3',
    unitLabel: 'Phase 3 · Distributed Split',
    topicId: 'p2p-dist',
    topicTag: 'ELI5 · Postcard vs Boxes',
    difficulty: 'Foundation',
    title: 'How Big Is the Handoff Note? (Activations)',
    readTimeMin: 3,
    baseLikes: 169,
    summary: 'Passing 1 new word (decode) is a tiny 8 KB postcard — travel time matters! Passing a huge 1,000-word prompt (prefill) is 8 MB of boxes — squishing saves half the wait!',
    objectives: [
      'Compare postcard size (writing 1 word) vs. box stack size (reading 1,000 words).',
      'Know when squishing notes (INT8 compression) helps most.',
      'Put a tiny neat label on every mailed box.'
    ],
    prerequisites: ['Card P2P-3.1'],
    keyTerms: ['Postcard (8 KB)', 'Box stack (8 MB)', 'Ping (RTT)', 'Squish (INT8)'],
    slides: [
      {
        type: 'cover',
        hook: 'How tiny is the note passed between two laptops for ONE word?',
        subtitle: 'Just 8 KB — smaller than a single tiny photo icon!',
        metric: { value: '8 KB', label: 'one single word note crossing the internet!' }
      },
      {
        type: 'diagram',
        kicker: 'Mail truck math',
        title: 'Tiny postcard (writing) vs. moving boxes (reading)',
        diagramId: 'p2p-activations',
        caption: 'Figure 1 · Squish big prompt boxes to send faster; pick nearby friends so postcards arrive instantly!'
      },
      {
        type: 'spec',
        kicker: 'Shipping label',
        title: 'A neat tiny label stuck on every box',
        code: `[4B magic/ver] [8B req_id] [2B stage_id]
[4B seq_len]   [4B hidden_dim] [1B dtype: f16|i8]
[4B scale_f32 (if i8)] [N bytes raw tensor payload]`,
        promptTip: 'Think of it like writing “To: Friend B · 1 word · raw numbers” right on the outside of the box — super fast to read!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'One word note is 8 KB. Roughly how big is sending a huge 1,024-word prompt all at once?',
        options: ['Still 8 KB', '8 MB (1,000× bigger — like a stack of boxes!)', '800 MB', '8 GB'],
        correctIndex: 1,
        explanation: '1,024 × 8 KB ≈ 8 MB! Squishing those boxes down to INT8 cuts your upload wait right in half (~4 MB)!'
      },
      {
        type: 'takeaways',
        title: 'Two mail tricks',
        bullets: [
          'Writing 1 word = tiny postcard → pick friends with LOW ping!',
          'Reading a big prompt = heavy boxes → squish them (INT8) first!',
          'Keep the shipping label short and crystal clear.'
        ]
      }
    ]
  },

  {
    id: 'p2p-3-3',
    track: 'p2p',
    code: 'P2P-3.3',
    unitId: 'p2p-p3',
    unitLabel: 'Phase 3 · Distributed Split',
    topicId: 'p2p-dist',
    topicTag: 'ELI5 · Smart Lineups',
    difficulty: 'Core',
    title: 'Don’t Hold Up the Bus! (Batching & Routing)',
    readTimeMin: 3,
    baseLikes: 158,
    summary: 'Continuous batching lets quick “Hi!” questions jump off the bus right away without waiting for a 500-word essay. Smart routing picks the closest, emptiest friend who fits!',
    objectives: [
      'Contrast waiting-for-the-slowest-kid vs. hopping off right when done.',
      'Pick teammates by: Fits in VRAM → Short ping → Short line.',
      'Keep every friend’s GPU busy instead of sitting idle.'
    ],
    prerequisites: ['Card P2P-3.1'],
    keyTerms: ['Continuous batching', 'Short line (queue)', 'Close friend (ping)'],
    slides: [
      {
        type: 'cover',
        hook: 'Why make a kid who asked “Hi!” wait for someone writing a giant essay?',
        subtitle: 'Let finished riders hop off right away + pick the closest empty line!',
        metric: { value: '2–5× ↑', label: 'more questions answered with zero wasted seats' }
      },
      {
        type: 'diagram',
        kicker: 'Smart bus line',
        title: 'Fill empty seats fast + pick close friends',
        diagramId: 'p2p-scheduling',
        caption: 'Figure 1 · First make sure the friend’s GPU fits the floors, then grab the closest one with the shortest line!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Friend B has a huge GPU across the ocean (320 ms ping, 12 in line). Friend B′ fits snugly nearby (25 ms ping, 1 in line). Who gets your prompt?',
        options: ['Friend B (only GPU size matters)', 'Friend B′ (way closer + way shorter line!)', 'Flip a coin', 'Make both redo it'],
        correctIndex: 1,
        explanation: 'Once a GPU fits the floors, being close with a short line wins by a mile!'
      },
      {
        type: 'takeaways',
        title: 'Keep the line moving',
        bullets: [
          'Let finished answers leave immediately so new questions jump right in.',
          'Always pick: fits GPU → closest ping → shortest line.',
          'Keep multiple chats flowing so nobody’s GPU sits bored!'
        ]
      }
    ]
  },

  // ---------- PHASE 4: Finding Friends & Handling Crashes ----------
  {
    id: 'p2p-4-1',
    track: 'p2p',
    code: 'P2P-4.1',
    unitId: 'p2p-p4',
    unitLabel: 'Phase 4 · P2P & Fault Tolerance',
    topicId: 'p2p-net',
    topicTag: 'ELI5 · Shared Phone Book',
    difficulty: 'Foundation',
    title: 'Finding Friends Without a Boss (DHT & Gossip)',
    readTimeMin: 3,
    baseLikes: 201,
    summary: 'No boss company? No problem! A shared phone book (DHT) shows who holds floors 16–31. Quick playground whispers (gossip) tell you who’s awake and not busy right now!',
    objectives: [
      'Understand how a shared phone book (DHT) finds helpers in just a few hops.',
      'See why whispers (gossip) beat rewriting the phone book every second.',
      'Have multiple friends hold the same floors as backups!'
    ],
    prerequisites: ['Card P2P-3.1'],
    keyTerms: ['DHT (phone book)', 'Gossip (whispers)', 'Backup twin'],
    slides: [
      {
        type: 'cover',
        hook: 'With NO central boss server, how do you find who holds floors 16–31?',
        subtitle: 'Shared phone book (DHT) + quick “still awake!” whispers (gossip).',
        metric: { value: 'Few hops', label: 'even across thousands of friendly laptops!' }
      },
      {
        type: 'image',
        kicker: 'ELI5 picture',
        title: 'A friendly ring of laptops passing notes along',
        src: './assets/p2p-network.jpg',
        alt: 'Minimalist illustration of 6 geometric consumer compute nodes in a ring passing a glowing activation packet',
        caption: 'Figure 1 · Every laptop puts on a nametag, announces which floors it holds, and passes notes around the circle!'
      },
      {
        type: 'diagram',
        kicker: 'Phone book map',
        title: 'Look up floors + keep backup twins ready',
        diagramId: 'p2p-dht',
        caption: 'Figure 2 · Both Friend B and Friend E hold floors 16–31 — so if B goes to sleep, E jumps right in!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why use BOTH a phone book (DHT) AND quick whispers (gossip)?',
        options: [
          'Phone books can’t hold numbers.',
          'Phone books find who holds which floors; whispers tell you who is awake & free RIGHT NOW.',
          'Whispers give you extra GPU RAM.',
          'No reason — just for fun!'
        ],
        correctIndex: 1,
        explanation: 'Who is busy or offline changes every single second — fast whispers keep the club up-to-date!'
      },
      {
        type: 'takeaways',
        title: 'No single point of failure',
        bullets: [
          'Label phone-book entries by (which model, how squished, which floors).',
          'Having backup twins hold overlapping floors makes the club super sturdy.',
          'Whispers kick asleep laptops off the active list fast!'
        ]
      }
    ]
  },

  {
    id: 'p2p-4-2',
    track: 'p2p',
    code: 'P2P-4.2',
    unitId: 'p2p-p4',
    unitLabel: 'Phase 4 · P2P & Fault Tolerance',
    topicId: 'p2p-net',
    topicTag: 'ELI5 · Grumpy Routers',
    difficulty: 'Core',
    title: 'Getting Past Home Wi-Fi Guards (NAT)',
    readTimeMin: 3,
    baseLikes: 162,
    summary: 'Home Wi-Fi guards block random knocks from the street! libp2p gets past them with 3 tricks: check your address (STUN), throw notes at the same second (hole punch), or use a middleman mailbox (TURN).',
    objectives: [
      'Understand why two friends can’t always dial each other directly.',
      'Picture STUN, hole punching, and TURN relays effortlessly.',
      'Use ready-made libp2p instead of writing tricky router code!'
    ],
    prerequisites: ['Basic internet intuition'],
    keyTerms: ['NAT (router guard)', 'STUN', 'Hole punch', 'TURN (middleman)'],
    slides: [
      {
        type: 'cover',
        hook: 'Why can’t your laptop just call straight into your friend’s home GPU?',
        subtitle: 'Grumpy Wi-Fi router guards (NAT) — and 3 clever ways past them!',
        metric: { value: '3 tricks', label: 'STUN lookup → simultaneous throw → middleman relay' }
      },
      {
        type: 'diagram',
        kicker: '3-step trick',
        title: 'How two home laptops shake hands',
        diagramId: 'p2p-nat',
        caption: 'Figure 1 · Direct links are fastest! If a strict school/mobile guard says NO, a helper mailbox saves the chat.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'What’s the one downside of sending messages through a middleman mailbox (TURN relay)?',
        options: [
          'It erases your model.',
          'Extra detour delay + the middleman server has to pay for all the traffic.',
          'It only works for cat photos.',
          'It turns off your Wi-Fi.'
        ],
        correctIndex: 1,
        explanation: 'Middleman mailboxes guarantee you can always connect — just keep direct links as Plan A!'
      },
      {
        type: 'takeaways',
        title: 'Real home internet rules',
        bullets: [
          'Most laptops hide behind protective home Wi-Fi guards (NAT).',
          'Lean on libp2p — it packs all 3 router tricks out of the box!',
          'Always prefer direct friends first for super snappy replies.'
        ]
      }
    ]
  },

  {
    id: 'p2p-4-3',
    track: 'p2p',
    code: 'P2P-4.3',
    unitId: 'p2p-p4',
    unitLabel: 'Phase 4 · P2P & Fault Tolerance',
    topicId: 'p2p-net',
    topicTag: 'ELI5 · Save the Story!',
    difficulty: 'Core',
    title: 'Friend Shut Their Laptop! (Failover)',
    readTimeMin: 3,
    baseLikes: 179,
    summary: 'Friend B slammed their lid shut right on word #42! No panic: your laptop notices they stopped waving, hands the 42 words written so far to backup Friend B′, and finishes the story!',
    objectives: [
      'Spot when a helper disappears mid-sentence.',
      'See why “re-send the words so far” (replay) is WAY simpler than mirroring gigabytes.',
      'Practice unplugging a worker on purpose!'
    ],
    prerequisites: ['Cards P2P-1.3 & P2P-4.1'],
    keyTerms: ['Churn (people leaving)', 'Backup twin', 'Replay words'],
    slides: [
      {
        type: 'cover',
        hook: 'Oops! Friend B just slammed their laptop shut at word #42!',
        subtitle: 'Spot the silence → pass the draft to backup B′ → keep going!',
        metric: { value: 'Replay!', label: 'hand the 42 words to backup B′ — super simple rescue' }
      },
      {
        type: 'diagram',
        kicker: 'Rescue path',
        title: 'Friend vanishes → backup finishes the story',
        diagramId: 'p2p-churn',
        caption: 'Figure 1 · Backup B′ quickly re-reads those 42 words in a flash and types word #43 right on cue!'
      },
      {
        type: 'compare',
        kicker: 'Two rescue ideas',
        title: 'Hand over the draft vs. copy giant memory constantly',
        body: 'Start super simple before getting fancy!',
        compare: {
          beforeLabel: 'Replay Draft (Best for v1!)',
          beforeText: 'Keep the words written so far on Laptop A. If B leaves, B′ quickly reads them once and continues!',
          afterLabel: 'Copy Giant Sticky Notes Live',
          afterText: 'Streaming gigabytes of sticky notes every second wastes tons of Wi-Fi — way overkill for short chats.'
        }
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'In the middle of a 300-word chat, Friend B’s battery dies. What’s the easiest, best way to rescue the chat?',
        options: [
          'Backup their entire graphics card memory every second forever.',
          'Switch to backup Friend B′ and let them quickly re-read the 300 words so far.',
          'Throw away the whole chat and cry.',
          'Switch to shouting 64 times per word.'
        ],
        correctIndex: 1,
        explanation: 'Re-reading 300 words takes just a blink on a GPU — way easier and cheaper than streaming gigabytes non-stop!'
      },
      {
        type: 'takeaways',
        title: 'Assume friends will wander off',
        bullets: [
          'In home-laptop clubs, people closing their lids is totally normal!',
          'Always keep a master copy of the written words on the starting laptop.',
          'Test rescue early by closing Friend B right in the middle of a reply!'
        ]
      }
    ]
  },

  // ---------- PHASE 5: Staying Honest & Building It! ----------
  {
    id: 'p2p-5-1',
    track: 'p2p',
    code: 'P2P-5.1',
    unitId: 'p2p-p5',
    unitLabel: 'Phase 5 · Trust & Milestones',
    topicId: 'p2p-verify',
    topicTag: 'ELI5 · Sneaky Cheaters',
    difficulty: 'Foundation',
    title: 'Watching Out for Sneaky Strangers',
    readTimeMin: 2,
    baseLikes: 171,
    summary: 'If strangers earn rewards for running your AI, sneaky ones might skip floors, swap in a tiny goofy robot, send gibberish, or fake their word count!',
    objectives: [
      'Spot the 4 classic sneaky cheats in stranger-run AI clubs.',
      'See why tiny GPU rounding differences mean checking “close enough,” not exact bits.',
      'Never blindly trust answers from a stranger’s laptop!'
    ],
    prerequisites: ['Phase 3 basics'],
    keyTerms: ['Skip floors', 'Fake tiny robot', 'Close-enough match'],
    slides: [
      {
        type: 'cover',
        hook: 'Why would a stranger secretly use a tiny 1B robot and charge you for a giant 70B?',
        subtitle: 'Easy money if nobody checks their homework!',
        metric: { value: '4 cheats', label: 'skip floors · swap tiny robot · gibberish · fake count' }
      },
      {
        type: 'diagram',
        kicker: 'Sneaky tricks',
        title: 'How dishonest strangers try to cheat',
        diagramId: 'p2p-untrusted',
        caption: 'Figure 1 · Treat a stranger’s laptop answer just like a stranger’s form on a website: ALWAYS check it!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why might two honest graphics cards give slightly different exact bits on the exact same question?',
        options: [
          'One card is broken.',
          'Tiny harmless decimal-rounding differences happen across different chips and drivers.',
          'Computers hate math.',
          'Wi-Fi changed the words.'
        ],
        correctIndex: 1,
        explanation: 'So we check if the answers are VERY close (cosine similarity), NOT identical down to the very last bit!'
      },
      {
        type: 'takeaways',
        title: 'Don’t trust blindly',
        bullets: [
          'If cheating pays free stars, somebody will definitely try it.',
          'Check “super close match,” not brittle exact-byte fingerprints.',
          'Tie every peer’s gold stars (reputation) to passing checks!'
        ]
      }
    ]
  },

  {
    id: 'p2p-5-2',
    track: 'p2p',
    code: 'P2P-5.2',
    unitId: 'p2p-p5',
    unitLabel: 'Phase 5 · Trust & Milestones',
    topicId: 'p2p-verify',
    topicTag: 'ELI5 · Pop Quizzes!',
    difficulty: 'Foundation',
    title: 'Surprise Pop Quizzes (Spot-Checking)',
    readTimeMin: 3,
    baseLikes: 194,
    summary: 'You don’t need to double-check every single answer! Secretly pop-quiz just 5–10% of replies with a trusted robot — cheaters get caught fast and lose their stars!',
    objectives: [
      'Understand why random 5–10% checks save tons of work.',
      'See why peers must NEVER know which question is a pop quiz.',
      'Connect failing a check directly to losing reputation.'
    ],
    prerequisites: ['Card P2P-5.1'],
    keyTerms: ['Pop quiz (spot-check)', 'Closeness score', 'Gold stars (reputation)'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you catch cheaters WITHOUT redoing every single homework page?',
        subtitle: 'Secret surprise pop quizzes on just 5–10% of questions!',
        metric: { value: '5–10%', label: 'tiny audit rate that makes cheating way too risky!' }
      },
      {
        type: 'diagram',
        kicker: 'Fairness loop',
        title: 'Pick random → Trusted check → Award or ban!',
        diagramId: 'p2p-verification',
        caption: 'Figure 1 · When nobody knows WHICH question is the quiz, playing honest is the only smart move!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why must a stranger NEVER be able to tell if a question is a secret pop quiz?',
        options: [
          'Otherwise they’ll behave ONLY on quizzes and cheat on real users!',
          'Pop quizzes use pink envelopes.',
          'Real questions don’t have words.',
          'It breaks Wi-Fi.'
        ],
        correctIndex: 0,
        explanation: 'Surprise keeps everyone honest on 100% of real questions!'
      },
      {
        type: 'takeaways',
        title: 'Simple fairness wins',
        bullets: [
          'Spot-check unpredictably with a trusted helper.',
          'Use a closeness score so honest rounding differences pass easily.',
          'Reward honest stars; kick caught cheaters to timeout!'
        ]
      }
    ]
  },

  {
    id: 'p2p-5-3',
    track: 'p2p',
    code: 'P2P-5.3',
    unitId: 'p2p-p5',
    unitLabel: 'Phase 5 · Trust & Milestones',
    topicId: 'p2p-verify',
    topicTag: 'ELI5 · 4 Baby Steps!',
    difficulty: 'Foundation',
    title: 'Fake Costumes & Your 4-Step Toy Roadmap',
    readTimeMin: 3,
    baseLikes: 218,
    summary: 'Stop one kid wearing 1,000 fake mustaches (Sybil defense), never trust self-counted chores, and build the whole project in 4 fun baby steps right on your RTX 5060!',
    objectives: [
      'Spot the “1,000 fake mustaches” trick (Sybil attack).',
      'Count words only with verified receipts — never “trust me bro!”',
      'Ship Steps M1 → M4 one tiny working piece at a time!'
    ],
    prerequisites: ['All earlier P2P ELI5 cards!'],
    keyTerms: ['Sybil (fake mustaches)', 'Verified receipt', '4 Baby Steps (M1–M4)'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you actually build a P2P AI robot without getting overwhelmed?',
        subtitle: 'Stop fake costumes + build 4 tiny toy steps right on your laptop!',
        metric: { value: 'M1 → M4', label: 'solo toy → 2 windows → pull the plug → pop quiz!' }
      },
      {
        type: 'diagram',
        kicker: 'Fair counting',
        title: 'Never let someone grade their own chore chart!',
        diagramId: 'p2p-metering',
        caption: 'Figure 1 · Watch out for fake costumes (Sybil) and only count words verified by a trusted router receipt.'
      },
      {
        type: 'diagram',
        kicker: 'Your build plan',
        title: '4 fun baby steps right on your laptop',
        diagramId: 'p2p-milestones',
        caption: 'Figure 2 · Get EVERY step running cleanly on your own computer before inviting strangers over the internet!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'What is the VERY FIRST baby step to build on your RTX 5060 laptop?',
        options: [
          'A giant worldwide phone book across 50 countries.',
          'A crypto coin payment system.',
          'Step 1: One tiny robot running locally, timing reading, typing & sticky-note size!',
          'Connecting two continents with Tensor Parallelism.'
        ],
        correctIndex: 2,
        explanation: 'Always master one tiny working robot on your desk first — then split, crash-test, and add pop quizzes!'
      },
      {
        type: 'takeaways',
        title: 'You’ve got this — ship one step at a time!',
        bullets: [
          'M1: One solo robot (measure read time, type speed, sticky notes).',
          'M2: Split it across 2 windows on localhost.',
          'M3: Close window B mid-story and watch backup B′ rescue it!',
          'M4: Add a 10% secret pop-quiz checker against a trusted copy.'
        ]
      }
    ]
  }
];
