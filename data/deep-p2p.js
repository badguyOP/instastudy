// ============================================================
// Plain-English Briefs + Real-World Examples
// Track 2: P2P AI Inference Engine From Scratch (16 cards)
// ============================================================

export const DEEP_P2P = {
  'p2p-1-1': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'One token’s journey inside a modern LLM',
      paragraphs: [
        'An LLM doesn’t read words directly—it chops text into integer IDs (BPE tokens), maps each ID to a vector (embedding), and passes that vector through N identical decoder layers (e.g., 32 layers in an 8B model).',
        'Each layer runs RMSNorm → RoPE + GQA Attention (mixing info across past tokens) → SwiGLU MLP (transforming features), with residual shortcuts adding the input back so signals stay clean. At the end, logits assign a score to every possible next token, and sampling picks one.'
      ],
      analogy: 'Imagine an assembly line with 32 identical specialist floors. Each floor lets tokens compare notes (Attention), think individually (MLP), and pass the refined note upstairs until the top floor votes on the next word.',
      remember: 'Same block × N layers. GQA keeps KV cache small; RoPE encodes position; temp/top-p pick the final token.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'How sampling settings change output',
      problem: 'Top next-token logits after “The capital of France is”: Paris (0.85), Lyon (0.06), France (0.03), ...',
      steps: [
        { label: 'Temperature = 0 (greedy)', detail: 'Always picks highest-score token (“Paris”) — deterministic, great for JSON & code.' },
        { label: 'Temperature = 0.8', detail: 'Flattens probabilities slightly so creative phrasing appears naturally.' },
        { label: 'top-k = 40', detail: 'Drops all tokens outside the 40 most likely before rolling the dice.' },
        { label: 'top-p = 0.9 (nucleus)', detail: 'Keeps only the smallest set of top tokens summing to 90% probability—cuts weird garbage tails.' }
      ],
      answer: 'Use low temp (0–0.2) for extraction/JSON; higher temp + top-p for prose.'
    }
  },
  'p2p-1-2': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Why reading prompts & writing replies feel totally different',
      paragraphs: [
        'Inference happens in two very different regimes. During Prefill, the GPU already has your whole prompt, so it multiplies huge matrices in parallel—keeping math cores busy (compute-bound). That determines Time to First Token (TTFT).',
        'During Decode, each new token depends on the previous one, so you run one tiny vector through the ENTIRE model—reading gigabytes of weights out of VRAM every single token! That hits the VRAM memory-bandwidth wall (bandwidth-bound) and caps tokens/sec.'
      ],
      analogy: 'Prefill is reading a full book page in one glance. Decode is typing one letter at a time—where you spend 95% of your effort carrying the whole dictionary off the shelf for every letter.',
      remember: 'Prefill = compute-bound (TTFT). Decode = VRAM-bandwidth-bound (tokens/sec).'
    }
  },
  'p2p-1-3': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Trading VRAM space for massive decode speed',
      paragraphs: [
        'During decode, token #500 needs to attend to tokens #1 through #499. Without caching, the GPU would recalculate Key and Value vectors for all 499 earlier tokens from scratch on every single step—turning long chats unbearably slow.',
        'The KV cache keeps past Keys and Values sitting in GPU VRAM so each new step computes K/V only for the ONE newest token. The catch: KV cache grows linearly with context length × batch size, which is often what OOMs an 8 GB GPU.'
      ],
      analogy: 'Instead of re-reading chapters 1–9 every time you write a sentence in chapter 10, you keep neat sticky-note summaries (K and V) open on your desk—fast, until your desk runs out of space!',
      remember: 'Always budget Weights + KV Cache + ~1 GB scratch when sizing models for 8 GB VRAM.'
    }
  },
  'p2p-1-4': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Packing weights tighter to fit consumer GPUs',
      paragraphs: [
        'Neural nets are normally trained in 16-bit floats (FP16/BF16 = 2 bytes per parameter). A 7B model needs ~14 GB just for weights—way over an RTX 5060’s 8 GB VRAM! Quantization rounds weights into 8-bit or 4-bit integers with tiny scale factors.',
        'Formats like GGUF Q4_K_M shrink a 7B model down to ~4.1 GB with surprisingly small quality loss—and speed up decode because the GPU reads ~3.5× fewer bytes from VRAM per token.'
      ],
      analogy: 'Quantization is like switching a giant RAW photo to a high-quality JPEG: practically identical to the human eye, at a quarter of the storage and download time.',
      remember: 'Q4_K_M hits the consumer sweet spot; extreme 2-bit quants hurt math & code quality noticeably.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Choosing a model for RTX 5060 (8 GB)',
      problem: 'You want fast local prototyping with ~4k–8k context inside 8 GB VRAM.',
      steps: [
        { label: '7B–8B FP16 (~14–16 GB)', detail: 'Does NOT fit VRAM—spills into system RAM and crawls.' },
        { label: '7B–8B Q8_0 (~7.5–8.5 GB)', detail: 'Barely fits weights with zero room left for KV cache → OOM!' },
        { label: '7B–8B Q4_K_M (~4.5–4.8 GB)', detail: 'Leaves ~2.5 GB for KV cache + CUDA buffers → fast & stable!' },
        { label: '1.5B–3B Q4/Q8 (~1.5–3 GB)', detail: 'Ideal for running 2 processes simultaneously on one laptop in Milestone 2.' }
      ],
      answer: 'Use Q4_K_M for 7–8B single-node; use 1.5–3B for 2-process local split tests.'
    }
  },
  'p2p-2-1': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Why even a few CPU layers tank speed',
      paragraphs: [
        'Your laptop has three memory tiers: ultra-fast GPU VRAM (8 GB, hundreds of GB/s), slower host RAM (16 GB, ~40–80 GB/s), and NVMe SSD (3–7 GB/s for loading). The PCIe bus bridging RAM ↔ VRAM is much narrower than internal VRAM.',
        'Because decode must pass every token sequentially through ALL layers, offloading even 4 layers to CPU makes every single generated token stop and cross the narrow PCIe bridge.'
      ],
      analogy: 'VRAM is a chef grabbing spices right beside the stove. RAM is walking to the garage pantry across the street for every single pinch of salt.',
      remember: 'Drop quant precision one notch before spilling layers onto CPU—or split across a peer’s GPU VRAM.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Why 28 GPU + 4 CPU layers slows 5×',
      problem: 'A 32-layer model slightly exceeds 8 GB VRAM, so runtime puts layers 28–31 on CPU.',
      steps: [
        { label: 'Layers 0–27 (GPU)', detail: 'Blaze through in ~12 ms total on RTX 5060 VRAM.' },
        { label: 'PCIe hop + CPU L28–31', detail: 'Copies activations to RAM, waits on slow DDR bandwidth for ~50 ms.' },
        { label: 'Total per token', detail: '62 ms/tok (~16 tok/s) instead of ~14 ms/tok (~70 tok/s)!' },
        { label: 'Better move', detail: 'Quantize to Q4_K_M (all 32 in VRAM) or split excess layers to a 2nd GPU peer.' }
      ],
      answer: 'Every sequential stall adds directly to per-token latency.'
    }
  },
  'p2p-2-2': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Why Rust & Tokio shine for network inference nodes',
      paragraphs: [
        'Python is amazing for prototyping math, but building a fast multi-node inference node exposes Python’s GIL, garbage-collection pauses, and accidental buffer copies when juggling sockets and tensor frames simultaneously.',
        'Rust + Tokio give you exact binary memory layout, zero-copy buffer slicing (&[u8] views straight over network bytes), and async I/O with no GIL—as long as you offload heavy GPU/CPU math off the Tokio event loop so heartbeats keep firing.'
      ],
      analogy: 'Tokio is a nimble air-traffic controller directing radio pings instantly. Heavy GPU math belongs in a separate hangar (spawn_blocking)—never sitting on the radio desk!',
      remember: 'Prototype fast in Python, use binary frames (never JSON floats), and keep async I/O non-blocking.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'The frozen heartbeat bug',
      problem: 'A Rust node drops out of the P2P cluster every time it processes a long prompt.',
      steps: [
        { label: 'Root cause', detail: 'The handler ran a 1.5s blocking matmul directly inside an `async fn` Tokio task.' },
        { label: 'Side effect', detail: 'While blocked, Tokio couldn’t answer incoming DHT/gossip pings.' },
        { label: 'Peers react', detail: 'Assume the node crashed and kick it out of the routing table!' },
        { label: 'Clean fix', detail: 'Push jobs through a bounded channel onto a dedicated GPU worker thread.' }
      ],
      answer: 'Dedicated compute thread + async I/O thread keeps nodes responsive under load.'
    }
  },
  'p2p-2-3': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Read real runtimes before reinventing wheels',
      paragraphs: [
        'Before writing low-level CUDA or loading code from scratch, spend an evening reading llama.cpp (C/C++) or mistral.rs (Rust). Every serious inference engine boils down to 4 clean pieces: Model Loader (mmap GGUF), KV Pool, Scheduler/Batcher, and Compute Backend Kernels.',
        'Understanding those 4 boundaries shows you the exact spot where a distributed pipeline hooks in: after layer k, send the hidden state tensor over TCP/gRPC instead of continuing to layer k+1 locally.'
      ],
      analogy: 'Before building your own sports car chassis, inspect an open-source engine bay so you know which bolts hold the transmission.',
      remember: 'Loader + KV Pool + Scheduler + Kernels = every modern LLM runtime.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Finding the exact pipeline split hook',
      problem: 'You want Process A to run only layers 0..15 and Process B to run layers 16..31.',
      steps: [
        { label: 'Process A config', detail: 'Loads embeddings + layers 0..15 via mmap; skips allocating weights/KV for 16..31.' },
        { label: 'After layer 15', detail: 'Serializes hidden state `h` (shape [B, S, d]) into binary TCP/gRPC packet.' },
        { label: 'Process B config', detail: 'Skips embeddings; feeds incoming `h` into layers 16..31 + final norm + LM head.' },
        { label: 'Return logits/token', detail: 'Streams just the 4-byte sampled token ID back to Process A (or the user)!' }
      ],
      answer: 'Check llama.cpp’s RPC layer for a working real-world reference.'
    }
  },
  'p2p-3-1': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Why consumer P2P splits by layers, not matrices',
      paragraphs: [
        'There are two ways to split a model across GPUs. Tensor Parallelism cuts individual matrix multiplies in half—amazing inside one datacenter rack with 900 GB/s NVLink, catastrophic over internet because every layer demands two global All-Reduce syncs.',
        'Pipeline Parallelism assigns consecutive layer chunks to different nodes (Node A: L0–15 → Node B: L16–31). Only ONE compact activation crosses the wire per stage boundary—making it the realistic architecture for consumer P2P internet links.'
      ],
      analogy: 'Tensor Parallelism is two cooks chopping the same onion at once, checking knives 64 times per dish. Pipeline Parallelism is cook A prepping sauce and handing the pot once to cook B to bake.',
      remember: 'NVLink rack → Tensor. Home internet / P2P → Pipeline Parallelism.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Hop latency math: TP vs. PP at 50 ms RTT',
      problem: 'Run a 32-layer model across 2 friends’ RTX GPUs connected with 50 ms internet ping.',
      steps: [
        { label: 'Tensor Parallelism', detail: '2 All-Reduce syncs × 32 layers = 64 round trips × 50 ms = 3,200 ms per SINGLE token!' },
        { label: 'Pipeline Parallelism', detail: '1 hop from A→B + 1 token reply B→A ≈ 50 ms overhead per token.' },
        { label: 'Even better (fewer stages)', detail: '2–3 big nodes instead of 16 tiny nodes keeps total WAN hop count tiny.' },
        { label: 'Takeaway', detail: 'Pack as many consecutive layers per peer as VRAM allows.' }
      ],
      answer: 'Minimize stage count and stay with Pipeline Parallelism over WAN.'
    }
  },
  'p2p-3-2': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'How much data crosses the wire between stages?',
      paragraphs: [
        'Each stage only sends the hidden-state tensor: shape (batch × seq_len × hidden_dim). For a single decode token (seq_len = 1, d = 4096, FP16), that’s only ~8 KB—smaller than a single webpage icon! So ping latency (RTT), not download speed, dominates decode.',
        'For prefill (1,024 prompt tokens), the activation grows to ~8 MB. That’s where compressing intermediate activations (FP16 → INT8/FP8) really saves transfer time on slower home upload speeds.'
      ],
      analogy: 'Decode is mailing a single postcard across town (drive time matters, not truck size). Prefill is moving a stack of filing boxes (compressing saves serious trips).',
      remember: 'Decode = RTT-bound (~8 KB). Prefill = bandwidth-bound (~MB); INT8 cuts it in half.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Home upload bottleneck on prefill',
      problem: 'Peer A has a 20 Mbps home upload link (~2.5 MB/s) sending a 1,024-token prefill (8 MB FP16) to Peer B.',
      steps: [
        { label: 'Raw FP16 prefill', detail: '8 MB ÷ 2.5 MB/s = 3.2 seconds just waiting to upload!' },
        { label: 'INT8 compressed prefill', detail: '4 MB ÷ 2.5 MB/s = 1.6 seconds (TTFT cut in half!).' },
        { label: 'Subsequent decode tokens', detail: 'Only 8 KB FP16 (or 4 KB INT8) → uploads in < 2 ms; RTT ping dominates.' },
        { label: 'Wire sanity check', detail: 'Include seq_len, hidden_dim, dtype, and checksum in a fixed binary header.' }
      ],
      answer: 'Compress prefill bursts; optimize routing RTT for decode.'
    }
  },
  'p2p-3-3': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Keep every peer busy without stalling short prompts',
      paragraphs: [
        'Static batching waits until every user in a batch hits their final token—so a 500-token essay keeps 7 finished slots sitting idle. Continuous (iteration-level) batching swaps finished slots out on the very next token step.',
        'Across a distributed P2P swarm, a capability-aware router scores peers on 4 practical signals: free VRAM fits the shard, lowest RTT ping, shortest current queue depth, and uptime reliability.'
      ],
      analogy: 'Static batching is a bus refusing to let anyone off until the farthest passenger arrives. Continuous batching lets riders hop off and new ones board at every stop.',
      remember: 'Fit VRAM first, then minimize RTT + queue depth.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Picking the best pipeline route',
      problem: 'Two nodes both host layers L16–L31. Route a live interactive chat request.',
      steps: [
        { label: 'Candidate 1', detail: '6 GB free VRAM, 290 ms RTT across oceans, 10 queued jobs.' },
        { label: 'Candidate 2', detail: '4.2 GB free VRAM (fits 3.5 GB shard), 28 ms RTT nearby, 0 queued jobs.' },
        { label: 'Score decision', detail: 'Router chooses Candidate 2—saving ~260 ms per token PLUS zero queue wait.' },
        { label: 'Fallback kept', detail: 'Candidate 1 stays in the backup list in case Candidate 2 drops mid-stream.' }
      ],
      answer: '“Fits + closest + emptiest queue” beats “biggest idle GPU far away.”'
    }
  },
  'p2p-4-1': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Finding which stranger holds which layers',
      paragraphs: [
        'Without a single central registry server, peers need a decentralized phone book. A Distributed Hash Table (like Kademlia) maps a key like (model_hash, quant, layer_range) to the peers currently hosting it in just O(log N) hops.',
        'Slow-changing facts (“I host Llama-8B-Q4 layers 16–31”) live in the DHT. Fast-changing health (“I’m alive right now and have 1 job queued”) spreads via lightweight gossip heartbeats so dead nodes disappear quickly.'
      ],
      analogy: 'The DHT is the library catalog telling you which shelf holds Volume 2. Gossip is librarians whispering “Volume 2 at desk B just went out to lunch—use desk E.”',
      remember: 'DHT for shard discovery; gossip heartbeats for live health & load.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Joining the network with an 8 GB GPU',
      problem: 'A new peer starts up hosting layers 16–31 of a 32-layer Q4 model.',
      steps: [
        { label: 'Boot & announce', detail: 'Generates libp2p PeerID, loads shard L16–L31 into VRAM, verifies free headroom.' },
        { label: 'Publish DHT record', detail: 'Puts key hash("llama8b-q4:L16-31") → { peerId, addrs, freeSlots: 2 }.' },
        { label: 'Gossip pulse', detail: 'Broadcasts heartbeat + queue depth every few seconds.' },
        { label: 'Discovery', detail: 'Peer A queries DHT for L16–31, sees both Peer B and backup Peer E instantly.' }
      ],
      answer: 'Always encourage overlapping shards so every stage has replicas.'
    }
  },
  'p2p-4-2': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Connecting two home laptops through routers',
      paragraphs: [
        'Your home laptop sits behind a NAT router with a private IP (192.168.1.x)—unsolicited inbound connections from friends get dropped immediately. That’s why peer-to-peer apps rarely “just connect by IP.”',
        'Stacks like libp2p handle this in 3 escalating steps: STUN discovers your public IP/port, hole punching opens a direct UDP/QUIC tunnel between both routers simultaneously, and a TURN relay server acts as a guaranteed fallback for strict corporate/mobile NATs.'
      ],
      analogy: 'STUN is asking a friend what your outside mailbox looks like. Hole punching is mailing letters at the exact same second so both guards recognize each other. TURN is handing mail through a middleman post office.',
      remember: 'Test locally first (M1–M3), then lean on libp2p instead of hand-rolling NAT code.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Direct punch vs. relay latency',
      problem: 'Compare two peers connecting across the same city.',
      steps: [
        { label: 'STUN check', detail: 'Both peers detect their external NAT mapping (port & IP).' },
        { label: 'Attempt hole punch', detail: 'Succeeds ~70–85% of the time on home Wi-Fi → direct QUIC link at 22 ms RTT.' },
        { label: 'Strict symmetric NAT fails', detail: 'Automatically falls back to a nearby Circuit Relay / TURN server (~65 ms RTT).' },
        { label: 'Routing preference', detail: 'Router prefers direct peers for decode-heavy interactive chats.' }
      ],
      answer: 'Use libp2p DCUtR + AutoNAT + Relay instead of fragile manual port forwarding.'
    }
  },
  'p2p-4-3': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Expect laptops to disappear mid-sentence',
      paragraphs: [
        'Unlike datacenter GPUs running 99.99% uptime, consumer peers shut laptop lids, switch Wi-Fi, or reboot mid-generation. In P2P inference, node churn is normal—not an edge case.',
        'The simplest reliable recovery for v1 is stateless replay: the entry node keeps the prompt and emitted token IDs. When Peer B misses heartbeats, reroute straight to backup Replica B′ and let B′ run one quick prefill to rebuild KV cache and continue streaming.'
      ],
      analogy: 'If your co-writer’s power cuts out mid-story, you don’t mirror their entire brain every second—you just hand the draft so far to a backup writer and say “pick up from word 42.”',
      remember: 'Keep token history on the entry node; prefer stateless replay before complex KV mirroring.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'Milestone 3 failure-injection drill',
      problem: 'Test failover cleanly on localhost before touching real internet.',
      steps: [
        { label: 'Setup', detail: 'Run Process A (L0–15) + Process B (L16–31) + backup Process B′ (L16–31).' },
        { label: 'Start streaming', detail: 'Generate a 200-token answer through A → B.' },
        { label: 'Kill B at token 42', detail: 'Run `kill -9` on Process B! Watch A detect timeout in < 1.5s.' },
        { label: 'Seamless resume', detail: 'A switches to B′, sends prefix tokens 0..41, continues printing token 42..200!' }
      ],
      answer: 'If you never killed a worker mid-stream, your failover doesn’t work yet.'
    }
  },
  'p2p-5-1': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Why open GPU networks attract clever cheaters',
      paragraphs: [
        'If you reward strangers for running AI inference, rational attackers immediately ask: “How can I collect credit while doing less real work?” Typical cheats include skipping middle layers, swapping a 70B model for a tiny 1B model, injecting garbage logits, or inflating reported token counts.',
        'Notice how exact SHA-256 byte checks break on real GPUs because floating-point math rounds slightly differently across hardware/drivers—so verification compares numeric closeness (like cosine similarity), not raw bits.'
      ],
      analogy: 'It’s the exact same trust-boundary lesson from Syllabus 1—except now the untrusted “browser” is someone else’s GPU claiming it ran your layers.',
      remember: 'Never pay or trust raw unverified outputs from an open peer network.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'The “1B disguised as 70B” scam',
      problem: 'An attacker registers 10 nodes claiming to host an expensive 70B model.',
      steps: [
        { label: 'Cheat tactic', detail: 'Secretly routes requests to a tiny cheap 1B model on a single GPU (10× profit margin!).' },
        { label: 'Casual user glance', detail: 'Output still looks like fluent English—hard for users to catch immediately.' },
        { label: 'Numeric fingerprint check', detail: 'Trusted baseline re-runs one sampled prompt and compares top-k logits / cosine similarity.' },
        { label: 'Busted', detail: 'Divergence is huge (e.g., 0.41 vs. expected ≥ 0.99) → peer reputation slashed & banned.' }
      ],
      answer: 'Use numeric tolerance checks—not vibes or brittle exact hashes.'
    }
  },
  'p2p-5-2': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Catching cheaters cheaply with math & surprise',
      paragraphs: [
        'Re-executing every single request on a trusted server defeats the whole point of P2P compute. Instead, use probabilistic spot-checking: secretly pick 5–10% of requests at random and re-run them on a trusted verifier node.',
        'Because peers can’t tell WHICH request is a test—and getting caught once wipes out reputation/stake—honest execution becomes the only profitable strategy.'
      ],
      analogy: 'Airports don’t strip-search every passenger—random unpredictable screening plus heavy penalties keeps the system fast and honest.',
      remember: 'Unpredictable 5–10% spot-checks + numeric tolerance + slashing = scalable trust.'
    },
    example: {
      type: 'example', kicker: 'Real-world scenario', title: 'The cheat-detection math',
      problem: 'Suppose you spot-check 10% of tasks randomly, and a cheater tries to skip work on 20 requests.',
      steps: [
        { label: 'Chance of escaping 1 check', detail: '90% (0.90).' },
        { label: 'Chance of escaping 20 cheats', detail: '0.90²⁰ ≈ 12% — an 88% chance of getting caught red-handed!' },
        { label: 'Verifier comparison', detail: 'Re-run uses same prompt + seed; checks cosine similarity ≥ 0.99 on output logits.' },
        { label: 'Enforcement', detail: 'Mismatch zeroes pending payout/reputation and quarantines the PeerID.' }
      ],
      answer: 'Even a modest 5–10% audit rate crushes repeat cheating rapidly.'
    }
  },
  'p2p-5-3': {
    brief: {
      type: 'brief', kicker: 'In plain English', title: 'Stop fake identities & ship step-by-step on your laptop',
      paragraphs: [
        'In open networks, Sybil attacks let one person spin up 1,000 fake PeerIDs to dominate routing or spam votes. Combine identity cost (stake/hardware attestation/slow reputation ramp) with verified metering—counting served tokens via router/verifier receipts, NEVER peer self-reports.',
        'Best of all: don’t build DHT, NAT traversal, and incentives on day one. Follow the 4 local milestones right on your 16 GB RAM / RTX 5060 (8 GB) laptop: measure single-node → split 2 processes → inject failures → add spot-check verification.'
      ],
      analogy: 'Build the bicycle frame and test the brakes in your driveway (M1–M2) before entering a mountain race (open internet P2P).',
      remember: 'Measure M1 locally first; add complexity one milestone at a time.'
    },
    example: {
      type: 'example', kicker: 'Weekend starter checklist', title: 'Your first 4 working milestones',
      problem: 'Turn theory into a real runnable repo on RTX 5060 (8 GB VRAM).',
      steps: [
        { label: 'M1 · Toy Runner', detail: 'Load Qwen/Llama-1.5B-Q4; print TTFT (ms), decode tok/s, and KV cache MB.' },
        { label: 'M2 · 2-Process Split', detail: 'Proc A runs L0..N/2, sends binary activation over localhost TCP/gRPC to Proc B (L N/2..N).' },
        { label: 'M3 · Failure Injection', detail: 'Add registry + replica B′; kill Proc B mid-stream and watch seamless replay.' },
        { label: 'M4 · Spot-Check Hook', detail: 'Sample 10% of requests against a trusted single-node baseline and log cosine sim.' }
      ],
      answer: 'Each milestone gives you a working demo you can benchmark & blog about.'
    }
  }
};
