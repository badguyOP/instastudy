// ============================================================
// Syllabus 2: P2P AI Inference Engine (From Scratch)
// 5 Phases · 16 Subtopic Carousel Decks (tailored for 16GB RAM / RTX 5060 8GB)
// ============================================================

export const P2P_CARDS = [
  // ---------- PHASE 1: Single-Node LLM Execution Foundations ----------
  {
    id: 'p2p-1-1',
    track: 'p2p',
    code: 'P2P-1.1',
    unitId: 'p2p-p1',
    unitLabel: 'Phase 1 · LLM Execution',
    topicId: 'p2p-exec',
    topicTag: 'Forward Pass · Core',
    difficulty: 'Core',
    title: 'End-to-End Decoder Forward Pass',
    readTimeMin: 3,
    baseLikes: 248,
    summary: 'Follow a prompt through a modern decoder LLM (Llama/Qwen/Mistral): BPE tokens → embeddings → RMSNorm → RoPE + GQA Attention → SwiGLU MLP → logits → temperature/top-k/top-p sampling.',
    objectives: [
      'Trace every stage from raw text string to next predicted token ID.',
      'Explain why GQA shrinks KV cache and why RoPE encodes relative position.',
      'Tune temperature, top-k, and top-p during sampling.'
    ],
    prerequisites: ['Basic matrix multiplication & vectors'],
    keyTerms: ['BPE', 'RMSNorm', 'RoPE', 'GQA', 'SwiGLU', 'top-p'],
    slides: [
      {
        type: 'cover',
        hook: 'What actually happens inside your RTX 5060 for ONE generated token?',
        subtitle: 'From BPE tokenization through GQA + RoPE + SwiGLU to sampling.',
        metric: { value: 'N layers', label: 'same Transformer block repeated 24–80 times' }
      },
      {
        type: 'image',
        kicker: 'Visual intuition',
        title: 'Attention spotlights link relevant context tokens',
        src: './assets/attention-spotlight.jpg',
        alt: 'Minimalist purple spotlight beams illuminating key word tokens with geometric arcs',
        caption: 'Figure 1 · Inside every decoder layer, each query token gathers weighted clues from past keys and values via GQA.'
      },
      {
        type: 'diagram',
        kicker: 'Pipeline',
        title: 'Full decoder LLM forward pass',
        diagramId: 'p2p-forward-pass',
        caption: 'Figure 2 · Residual connections keep gradients/signals stable across dozens of stacked RMSNorm → GQA → SwiGLU blocks.'
      },
      {
        type: 'table',
        kicker: 'Key blocks',
        title: 'Modern LLM building blocks explained',
        columns: ['Component', 'Role', 'Why modern LLMs pick it'],
        rows: [
          { cells: ['BPE Tokenizer', 'Text → integer IDs', 'Compact vocab (~32k–128k)'] },
          { cells: ['RMSNorm', 'Stabilize activations', 'Faster than LayerNorm (no mean)'] },
          { cells: ['RoPE', 'Inject position', 'Relative angle rotation in Q/K'] },
          { cells: ['GQA', 'Shared K/V heads', 'Shrinks KV cache 4–8× ↑'], highlight: true },
          { cells: ['SwiGLU MLP', 'Feed-forward transform', 'Better quality per FLOP'] }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why do Llama 3 / Mistral models prefer Grouped-Query Attention (GQA) over standard Multi-Head Attention?',
        options: [
          'It removes the need for a tokenizer.',
          'Multiple query heads share fewer Key/Value heads, slashing KV cache memory & bandwidth.',
          'It forces temperature to always be 0.',
          'It replaces matrix multiplication with sorting.'
        ],
        correctIndex: 1,
        explanation: 'During decode, reading KV cache dominates memory bandwidth. Sharing K/V heads across groups cuts KV size drastically with near-identical quality.'
      },
      {
        type: 'takeaways',
        title: 'Your single-node mental model',
        bullets: [
          'Text → BPE IDs → Embedding → (RMSNorm → RoPE/GQA → SwiGLU) × N → Logits.',
          'Sampling controls creativity: temp scales logits; top-k / top-p prune the tail.',
          'GQA is crucial for fitting longer contexts inside 8 GB VRAM.'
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
    topicTag: 'Prefill vs Decode · Core',
    difficulty: 'Core',
    title: 'Prefill vs. Decode (Two Different Worlds)',
    readTimeMin: 3,
    baseLikes: 236,
    summary: 'Prefill crunches your entire prompt in parallel (compute-bound → sets TTFT). Decode emits one token at a time reading ALL model weights each step (memory-bandwidth-bound → sets tokens/sec).',
    objectives: [
      'Distinguish compute-bound prefill from bandwidth-bound decode.',
      'Explain TTFT vs. tokens/sec when benchmarking your local runner.',
      'Estimate max theoretical decode tok/s from GPU VRAM bandwidth.'
    ],
    prerequisites: ['Forward pass overview'],
    keyTerms: ['Prefill', 'Decode', 'TTFT', 'Memory-bandwidth bound'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does reading 1,000 prompt tokens feel instant, but writing 100 takes seconds?',
        subtitle: 'Compute-bound prefill (TTFT) vs. bandwidth-bound decode (tok/s).',
        metric: { value: 'BW / size', label: 'rough ceiling on single-user decode tokens per second' }
      },
      {
        type: 'diagram',
        kicker: 'Two phases',
        title: 'Prefill vs. Decode hardware bottlenecks',
        diagramId: 'p2p-prefill-decode',
        caption: 'Figure 1 · Prefill saturates GPU math cores; decode starves waiting to stream gigabytes of weights out of VRAM.'
      },
      {
        type: 'example',
        kicker: 'Back-of-the-envelope math',
        title: 'Estimate max decode tok/s on 8 GB GPU',
        problem: 'A Q4 model is ~4 GB on disk/VRAM. Suppose effective VRAM bandwidth is ~320 GB/s. What is your rough decode ceiling for batch=1?',
        steps: [
          { label: 'Bytes read per token', detail: 'Every single generated token must stream ~4 GB of weights from VRAM.' },
          { label: 'Divide bandwidth by weight size', detail: '320 GB/s ÷ 4 GB/token = 80 tok/s theoretical max.' },
          { label: 'Real-world overhead', detail: 'After KV cache reads & kernel overhead, expect ~45–65 tok/s.' }
        ],
        answer: '~45–65 tok/s  (batch=1 theoretical ceiling ~80 tok/s)'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Which hardware spec matters MOST for speeding up single-user token-by-token generation (decode)?',
        options: ['NVMe disk capacity', 'GPU VRAM memory bandwidth (GB/s)', 'CPU core count', 'Monitor refresh rate'],
        correctIndex: 1,
        explanation: 'Batch-1 decode has tiny arithmetic intensity—it spends almost all its time pulling weights from VRAM into compute units.'
      },
      {
        type: 'takeaways',
        title: 'Benchmark both phases separately',
        bullets: [
          'Always measure TTFT (prefill) separately from decode tokens/sec.',
          'Quantizing weights speeds up decode because fewer bytes cross VRAM.',
          'Batching raises throughput because one weight read serves many users.'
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
    topicTag: 'KV Cache · Core',
    difficulty: 'Core',
    title: 'KV Caching & Exact VRAM Math',
    readTimeMin: 3,
    baseLikes: 221,
    summary: 'Without a KV cache, generating token 500 recomputes Keys and Values for tokens 1–499 all over again. Caching past K/V turns decode from glacial to fast—at the price of growing VRAM.',
    objectives: [
      'Explain what gets stored in the KV cache across layers.',
      'Calculate KV cache bytes per token and total VRAM for any context length.',
      'Spot why long contexts OOM an 8 GB GPU even when weights fit.'
    ],
    prerequisites: ['Prefill vs. Decode & GQA'],
    keyTerms: ['KV cache', 'Bytes per token', 'OOM', 'FP16 KV'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does a 4 GB model still crash an 8 GB GPU at long context?',
        subtitle: 'KV caching trades VRAM memory for massive decode speed.',
        metric: { value: '2 · L · Hkv · D · B', label: 'exact KV cache bytes per token' }
      },
      {
        type: 'diagram',
        kicker: 'Compute savings',
        title: 'Cache past K/V tensors instead of recomputing',
        diagramId: 'p2p-kv-cache',
        caption: 'Figure 1 · Decode only computes K/V for the single newest token, then appends it to the cached tensor.'
      },
      {
        type: 'equation',
        kicker: 'VRAM formula',
        title: 'Calculate KV cache size exactly',
        intro: 'Total KV cache memory for batch size B and sequence length S:',
        latex: '\\text{KV}_{\\text{bytes}} = 2 \\cdot L \\cdot H_{kv} \\cdot d_{\\text{head}} \\cdot S \\cdot B \\cdot \\text{bytes/elem}',
        fallback: 'KV_bytes = 2 (K&V) × Layers × KV_heads × head_dim × SeqLen × Batch × dtype_bytes',
        terms: [
          { symbol: '2', meaning: 'One tensor for Key (K) and one for Value (V).' },
          { symbol: 'L', meaning: 'Number of Transformer layers (e.g., 32).' },
          { symbol: 'Hkv', meaning: 'Number of KV heads (much smaller with GQA, e.g., 8!).' },
          { symbol: 'dtype', meaning: '2 bytes for FP16/BF16, 1 byte for INT8 KV cache.' }
        ]
      },
      {
        type: 'example',
        kicker: 'Worked example',
        title: 'Llama-3-8B style KV cache at 8,192 tokens',
        problem: 'L = 32, Hkv = 8, head_dim = 128, FP16 (2 bytes), batch = 1, S = 8192.',
        steps: [
          { label: 'Bytes per token', detail: '2 × 32 × 8 × 128 × 2 = 131,072 bytes = 128 KB / token.' },
          { label: 'Multiply by 8,192 tokens', detail: '128 KB × 8,192 = 1,048,576 KB = 1.0 GB!' },
          { label: 'Check 8 GB VRAM budget', detail: '4.8 GB (Q4 weights) + 1.0 GB (KV) + ~1 GB (activations/CUDA) ≈ 6.8 GB — fits!' }
        ],
        answer: '1.0 GB KV cache  (4× bigger without GQA!)'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'If you double the context length S AND run batch size B = 2 instead of 1, how does KV cache VRAM change?',
        options: ['Stays the same', 'Doubles (2×)', 'Quadruples (4×)', 'Shrinks by half'],
        correctIndex: 2,
        explanation: 'KV cache scales linearly with both sequence length S and batch size B, so 2 × 2 = 4× more VRAM.'
      },
      {
        type: 'takeaways',
        title: 'Always budget Weights + KV + Scratch',
        bullets: [
          'KV cache stops O(n²) recomputation during decode.',
          'Compute exact KV bytes before picking context length on 8 GB VRAM.',
          'GQA and quantized KV caches (Q8_0) unlock much longer contexts.'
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
    topicTag: 'Quantization · Core',
    difficulty: 'Core',
    title: 'Weight Formats & Quantization (GGUF / INT4)',
    readTimeMin: 3,
    baseLikes: 204,
    summary: 'Quantization packs 16-bit floating-point weights into 8-bit or 4-bit integers (like GGUF Q4_K_M), slashing VRAM nearly 4× and boosting decode speed on consumer GPUs.',
    objectives: [
      'Compare FP16/BF16, INT8 (Q8_0), and INT4 (Q4_K_M) memory sizes.',
      'Understand the quality vs. VRAM vs. dequantization compute trade-off.',
      'Pick the right GGUF quant for your 8 GB RTX 5060.'
    ],
    prerequisites: ['Prefill vs. Decode'],
    keyTerms: ['FP16/BF16', 'INT4', 'GGUF', 'Q4_K_M', 'Dequantization'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you squeeze a 14 GB model into 8 GB VRAM?',
        subtitle: 'Quantization: FP16/BF16 vs. INT8 vs. INT4/GGUF trade-offs.',
        metric: { value: '~3.5×', label: 'smaller VRAM footprint moving FP16 → Q4_K_M' }
      },
      {
        type: 'diagram',
        kicker: 'VRAM comparison',
        title: '7B model footprint vs. RTX 5060 8 GB limit',
        diagramId: 'p2p-quantization',
        caption: 'Figure 1 · FP16 overflows an 8 GB GPU; Q4_K_M leaves room for KV cache and CUDA overhead.'
      },
      {
        type: 'pitfalls',
        kicker: 'Trade-offs',
        title: 'Quantization realities',
        items: [
          { title: 'Dequantization overhead in prefill', detail: 'Unpacking 4-bit weights back to FP16 costs extra compute, slightly slowing compute-bound prefill.' },
          { title: 'Extreme 2-bit quants hurt reasoning', detail: 'Going below 4-bit causes noticeable perplexity spikes on math/code tasks.' }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Roughly how much VRAM do the weights alone of a 14B parameter model take in FP16 (2 bytes/param)?',
        options: ['~7 GB', '~14 GB', '~28 GB', '~56 GB'],
        correctIndex: 2,
        explanation: '14 billion params × 2 bytes = 28 GB! That’s why 14B in FP16 cannot fit one 8 GB GPU without heavy quantization or multi-node splitting.'
      },
      {
        type: 'takeaways',
        title: 'Pick the sweet spot quant',
        bullets: [
          'FP16 = 2 bytes/param · INT8 = 1 byte · INT4 ≈ 0.5–0.6 bytes (with scales).',
          'Q4_K_M is the go-to sweet spot for consumer 8 GB VRAM.',
          'Fewer bytes moved from VRAM means faster decode tokens/sec.'
        ]
      }
    ]
  },

  // ---------- PHASE 2: Systems Programming & Hardware Reality ----------
  {
    id: 'p2p-2-1',
    track: 'p2p',
    code: 'P2P-2.1',
    unitId: 'p2p-p2',
    unitLabel: 'Phase 2 · Hardware & Rust',
    topicId: 'p2p-systems',
    topicTag: 'Memory Hierarchy · Core',
    difficulty: 'Core',
    title: 'GPU VRAM vs. RAM vs. NVMe Reality',
    readTimeMin: 3,
    baseLikes: 215,
    summary: 'Your laptop has 8 GB fast VRAM, 16 GB slower RAM, and NVMe disk. Offloading even a few layers over the narrow PCIe bus causes decode speed to fall off a cliff.',
    objectives: [
      'Compare bandwidth across VRAM, host RAM, PCIe, and NVMe.',
      'Explain why CPU layer offloading tanks tokens/sec.',
      'Keep full active shards resident in VRAM whenever possible.'
    ],
    prerequisites: ['Quantization & bandwidth-bound decode'],
    keyTerms: ['VRAM', 'Host RAM', 'PCIe bottleneck', 'NVMe', 'CPU offload'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does offloading just 4 layers to CPU cut speed by 5×?',
        subtitle: 'Memory hierarchy & PCIe bottlenecks on consumer laptops.',
        metric: { value: '10× slower', label: 'PCIe & system RAM vs. direct GPU VRAM bandwidth' }
      },
      {
        type: 'image',
        kicker: 'Visual intuition',
        title: 'Fast & tiny at the top; slow & huge below',
        src: './assets/memory-hierarchy.jpg',
        alt: 'Minimalist isometric illustration of three stacked memory tiers with narrowing golden data pipes',
        caption: 'Figure 1 · Every step down the hierarchy widens capacity—and dramatically narrows the data pipe.'
      },
      {
        type: 'diagram',
        kicker: 'Bandwidth reality',
        title: 'RTX 5060 class memory pyramid',
        diagramId: 'p2p-memory-hierarchy',
        caption: 'Figure 2 · During decode, bouncing hidden states across PCIe every token murders latency.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'You have 16 GB RAM + 8 GB VRAM. A model fits 28/32 layers in VRAM and puts 4 on CPU. What happens?',
        options: [
          'It runs at 95% of full GPU speed.',
          'Every single token stalls crossing PCIe & reading slower system RAM.',
          'NVMe speeds up the GPU.',
          'The GPU skips those 4 layers.'
        ],
        correctIndex: 1,
        explanation: 'Every token must pass sequentially through ALL 32 layers—so the 4 slow CPU/PCIe layers become the rate limiter for the whole chain.'
      },
      {
        type: 'takeaways',
        title: 'Respect the PCIe wall',
        bullets: [
          'Keep model shards 100% inside VRAM for interactive decode.',
          'Quantize down one tier before offloading layers to RAM.',
          'In P2P inference, split excess layers across another peer’s GPU VRAM!'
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
    topicTag: 'Rust & Async · Core',
    difficulty: 'Advanced',
    title: 'Rust, Zero-Copy Buffers & Tokio',
    readTimeMin: 3,
    baseLikes: 187,
    summary: 'Passing megabytes of FP16 activations between nodes in Python hits GC pauses, extra copies, and the GIL. Rust + Tokio gives predictable layout, zero-copy slices, and safe async networking.',
    objectives: [
      'Understand zero-copy tensor buffer slicing over TCP/gRPC.',
      'Separate async I/O tasks (Tokio) from blocking GPU/CPU compute.',
      'Appreciate why Rust/C++ dominate inference runtimes.'
    ],
    prerequisites: ['Basic concurrency & networking'],
    keyTerms: ['Zero-copy', 'Tokio', 'No GIL', 'spawn_blocking', 'BytesMut'],
    slides: [
      {
        type: 'cover',
        hook: 'Why are serious inference engines written in Rust or C++?',
        subtitle: 'Predictable memory layout, zero-copy buffers, and async Tokio.',
        metric: { value: '0 copies', label: 'slice network buffers directly into tensor views' }
      },
      {
        type: 'diagram',
        kicker: 'Node architecture',
        title: 'Keep Tokio I/O non-blocking',
        diagramId: 'p2p-rust-async',
        caption: 'Figure 1 · Receive tensor bytes asynchronously, hand a zero-copy view to compute on a dedicated worker thread, and send the next hop.'
      },
      {
        type: 'pitfalls',
        kicker: 'Systems bugs',
        title: 'Async mistakes to avoid',
        items: [
          { title: 'Running GPU/CPU matmul directly on async worker thread', detail: 'Starves heartbeats and DHT pings so peers falsely think you dropped!' },
          { title: 'JSON-encoding giant float arrays', detail: 'Use raw binary little-endian frames (or flatbuffers/protobuf bytes)—JSON bloats size ~4× and burns CPU.' }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why should you NEVER serialize FP16 hidden-state tensors as JSON text between P2P inference nodes?',
        options: [
          'TCP cannot transmit ASCII characters.',
          'Text encoding inflates payload size ~4× and adds heavy parse/serialize latency on every hop.',
          'JSON doesn’t support negative numbers.',
          'Rust lacks JSON libraries.'
        ],
        correctIndex: 1,
        explanation: 'Binary framing (header + raw f16/i8 bytes) sends the exact in-memory buffer with near-zero CPU overhead and zero bloat.'
      },
      {
        type: 'takeaways',
        title: 'Binary, zero-copy, non-blocking',
        bullets: [
          'Use binary frames for activations—never JSON float lists.',
          'Isolate compute off the async network loop (spawn_blocking / channel).',
          'Prototype fast in Python, rewrite the hot path in Rust/C++.'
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
    topicTag: 'Reference Runtimes · Core',
    difficulty: 'Core',
    title: 'Reading llama.cpp & mistral.rs',
    readTimeMin: 3,
    baseLikes: 175,
    summary: 'Before writing kernels from scratch, read how battle-tested engines (llama.cpp in C++, mistral.rs in Rust) load GGUF via mmap, pre-allocate KV pools, and schedule batches.',
    objectives: [
      'Identify the 4 core subsystems inside any inference runtime.',
      'Explain why mmap speeds up model loading.',
      'Inspect where layer-range hooks sit for pipeline splitting.'
    ],
    prerequisites: ['GGUF & KV cache basics'],
    keyTerms: ['llama.cpp', 'mistral.rs', 'mmap', 'KV pool', 'Compute backend'],
    slides: [
      {
        type: 'cover',
        hook: 'What are the 4 boxes inside llama.cpp and mistral.rs?',
        subtitle: 'Read real runtimes before building your own P2P split.',
        metric: { value: '4 modules', label: 'Loader · KV Pool · Scheduler · Backend Kernels' }
      },
      {
        type: 'diagram',
        kicker: 'Engine map',
        title: 'Inside a production inference runtime',
        diagramId: 'p2p-runtimes',
        caption: 'Figure 1 · Pipeline splitting plugs right into the layer loop—exporting the hidden state after layer k instead of running layer k+1 locally.'
      },
      {
        type: 'table',
        kicker: 'Comparison',
        title: 'llama.cpp vs. mistral.rs',
        columns: ['Runtime', 'Language', 'Strength', 'P2P fit'],
        rows: [
          { cells: ['llama.cpp', 'C / C++', 'Broadest HW + GGUF', 'Great C FFI / RPC ref'], highlight: true },
          { cells: ['mistral.rs', 'Rust', 'Async ecosystem + Tokio', 'Clean Rust libp2p fit'] }
        ]
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'What does memory-mapping (mmap) a GGUF file achieve during startup?',
        options: [
          'It compresses the file further.',
          'The OS maps file pages directly into virtual memory—avoiding duplicate RAM copies during load.',
          'It automatically splits the model over Wi-Fi.',
          'It skips quantization.'
        ],
        correctIndex: 1,
        explanation: 'mmap lets the OS page weights lazily and share pages across processes without allocating a giant redundant read buffer.'
      },
      {
        type: 'takeaways',
        title: 'Stand on giants’ shoulders',
        bullets: [
          'Every engine boils down to Loader + KV Pool + Scheduler + Kernels.',
          'Check llama.cpp’s existing RPC backend for inspiration.',
          'You only need to load layers [start..end] to run a pipeline stage.'
        ]
      }
    ]
  },

  // ---------- PHASE 3: Model Partitioning & Distributed Inference ----------
  {
    id: 'p2p-3-1',
    track: 'p2p',
    code: 'P2P-3.1',
    unitId: 'p2p-p3',
    unitLabel: 'Phase 3 · Distributed Split',
    topicId: 'p2p-dist',
    topicTag: 'PP vs TP · Critical',
    difficulty: 'Core',
    title: 'Pipeline vs. Tensor Parallelism',
    readTimeMin: 3,
    baseLikes: 239,
    summary: 'Pipeline parallelism slices layers sequentially (Node A: L0–15 → Node B: L16–31), sending one small activation per hop—perfect for consumer internet. Tensor parallelism needs datacenter NVLink.',
    objectives: [
      'Compare communication volume & frequency of PP vs. TP.',
      'Explain why consumer P2P networks choose Pipeline Parallelism.',
      'Identify the trade-off (lower bandwidth need vs. higher hop latency).'
    ],
    prerequisites: ['Forward pass & network latency basics'],
    keyTerms: ['Pipeline Parallelism', 'Tensor Parallelism', 'All-Reduce', 'NVLink'],
    slides: [
      {
        type: 'cover',
        hook: 'Why does Tensor Parallelism collapse over home Wi-Fi?',
        subtitle: 'Pipeline Parallelism (layers) vs. Tensor Parallelism (matrices).',
        metric: { value: '1 hop/stage', label: 'Pipeline vs. 2× All-Reduce per layer in Tensor' }
      },
      {
        type: 'diagram',
        kicker: 'Partitioning',
        title: 'Consumer P2P = Pipeline Parallelism',
        diagramId: 'p2p-pp-vs-tp',
        caption: 'Figure 1 · Splitting layers across nodes sends one activation vector per boundary instead of synchronizing 64 times per token.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'For a 32-layer model across 2 consumer laptops connected over normal internet (50 ms RTT), which split is realistic?',
        options: [
          'Tensor Parallelism (64 syncs per token = 3.2s/token!)',
          'Pipeline Parallelism (1 hop between Node A L0–15 and Node B L16–31)',
          'Running each attention head on a different continent',
          'Recomputing weights every token'
        ],
        correctIndex: 1,
        explanation: 'At 50 ms RTT, TP adds seconds of sync stall per single token. Pipeline parallelism pays the hop latency only once per stage transition.'
      },
      {
        type: 'takeaways',
        title: 'Match parallelism to the wire',
        bullets: [
          'Datacenter NVLink → Tensor Parallelism.',
          'Consumer LAN/WAN P2P → Pipeline Parallelism.',
          'Fewer hops across bigger nodes = faster tokens/sec.'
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
    topicTag: 'Activations · Core',
    difficulty: 'Core',
    title: 'Activation Transfer & Compression',
    readTimeMin: 3,
    baseLikes: 169,
    summary: 'For decode (1 token), an FP16 hidden state is tiny (~8 KB!)—so WAN ping latency dominates. For prefill (1000 tokens), it jumps to ~8 MB—so INT8/FP8 compression really pays off.',
    objectives: [
      'Compute hidden-state byte sizes for both prefill and decode.',
      'Separate latency-bound decode hops from bandwidth-bound prefill hops.',
      'Know when activation quantization helps without wrecking accuracy.'
    ],
    prerequisites: ['Pipeline parallelism'],
    keyTerms: ['Hidden state', 'RTT latency', 'Activation quantization', 'Prefill burst'],
    slides: [
      {
        type: 'cover',
        hook: 'How big is ONE token’s hidden state crossing the internet?',
        subtitle: 'Activation serialization, LAN vs. WAN budgets, and compression.',
        metric: { value: '8 KB', label: 'single decode token at d = 4096 in FP16' }
      },
      {
        type: 'diagram',
        kicker: 'Transfer math',
        title: 'Decode is latency-bound; prefill is bandwidth-bound',
        diagramId: 'p2p-activations',
        caption: 'Figure 1 · Compressing activations cuts prefill transfer time in half, while smart routing minimizes decode RTT.'
      },
      {
        type: 'spec',
        kicker: 'Binary frame header',
        title: 'Compact activation wire packet',
        code: `[4B magic/ver] [8B req_id] [2B stage_id]
[4B seq_len]   [4B hidden_dim] [1B dtype: f16|i8]
[4B scale_f32 (if i8)] [N bytes raw tensor payload]`,
        promptTip: 'Send raw little-endian bytes with a fixed binary header—zero JSON overhead, easy to verify checksum and shape before GPU upload.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'A hidden state has d = 4096 in FP16 (2 bytes). How large is a PREFILL of 1,024 tokens sent to the next peer?',
        options: ['8 KB', '8 MB', '800 MB', '8 GB'],
        correctIndex: 1,
        explanation: '1,024 × 4,096 × 2 bytes = 8,388,608 bytes = 8 MB. Compressing to INT8 drops that to ~4 MB!'
      },
      {
        type: 'takeaways',
        title: 'Know your hop budget',
        bullets: [
          'Decode hidden state = tiny (KB), dominated by ping RTT.',
          'Prefill hidden state = megabytes (MB), helped by INT8 compression.',
          'Keep frame headers small, fixed-width, and strictly bounds-checked.'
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
    topicTag: 'Scheduling · Core',
    difficulty: 'Advanced',
    title: 'Continuous Batching & Capability Routing',
    readTimeMin: 3,
    baseLikes: 158,
    summary: 'Static batching wastes GPU cycles waiting for the longest reply to finish. Continuous batching injects new requests as slots free up, while capability routing matches jobs to fast, nearby peers.',
    objectives: [
      'Contrast static vs. continuous (iteration-level) batching.',
      'Score candidate peers by VRAM, RTT latency, queue depth, and uptime.',
      'Prevent pipeline bubbles from starving downstream nodes.'
    ],
    prerequisites: ['Prefill vs. decode & pipeline stages'],
    keyTerms: ['Continuous batching', 'Queue depth', 'Pipeline bubble', 'RTT'],
    slides: [
      {
        type: 'cover',
        hook: 'Why let one 500-token essay stall a 5-token “Hi”?',
        subtitle: 'Continuous batching and capability-aware peer routing.',
        metric: { value: '2–5× ↑', label: 'throughput gain from iteration-level batching' }
      },
      {
        type: 'diagram',
        kicker: 'Scheduling',
        title: 'Fill freed slots immediately + route smartly',
        diagramId: 'p2p-scheduling',
        caption: 'Figure 1 · Route along low-RTT, low-queue chains whose VRAM comfortably holds each layer range.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'In a P2P pipeline, Peer B has great free VRAM but 320 ms ping and 12 queued jobs, while Peer B′ has 25 ms ping and 1 job. Which should the router pick?',
        options: ['Peer B (VRAM alone matters)', 'Peer B′ (much lower RTT & queue depth)', 'Pick randomly', 'Split between both simultaneously'],
        correctIndex: 1,
        explanation: 'Once VRAM fits the shard, RTT ping and queue depth dominate user-visible latency.'
      },
      {
        type: 'takeaways',
        title: 'Keep pipes full and fast',
        bullets: [
          'Continuous batching eliminates idle padding slots.',
          'Route on VRAM fit + RTT + queue depth + reliability.',
          'Pipeline multiple requests concurrently to hide WAN hops.'
        ]
      }
    ]
  },

  // ---------- PHASE 4: P2P Networking & Fault Tolerance ----------
  {
    id: 'p2p-4-1',
    track: 'p2p',
    code: 'P2P-4.1',
    unitId: 'p2p-p4',
    unitLabel: 'Phase 4 · P2P & Fault Tolerance',
    topicId: 'p2p-net',
    topicTag: 'DHT & Gossip · Core',
    difficulty: 'Core',
    title: 'Peer Discovery: DHT (Kademlia) & Gossip',
    readTimeMin: 3,
    baseLikes: 201,
    summary: 'In an open P2P network without one master server, peers find who hosts layers L16–L31 using a Distributed Hash Table (Kademlia) plus gossip heartbeats advertising live VRAM and load.',
    objectives: [
      'Understand O(log N) DHT lookups for shard/layer discovery.',
      'Separate slow-changing capability records from fast gossip health pings.',
      'Advertise model ID, quant format, layer range, and free VRAM.'
    ],
    prerequisites: ['Hash tables & distributed basics'],
    keyTerms: ['DHT', 'Kademlia', 'Gossip protocol', 'Shard advertisement'],
    slides: [
      {
        type: 'cover',
        hook: 'With no central server, how do you find who holds layers 16–31?',
        subtitle: 'Kademlia DHT records and lightweight gossip heartbeats.',
        metric: { value: 'O(log N)', label: 'lookup hops even across thousands of peers' }
      },
      {
        type: 'image',
        kicker: 'Visual intuition',
        title: 'A ring of consumer peers passing activations',
        src: './assets/p2p-network.jpg',
        alt: 'Minimalist illustration of 6 geometric consumer compute nodes in a ring passing a glowing activation packet',
        caption: 'Figure 1 · Every node joins with a Peer ID, advertises which layers it hosts, and relays activations hop-by-hop.'
      },
      {
        type: 'diagram',
        kicker: 'Discovery map',
        title: 'DHT lookup + replica discovery',
        diagramId: 'p2p-dht',
        caption: 'Figure 2 · Multiple peers (like B and E) advertise overlapping layer ranges so pipelines have instant backups.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why combine a DHT with gossip heartbeats instead of putting queue depth only in static DHT records?',
        options: [
          'DHTs cannot store numbers.',
          'DHT records handle stable shard lookup; gossip spreads rapidly changing load/liveness quickly.',
          'Gossip replaces GPU memory.',
          'Kademlia requires HTTP/1.0.'
        ],
        correctIndex: 1,
        explanation: 'Dynamic load and dropped peers change every second; lightweight gossip keeps peer health fresh without hammering DHT writes.'
      },
      {
        type: 'takeaways',
        title: 'Discover reliably without a SPOF',
        bullets: [
          'Key DHT records by (model_hash, quant, layer_range).',
          'Advertise overlapping shards for built-in redundancy.',
          'Use gossip heartbeats to prune dead nodes quickly.'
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
    topicTag: 'NAT & libp2p · Core',
    difficulty: 'Advanced',
    title: 'NAT Traversal: STUN, Hole-Punch & TURN',
    readTimeMin: 3,
    baseLikes: 162,
    summary: 'Most home laptops sit behind router NAT firewalls that block unsolicited inbound traffic. Stacks like libp2p combine STUN discovery, hole-punching, and TURN relay fallbacks.',
    objectives: [
      'Explain why two home laptops can’t directly dial each other’s local IP.',
      'Contrast direct UDP/QUIC hole punching vs. TURN relay cost/latency.',
      'Know how libp2p wraps these pieces cleanly in Rust/Go.'
    ],
    prerequisites: ['Basic TCP/UDP & IP addressing'],
    keyTerms: ['NAT', 'STUN', 'Hole punching', 'TURN relay', 'libp2p'],
    slides: [
      {
        type: 'cover',
        hook: 'Why can’t your laptop connect straight to your friend’s RTX GPU?',
        subtitle: 'STUN, hole-punching, TURN relays, and libp2p.',
        metric: { value: '3 steps', label: 'STUN discover → hole punch direct → relay fallback' }
      },
      {
        type: 'diagram',
        kicker: 'Connectivity flow',
        title: 'Getting past home routers',
        diagramId: 'p2p-nat',
        caption: 'Figure 1 · Direct hole-punched connections minimize hop latency; relays rescue strict symmetric NATs.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'What is the main downside of falling back to a TURN relay server for P2P inference traffic?',
        options: [
          'It deletes model weights.',
          'Extra hop latency + relay server bandwidth costs.',
          'It only works for images.',
          'It makes NAT stricter.'
        ],
        correctIndex: 1,
        explanation: 'Relays guarantee reachability behind strict firewalls, so keep them as a fallback when direct hole-punching fails.'
      },
      {
        type: 'takeaways',
        title: 'Plan for real home networks',
        bullets: [
          'Don’t assume peers have public IP addresses.',
          'Use libp2p (DCUtR + AutoNAT + Circuit Relay) instead of reinventing NAT code.',
          'Prefer direct peers first when routing latency-sensitive decode.'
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
    topicTag: 'Churn & Recovery · Core',
    difficulty: 'Advanced',
    title: 'Handling Churn & Mid-Stream Failover',
    readTimeMin: 3,
    baseLikes: 179,
    summary: 'Someone closes their laptop lid right on token 42. Heartbeat timeouts detect the drop, reroute activations to backup Replica B′, and rebuild KV state seamlessly.',
    objectives: [
      'Design fast heartbeat/timeout detection for mid-stream drops.',
      'Compare stateless recovery (replay tokens) vs. stateful KV checkpoints.',
      'Test failover intentionally by killing Process B mid-stream.'
    ],
    prerequisites: ['KV cache & DHT replicas'],
    keyTerms: ['Peer churn', 'Replica failover', 'Stateless replay', 'KV checkpoint'],
    slides: [
      {
        type: 'cover',
        hook: 'Peer B just shut their laptop lid at token 42. Now what?',
        subtitle: 'Heartbeat detection, replica rerouting, and KV recovery.',
        metric: { value: 'Replay', label: 'simplest v1 recovery: resend prefix tokens to replica B′' }
      },
      {
        type: 'diagram',
        kicker: 'Failover path',
        title: 'Detect drop → Switch to Replica B′',
        diagramId: 'p2p-churn',
        caption: 'Figure 1 · Stateless replay sends generated tokens so far to B′ to rebuild KV quickly via compute-bound prefill.'
      },
      {
        type: 'compare',
        kicker: 'Recovery options',
        title: 'Stateless Replay vs. Stateful KV Transfer',
        body: 'Decide based on prompt length vs. network bandwidth.',
        compare: {
          beforeLabel: 'Stateless Replay (v1 winner)',
          beforeText: 'Keep prompt + emitted tokens on Peer A. If B dies, B′ runs one fast prefill to rebuild KV.',
          afterLabel: 'Stateful KV Checkpoint',
          afterText: 'Mirror gigabytes of KV tensors continuously—huge bandwidth cost, usually overkill for short prompts.'
        }
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'For a 300-token chat, what is the simplest, most reliable way to recover when Peer B crashes?',
        options: [
          'Continuously copy Peer B’s entire VRAM over the internet.',
          'Fail over to Replica B′ and replay the 300 tokens through a fast prefill.',
          'Abort and wipe the user’s prompt.',
          'Switch to Tensor Parallelism.'
        ],
        correctIndex: 1,
        explanation: 'Prefilling 300 tokens takes tens of milliseconds on a GPU—far cheaper and simpler than streaming KV backups constantly.'
      },
      {
        type: 'takeaways',
        title: 'Design churn as normal, not exceptional',
        bullets: [
          'Expect consumer peers to vanish mid-generation.',
          'Always track generated token IDs on the entry/orchestrator node.',
          'Start with stateless replay to a backup replica before fancy KV sync.'
        ]
      }
    ]
  },

  // ---------- PHASE 5: Verification, Security & Milestones ----------
  {
    id: 'p2p-5-1',
    track: 'p2p',
    code: 'P2P-5.1',
    unitId: 'p2p-p5',
    unitLabel: 'Phase 5 · Trust & Milestones',
    topicId: 'p2p-verify',
    topicTag: 'Untrusted Peers · Core',
    difficulty: 'Core',
    title: 'Correctness in Untrusted Networks',
    readTimeMin: 2,
    baseLikes: 171,
    summary: 'In an open P2P pool, rational cheaters have strong incentives to cut corners: skip layers, secretly serve a tiny model, inject garbage, or inflate token counts.',
    objectives: [
      'List the 4 main cheating attacks in decentralized inference.',
      'Explain why non-determinism in GPU floating point complicates exact hash checks.',
      'Tie threat modeling directly to verification design.'
    ],
    prerequisites: ['Distributed pipeline basics'],
    keyTerms: ['Lazy skipping', 'Model downgrade', 'Non-determinism', 'Byzantine peer'],
    slides: [
      {
        type: 'cover',
        hook: 'Why would a stranger secretly run a 1B model and bill you for 70B?',
        subtitle: 'Threat modeling untrusted P2P compute nodes.',
        metric: { value: '4 attacks', label: 'skip layers · downgrade model · poison logits · fake counts' }
      },
      {
        type: 'diagram',
        kicker: 'Threat model',
        title: 'How untrusted peers cheat',
        diagramId: 'p2p-untrusted',
        caption: 'Figure 1 · Treat every remote node’s output exactly like untrusted browser input from Syllabus 1!'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why does byte-for-byte SHA-256 matching of output logits sometimes cause false alarms across different GPUs?',
        options: [
          'GPUs lack RAM.',
          'Floating-point rounding differences across CUDA/driver/hardware produce tiny numeric drift.',
          'SHA-256 only hashes strings.',
          'Tokens are encrypted.'
        ],
        correctIndex: 1,
        explanation: 'Small FP16 rounding differences change exact bits! Verifiers compare numeric tolerance (cosine similarity / KL divergence / top-k match) instead.'
      },
      {
        type: 'takeaways',
        title: 'Trust nothing you didn’t verify',
        bullets: [
          'Assume peers optimize profit unless caught by spot-checks.',
          'Compare activations/logits with tolerance, not brittle exact bits.',
          'Keep reputation scores tied to verified checks.'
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
    topicTag: 'Verification · Core',
    difficulty: 'Advanced',
    title: 'Spot-Checking & Reputation Scoring',
    readTimeMin: 3,
    baseLikes: 194,
    summary: 'Re-running 100% of requests destroys the point of P2P. Probabilistic spot-checking (re-executing 5–10% on a trusted verifier with seeded checks) catches cheaters economically.',
    objectives: [
      'Design a probabilistic spot-check hook comparing peer vs. trusted baseline.',
      'Use cosine similarity or top-k logit fingerprinting for numeric tolerance.',
      'Slash reputation and quarantine peers on verified mismatch.'
    ],
    prerequisites: ['Threat model of untrusted peers'],
    keyTerms: ['Spot-check', 'Cosine similarity', 'Logit fingerprint', 'Reputation'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you catch cheaters without re-running 100% of traffic?',
        subtitle: 'Probabilistic spot-checks, seeded verification, and reputation.',
        metric: { value: '5–10%', label: 'sample rate deters cheating when penalties exceed reward' }
      },
      {
        type: 'diagram',
        kicker: 'Verification loop',
        title: 'Sample → Re-run on Baseline → Compare',
        diagramId: 'p2p-verification',
        caption: 'Figure 1 · When a peer doesn’t know WHICH request is a test, cheating once risks slashing all earned reputation.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Why must a peer NOT be able to tell whether a request is a spot-check or a real user prompt?',
        options: [
          'Otherwise it cheats on real requests and behaves honestly only on test checks.',
          'Spot-checks use different GPUs.',
          'Real prompts have no tokens.',
          'DHT hides all headers.'
        ],
        correctIndex: 0,
        explanation: 'Unpredictable spot-checks force peers to run the real model faithfully on every request.'
      },
      {
        type: 'takeaways',
        title: 'Economics + math keep peers honest',
        bullets: [
          'Spot-check unpredictably against a trusted baseline node.',
          'Use tolerance metrics (cosine similarity / top-k overlap).',
          'Tie payout/routing priority directly to verified reputation.'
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
    topicTag: 'Abuse, Metering & Roadmap · Core',
    difficulty: 'Core',
    title: 'Sybil Defense, Metering & 4-Step Build Plan',
    readTimeMin: 3,
    baseLikes: 218,
    summary: 'Combine Sybil-resistant identity/metering (never trust self-reported FLOPs!) with your concrete 4-milestone local build order right on your 16 GB RAM / RTX 5060 (8 GB) laptop.',
    objectives: [
      'Apply Syllabus 1’s trust-boundary & rate-limiting rules to decentralized metering.',
      'Understand Sybil attacks (1 attacker spinning up 1,000 fake peer IDs).',
      'Execute Milestones M1 → M4 incrementally right on localhost.'
    ],
    prerequisites: ['All prior Phase 1–5 concepts'],
    keyTerms: ['Sybil resistance', 'Verified metering', 'Milestone M1–M4'],
    slides: [
      {
        type: 'cover',
        hook: 'How do you go from zero to a verified P2P inference prototype?',
        subtitle: 'Abuse metering + your 4-milestone RTX 5060 build roadmap.',
        metric: { value: 'M1 → M4', label: 'toy runner → 2-proc TCP → failover → spot-check' }
      },
      {
        type: 'diagram',
        kicker: 'Metering & Sybil',
        title: 'Never trust self-reported compute counts',
        diagramId: 'p2p-metering',
        caption: 'Figure 1 · Gate onboarding with Sybil defenses and count served tokens using verifier/router signed receipts.'
      },
      {
        type: 'diagram',
        kicker: 'Build order',
        title: 'Your exact 4-milestone local roadmap',
        diagramId: 'p2p-milestones',
        caption: 'Figure 2 · Build and measure every milestone on localhost BEFORE touching NAT traversal or open internet peers.'
      },
      {
        type: 'quiz',
        kicker: 'Quick check',
        question: 'Which milestone should you build FIRST on your RTX 5060 laptop?',
        options: [
          'Full Kademlia DHT + TURN relay cluster.',
          'Token-economy blockchain payouts.',
          'Local toy runner printing TTFT, decode tok/s, and KV cache growth.',
          'Cross-continent Tensor Parallelism.'
        ],
        correctIndex: 2,
        explanation: 'Always lock down single-node measurement first (TTFT, tok/s, KV growth) before adding network hops, failover, and verification.'
      },
      {
        type: 'takeaways',
        title: 'Ship milestone by milestone',
        bullets: [
          'M1: Single-node runner (measure TTFT, tok/s, KV VRAM).',
          'M2: 2-process localhost TCP/gRPC split (L0..N/2 → L N/2..N).',
          'M3: Registry/DHT + kill Proc B mid-stream failover test.',
          'M4: Random spot-check hook vs. trusted baseline node.'
        ]
      }
    ]
  }
];
