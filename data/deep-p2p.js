// ============================================================
// ELI5 Briefs + Real-World Kid-Simple Examples
// Track 2: P2P AI Inference Engine (Explain Like I'm 5!)
// ============================================================

export const DEEP_P2P = {
  'p2p-1-1': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'How a robot guesses the very next word',
      paragraphs: [
        'An AI robot doesn’t read words like we do. First it chops your sentence into little LEGO pieces called “tokens” and turns each piece into a number.',
        'Then it passes those numbers up a tower of 32 identical floors! On each floor, the words whisper clues to each other (“who is ‘he’ talking about?”) and think for a second. At the very top floor, the robot votes on the best next word — and picks one!'
      ],
      analogy: 'Imagine a 32-story school where kids pass a story up the stairs. Every floor makes the guess a little smarter until the top classroom shouts the next word!',
      remember: 'Chop into pieces → pass up a tower of floors → vote on the next word. Do that over and over!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Pick a word', title: 'How the “creativity knob” changes the story',
      problem: 'You type: “The cat sat on the ___”. The robot’s top guesses are: mat (85%), chair (8%), roof (4%), moon (0.1%).',
      steps: [
        { label: 'Strict mode (temperature = 0)', detail: 'Always picks the #1 favorite word: “mat”. Boring, super reliable!' },
        { label: 'Silly mode (temperature = 0.8)', detail: 'Lets runner-up words like “chair” or “roof” sneak in sometimes.' },
        { label: 'Shortlist (top-k / top-p)', detail: 'Throws away super weird words like “moon” so the story stays sensible.' },
        { label: 'Why it matters', detail: 'Use strict mode for math/code; use silly mode for bedtime stories!' }
      ],
      answer: 'Temperature = how adventurous the robot feels when rolling the word dice.'
    }
  },
  'p2p-1-2': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Why reading is super fast, but typing is slow',
      paragraphs: [
        'The robot does two totally different jobs! First is Prefill (reading): you hand it your whole homework page at once, so its big fast brain reads EVERYTHING together in a flash.',
        'Second is Decode (writing): the robot can only write ONE word at a time — and to pick each new word, it has to carry its ENTIRE giant cookbook off the shelf and put it back. Carrying that heavy book over and over is what makes typing slow!'
      ],
      analogy: 'Reading a page takes one quick glance. Writing one letter while carrying a 100-pound dictionary across the room every single time is exhausting!',
      remember: 'Reading (prefill) = brain power. Writing (decode) = how fast you can carry weights out of memory.'
    }
  },
  'p2p-1-3': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Sticky notes that keep the robot super fast',
      paragraphs: [
        'When the robot is writing word #500, it still needs to remember words #1 through #499. Without help, it would re-read the WHOLE story from scratch for every single new word — painfully slow!',
        'So it uses a KV cache — a neat pile of sticky notes right on its desk! It writes down each word’s clue once. Super fast… until the chat gets so long that sticky notes cover the whole desk and fall on the floor (crash!).'
      ],
      analogy: 'Like writing little sticky-note summaries for chapters 1–9 so you don’t re-read the whole book before writing chapter 10.',
      remember: 'Sticky notes (KV cache) buy huge speed — just make sure your GPU desk is big enough to hold them!'
    }
  },
  'p2p-1-4': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Packing a giant toy into a smaller backpack',
      paragraphs: [
        'Normally, each tiny number in the robot’s brain is written with super fancy precision (16 bits). That makes a smart robot way too giant to fit inside a normal laptop’s 8 GB graphics card!',
        'Quantization (like Q4_K_M) rounds those fancy numbers down to shorter, simpler numbers (4 bits) — shrinking the brain almost 4× smaller while it still talks almost just as smart!'
      ],
      analogy: 'Instead of writing “3.14159265 cookies,” you just say “about 3 cookies.” Takes way less paper, and you still know how many cookies you have!',
      remember: '4-bit (Q4_K_M) shrinks a huge brain to fit your laptop — don’t squish to 2-bit or the robot gets goofy!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Backpack check', title: 'Which toy fits in your 8 GB GPU backpack?',
      problem: 'Your RTX 5060 backpack holds 8 GB total. Remember to leave space for sticky notes!',
      steps: [
        { label: 'Full fancy brain (FP16 · 14–16 GB)', detail: 'WAY too big — won’t even zip shut!' },
        { label: 'Medium-squished (Q8 · ~8 GB)', detail: 'Fits tightly with ZERO room left for sticky notes → spills out!' },
        { label: '4-bit sweet spot (Q4_K_M · ~4.5 GB)', detail: 'Fits easily with lots of room left for long chats → zooms!' },
        { label: 'Mini brain (1.5–3B · ~2 GB)', detail: 'So tiny you can test TWO robot helpers side-by-side on one laptop!' }
      ],
      answer: 'Q4_K_M is the cozy Goldilocks size for an 8 GB laptop GPU.'
    }
  },
  'p2p-2-1': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Why keeping ingredients in the garage ruins dinner',
      paragraphs: [
        'Your laptop has 3 shelves: VRAM (super close tiny counter right on the graphics chip), RAM (bigger fridge across the room), and NVMe SSD (huge basement closet for storage).',
        'If even a tiny piece of the robot doesn’t fit on the close counter, the laptop has to run across the hallway (PCIe wire) to grab it for every single word. Running back and forth slows the whole robot down 5×!'
      ],
      analogy: 'VRAM is spices next to the stove. RAM is the pantry down the hall. Walking down the hall for every single pinch of salt makes cooking take forever!',
      remember: 'Keep the WHOLE brain slice on the fast counter (VRAM) — never make words jog down the hallway!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Slow hallway trip', title: 'Why just 4 misplaced floors slows you 5×',
      problem: 'A 32-floor robot fits 28 floors on your fast GPU desk, leaving 4 floors out in RAM.',
      steps: [
        { label: 'Floors 0–27 (on GPU desk)', detail: 'Super fast! Finishes in about 12 milliseconds.' },
        { label: 'Floors 28–31 (down the hallway)', detail: 'Has to walk across the skinny PCIe hall for ~50 milliseconds!' },
        { label: 'Result per word', detail: '62 ms per word (~16 words/sec) instead of ~70 words/sec!' },
        { label: 'Easy fix', detail: 'Squish the brain slightly (Q4) OR let a friend’s GPU hold those extra 4 floors!' }
      ],
      answer: 'One slow hallway stop slows down EVERY single word.'
    }
  },
  'p2p-2-2': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Why fast mail carriers speak Rust, not slow stories',
      paragraphs: [
        'Python is awesome for sketching ideas quickly, like drawing with crayons. But when friends’ laptops are tossing giant bags of numbers back and forth super fast, Python sometimes stops to tidy up its desk (pauses!) and makes extra photocopies.',
        'Rust + Tokio let your laptop hand bags of raw numbers straight from the mailbox to the GPU with zero extra photocopies — and keep a separate helper answering “are you still awake?” pings so nobody thinks you went to sleep!'
      ],
      analogy: 'Don’t mail a big box of LEGOs by writing out a long English essay describing every brick (JSON)! Just hand over the box itself (raw binary bytes).',
      remember: 'Raw boxes (binary), zero photocopies (zero-copy), and never block the doorbell (async I/O)!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · The missed doorbell', title: 'Why a busy laptop gets kicked out of the club',
      problem: 'Your friend’s app keeps saying “you disconnected!” whenever it gets a big question.',
      steps: [
        { label: 'What went wrong', detail: 'One worker tried to solve giant math AND listen to the doorbell at the same time.' },
        { label: 'While busy', detail: 'Friends knocked (“hello?”) and nobody answered for 2 seconds.' },
        { label: 'What friends assumed', detail: '“Oh no, they left!” → kicked your laptop off the team!' },
        { label: 'Simple fix', detail: 'One worker just listens to the doorbell; a separate GPU worker does the math.' }
      ],
      answer: 'Keep the doorbell listener free while the math worker crunches!'
    }
  },
  'p2p-2-3': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Peek inside a real robot kitchen before building yours',
      paragraphs: [
        'Smart builders don’t reinvent the whole car on day one — they peek under the hood of great open-source engines like llama.cpp (C++) or mistral.rs (Rust).',
        'Every single AI engine only has 4 simple boxes: (1) a Loader that opens the brain file, (2) a Sticky-Note Drawer (KV pool), (3) a Line Manager (scheduler), and (4) the Math Helpers (kernels).'
      ],
      analogy: 'It’s like checking how a LEGO race car snaps together before designing your own custom spoiler!',
      remember: 'Just 4 boxes! To split a robot between two friends, cut between two floors and mail the note over!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Two-friend split', title: 'Cutting a 32-floor robot right in half',
      problem: 'Laptop A handles floors 0–15. Laptop B handles floors 16–31.',
      steps: [
        { label: 'Laptop A’s job', detail: 'Reads your words, runs floors 0–15, skips loading 16–31 (saves half its memory!).' },
        { label: 'Handoff moment', detail: 'Packs the halfway note into a neat binary envelope and sends it to Laptop B.' },
        { label: 'Laptop B’s job', detail: 'Runs floors 16–31 and picks the final next word.' },
        { label: 'Send back tiny answer', detail: 'Sends just ONE tiny word ID number back to you!' }
      ],
      answer: 'Each laptop only needs half the toy box — so bigger robots fit!'
    }
  },
  'p2p-3-1': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Pass the soup pot once — don’t share one knife!',
      paragraphs: [
        'There are two ways two friends can cook a meal together. Tensor Parallelism means BOTH chefs chop the exact same onion at the exact same time, checking in with each other 64 times for every single word. Great if you stand shoulder-to-shoulder (super-fast datacenter cable) — terrible over home Wi-Fi!',
        'Pipeline Parallelism is an assembly line: Friend A cooks the sauce (floors 0–15) and hands the pot ONCE to Friend B to bake it (floors 16–31). Way fewer phone calls over the internet!'
      ],
      analogy: 'Two cooks standing in one kitchen can pass spoons fast. Two friends across town should pass the finished pot once — not text each other after every single chop!',
      remember: 'Same fancy datacenter rack → Tensor. Friends over home Wi-Fi → Pipeline (assembly line)!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Texting delay', title: 'Why 64 texts per word ruins everything',
      problem: 'You and a friend have a 50 ms internet ping (a blink!).',
      steps: [
        { label: 'Tensor way (64 check-ins)', detail: '64 check-ins × 50 ms = 3.2 full seconds for ONE single word! Painful!' },
        { label: 'Pipeline way (1 handoff)', detail: 'Pass the note once A → B = just ~50 ms overhead per word!' },
        { label: 'Golden rule', detail: 'Fewer friends holding bigger chunks beats 16 tiny stops around the world.' },
        { label: 'Result', detail: '2–3 strong laptops beat 20 tiny hops every time.' }
      ],
      answer: 'Over normal internet, assembly-line splitting (Pipeline) wins by a landslide!'
    }
  },
  'p2p-3-2': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'One tiny postcard vs. a big stack of moving boxes',
      paragraphs: [
        'When your laptop hands its halfway note to your friend, how big is it? For writing 1 word (decode), it’s only 8 KB — smaller than a single tiny emoji picture! So internet travel time (ping) matters way more than download speed.',
        'For reading a big prompt (prefill, like 1,000 words at once), the note jumps to 8 MB — like a stack of moving boxes! Squishing those boxes down (INT8 compression) makes home upload way faster.'
      ],
      analogy: 'Decode = mailing one postcard (how fast the truck drives matters). Prefill = shipping moving boxes (squishing boxes smaller helps a ton!).',
      remember: 'One word = tiny postcard (watch ping!). Big prompt = heavy boxes (compress them!).'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Slow home upload', title: 'Helping slow home Wi-Fi send big prompts',
      problem: 'Your home upload sends ~2.5 MB per second. You send a 1,000-word prompt (8 MB).',
      steps: [
        { label: 'Unsquished boxes (FP16 · 8 MB)', detail: 'Takes 3.2 seconds just to push out of your Wi-Fi router!' },
        { label: 'Squished boxes (INT8 · 4 MB)', detail: 'Cuts upload wait in HALF → just 1.6 seconds!' },
        { label: 'Then while writing words', detail: 'Each word is a tiny 8 KB postcard — flies out in under 2 milliseconds!' },
        { label: 'Label every box', detail: 'Stick a tiny neat shipping label on front (how many words, size, format).' }
      ],
      answer: 'Squish big prompts; pick nearby friends for fast word-by-word replies.'
    }
  },
  'p2p-3-3': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Let quick riders hop off the bus right away!',
      paragraphs: [
        'Old-style static batching makes everyone stay locked on the bus until the slowest kid with a 500-word essay finishes! Someone who just asked “Hi!” has to sit there waiting.',
        'Continuous batching lets finished riders hop off immediately and invites new riders right on! And a smart router picks the closest, least-busy friend whose backpack actually fits the layers.'
      ],
      analogy: 'Don’t hold a whole restaurant table empty because one friend is still chewing dessert — seat the next hungry guest right away!',
      remember: 'First check: does it fit in VRAM? Then pick: closest friend + shortest line!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Picking your teammate', title: 'Who should get your chat question?',
      problem: 'Two friends both hold floors 16–31. Which one do you send your message to?',
      steps: [
        { label: 'Friend B (across the ocean)', detail: 'Giant empty GPU, 290 ms ping, and 10 people waiting in line.' },
        { label: 'Friend B′ (same city)', detail: 'Fits the layers snugly, 28 ms ping, and ZERO people in line!' },
        { label: 'Smart pick', detail: 'Friend B′ wins instantly — saves tons of waiting on every single word!' },
        { label: 'Backup plan', detail: 'Keep Friend B on speed-dial in case Friend B′ unplugs!' }
      ],
      answer: 'Close + short line + “fits!” always beats a giant crowded GPU far away.'
    }
  },
  'p2p-4-1': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'A giant neighborhood phone book with NO boss',
      paragraphs: [
        'If there’s no big central boss company keeping a list of computers, how do you find which stranger holds floors 16–31? Everyone shares a magical puzzle phone book called a DHT (Kademlia) where finding anyone takes only a few quick hops!',
        'The phone book keeps slow facts (“I have floors 16–31”). Meanwhile, friends pass quick playground whispers (gossip) saying “hey, I’m still awake and my line is empty!”'
      ],
      analogy: 'DHT = the library shelf map showing which desk has Volume 2. Gossip = whispering “desk B went to lunch, sit at desk E instead!”',
      remember: 'Phone book (DHT) finds who has which layers. Whispers (gossip) tell you who’s awake right now!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · New friend joins', title: 'How a new laptop says “I can help!”',
      problem: 'Your friend plugs in their 8 GB laptop with floors 16–31 loaded.',
      steps: [
        { label: 'Get a nametag', detail: 'Makes a unique Peer ID and checks free space in its GPU backpack.' },
        { label: 'Write in the phone book', detail: 'Pins a card: “Llama-8B floors 16–31? Call me!”' },
        { label: 'Wave every few seconds', detail: 'Sends tiny “still here, 0 kids in line!” whispers (gossip).' },
        { label: 'Instant teamwork', detail: 'Your laptop looks up floors 16–31 and sees both Friend B and backup Friend E!' }
      ],
      answer: 'Having 2+ friends hold the same floors keeps the story going if one leaves.'
    }
  },
  'p2p-4-2': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Passing notes past grumpy home Wi-Fi guards',
      paragraphs: [
        'Home Wi-Fi routers act like protective guards — they stop strangers from knocking on your laptop straight from the street! That’s called NAT.',
        'So apps like libp2p use 3 clever tricks: (1) STUN: ask a helper “what’s my outside street address?” (2) Hole-punching: both friends toss a paper plane at the exact same second so both guards let them through directly! (3) TURN Relay: if a guard is extra grumpy, pass notes through a trusted middleman mailbox.'
      ],
      analogy: 'Like throwing a note out your window at the exact same second your friend throws one back — the hallway monitor thinks you already know each other!',
      remember: 'Direct paper-plane link is fastest. Middleman mailbox (TURN) saves the day when routers are super strict.'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Crossing routers', title: 'Direct shortcut vs. middleman detour',
      problem: 'Two friends in the same city want to link laptops.',
      steps: [
        { label: 'Step 1: STUN', detail: 'Both laptops look in the mirror to learn their public address.' },
        { label: 'Step 2: Hole punch', detail: 'Works ~75–85% of the time on home Wi-Fi → fast direct chat (22 ms)!' },
        { label: 'Step 3: Relay fallback', detail: 'Strict school/mobile Wi-Fi? Route through a helper mailbox (~65 ms).' },
        { label: 'Pro tip', detail: 'Use ready-made libp2p tools — don’t build tricky router magic by hand!' }
      ],
      answer: 'Direct when possible, safe middleman mailbox as backup.'
    }
  },
  'p2p-4-3': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Oops! Your friend slammed their laptop shut mid-story!',
      paragraphs: [
        'Unlike giant cloud buildings that never turn off, real people close their laptops, lose Wi-Fi, or go eat dinner right in the middle of word #42! That’s called churn — and it’s totally normal.',
        'How do we save the story? Easy! The first laptop keeps a copy of every word written so far. When Friend B stops waving, it instantly hands the draft to backup Friend B′ and says “read these 42 words fast and keep going!”'
      ],
      analogy: 'If your co-author’s pencil snaps mid-sentence, just hand the notebook to a second friend and say “pick up right after word 42!”',
      remember: 'Always keep a copy of the words so far — replaying to a backup friend beats copying gigabytes of sticky notes!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Practice crash!', title: 'Try unplugging Friend B on purpose!',
      problem: 'Before going online, pretend a friend left right on your own laptop.',
      steps: [
        { label: 'Set up 3 helpers', detail: 'A (floors 0–15) → B (floors 16–31), plus backup B′ waiting quietly.' },
        { label: 'Start a long story', detail: 'Watch words stream smoothly from A → B.' },
        { label: 'Pull the plug on B!', detail: 'Stop B right at word 42! A notices B stopped waving.' },
        { label: 'Magic save', detail: 'A hands words 1–42 to B′, and the story keeps typing word 43…200!' }
      ],
      answer: 'Test crashes on purpose — that’s how you know your rescue button really works!'
    }
  },
  'p2p-5-1': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Watch out for sneaky homework-skippers!',
      paragraphs: [
        'If strangers get stars or money for running your AI floors, a sneaky stranger might try to cheat: skip half the floors, secretly swap your smart giant robot for a tiny goofy robot, write gibberish, or lie about how many words they wrote!',
        'Also, two different graphics cards round tiny decimal numbers slightly differently — so we check if the answers are super close, not identical down to the last speck of dust.'
      ],
      analogy: 'Just like a teacher checks if a stranger actually read the book instead of handing back a doodle!',
      remember: 'Never blindly trust a stranger’s laptop — check that their answers are really close to the truth!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · The tiny-robot trick', title: 'Catching someone faking a big robot',
      problem: 'A sneaky peer promises to run a huge smart 70B robot to earn big rewards.',
      steps: [
        { label: 'The sneaky trick', detail: 'Secretly uses a tiny cheap 1B robot instead (way less work!).' },
        { label: 'Looks okay at first glance', detail: 'Sentences still look like English — hard to spot just by squinting.' },
        { label: 'Secret truth test', detail: 'A trusted robot re-runs one random prompt and compares the exact score chart.' },
        { label: 'Caught red-handed!', detail: 'Tiny robot scores don’t match big robot scores (0.41 vs. 0.99 needed) → banned!' }
      ],
      answer: 'Compare score closeness (similarity) — not vibes or exact-byte hashes!'
    }
  },
  'p2p-5-2': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Surprise pop quizzes keep everybody honest!',
      paragraphs: [
        'Re-checking 100% of answers yourself ruins the point of sharing the work with friends! Instead, give surprise pop quizzes on just 5–10% of requests using a trusted robot.',
        'Because sneaky peers NEVER know WHICH question is a surprise quiz — and failing just once wipes out their stars — playing fair becomes the smartest move!'
      ],
      analogy: 'A teacher doesn’t grade every single practice problem every day — random pop quizzes make sure everyone actually does the homework!',
      remember: 'Random 5–10% pop quizzes + fairness score (reputation) = honest teamwork without extra work!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Pop-quiz odds', title: 'Why cheaters almost always get caught',
      problem: 'Suppose 1 in 10 requests is a secret pop quiz. A cheater tries to slack off 20 times.',
      steps: [
        { label: 'Lucky escape on 1 try', detail: '9 out of 10 chance (90%) of not getting picked.' },
        { label: 'Lucky 20 times in a row?', detail: '0.90 × 0.90… twenty times = only 12%! That’s an 88% chance of getting caught!' },
        { label: 'Score match check', detail: 'Trusted helper checks if the top word guesses match ~99% closely.' },
        { label: 'Consequence', detail: 'Get caught cheating → lose your stars & get kicked to timeout!' }
      ],
      answer: 'Even a tiny 5–10% surprise quiz rate stops repeat cheating fast!'
    }
  },
  'p2p-5-3': {
    brief: {
      type: 'brief', kicker: 'ELI5 · Explain Like I’m 5', title: 'Stop fake costumes & build in 4 tiny baby steps!',
      paragraphs: [
        'Watch out for Sybil attacks — that’s one mischievous kid putting on 1,000 funny fake mustaches to pretend they’re 1,000 different friends! Only count work that a trusted helper actually sees (never let someone write “I did 1,000,000 words!” on their own napkin).',
        'Best news of all: don’t try to build the whole internet spaceship on Day 1! Build 4 tiny toy steps right on your own laptop first.'
      ],
      analogy: 'Learn to ride a bike with training wheels in your driveway before joining a mountain race!',
      remember: '4 baby steps: (1) One robot → (2) Split into 2 → (3) Fake a crash → (4) Add pop quizzes!'
    },
    example: {
      type: 'example', kicker: 'ELI5 · Your 4 toy steps', title: 'Build order right on your RTX 5060 laptop',
      problem: 'Go from zero to a real working P2P AI robot without getting overwhelmed.',
      steps: [
        { label: 'Step 1 · Solo robot', detail: 'Run a tiny Q4 robot alone. Time reading, writing, and sticky-note size.' },
        { label: 'Step 2 · Split in half', detail: 'Run 2 helper windows on your laptop talking over localhost!' },
        { label: 'Step 3 · Pull the plug', detail: 'Add a backup helper, close window B mid-story, watch backup finish!' },
        { label: 'Step 4 · Pop quiz', detail: 'Quietly re-check 1 out of 10 replies against a trusted solo copy.' }
      ],
      answer: 'Every tiny step gives you a fun, working demo you can actually show off!'
    }
  }
};
