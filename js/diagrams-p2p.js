// ============================================================
// Annotated SVG Diagrams — Syllabus 2: P2P AI Inference (16)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 9, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11.5, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#0f766e') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="p2p-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 13, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#0f766e', dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#p2p-arr-${color.slice(1)})"/>`;

export const P2P_DIAGRAMS = {
  // Phase 1: Single-Node LLM Execution Foundations
  'p2p-forward-pass': () => wrap('End-to-End Decoder LLM Forward Pass', `
    ${['Text → BPE\nTokens', 'Embed +\nRMSNorm', 'GQA + RoPE\nAttention', 'SwiGLU\nMLP', 'Logits →\nSampling'].map((lbl, i) => {
      const x = 18 + i * 106;
      const lines = lbl.split('\n');
      const cols = ['#64748b', '#0284c7', '#6d28d9', '#d97706', '#059669'];
      const bgs = ['#f1f5f9', '#f0f9ff', '#f5f3ff', '#fffbeb', '#ecfdf5'];
      return `${box(x, 100, 92, 74, bgs[i], cols[i], 9)}
              ${txt(x + 46, 132, lines[0], 10, cols[i], 700)}
              ${txt(x + 46, 150, lines[1], 9.8, '#334155', 500)}
              ${i < 4 ? arrow(x + 92, 137, x + 105, 137, '#0f766e') : ''}`;
    }).join('')}
    ${box(224, 72, 214, 128, 'none', '#6d28d9', 12, 1.4)}
    ${txt(331, 64, 'Repeated × N layers (e.g., 32 layers)', 10, '#6d28d9', 700, 'middle', FONT_MONO)}
    ${txt(280, 232, 'Residual connections (+ x) wrap Attention & MLP inside every layer.', 10.2, '#334155', 600)}
    ${txt(280, 254, 'Sampling: temperature scales logits → top-k / top-p picks next token.', 10, '#5f5b52', 500, 'middle', FONT_MONO)}
  `, '#0f766e'),

  'p2p-prefill-decode': () => wrap('Prefill (Compute-Bound) vs. Decode (Bandwidth-Bound)', `
    ${box(28, 56, 240, 198, '#eef2ff', '#4338ca', 10)}
    ${txt(148, 82, 'PHASE A: PREFILL', 11, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(148, 106, 'Process full prompt in parallel', 10, '#4338ca', 600)}
    ${[0,1,2,3,4].map((i) => box(46 + i * 42, 124, 34, 36, '#6366f1', '#4338ca', 5)).join('')}
    ${txt(148, 184, 'High GPU ALU utilization', 9.8, '#1e1b4b', 600)}
    ${txt(148, 206, 'Determines: TTFT', 10.5, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(148, 228, '(Time to First Token)', 9.2, '#64748b', 500)}
    ${box(292, 56, 240, 198, '#fff7ed', '#d97706', 10)}
    ${txt(412, 82, 'PHASE B: DECODE', 11, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(412, 106, 'Emit 1 token per step (serial)', 10, '#b45309', 600)}
    ${[0,1,2].map((i) => `${box(336 + i * 56, 124, 36, 36, '#f59e0b', '#b45309', 5)}${i < 2 ? arrow(372 + i * 56, 142, 390 + i * 56, 142, '#d97706') : ''}`).join('')}
    ${txt(412, 184, 'Reads ALL weights every token!', 9.8, '#78350f', 700)}
    ${txt(412, 206, 'Determines: Tokens/sec', 10.5, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(412, 228, '(VRAM bandwidth bottleneck)', 9.2, '#64748b', 500)}
  `, '#d97706'),

  'p2p-kv-cache': () => wrap('KV Cache: Stop Recomputing History', `
    ${box(28, 60, 226, 184, '#fef2f2', '#dc2626', 10)}
    ${txt(141, 86, 'WITHOUT KV CACHE', 10.5, '#991b1b', 700, 'middle', FONT_MONO)}
    ${[1,2,3,4].map((n, i) => `<rect x="46" y="${108 + i * 28}" width="${n * 42}" height="18" rx="4" fill="#f87171"/>`).join('')}
    ${txt(141, 226, 'Recomputes all K, V → O(n²)', 9.8, '#7f1d1d', 600, 'middle', FONT_MONO)}
    ${box(306, 60, 226, 184, '#ecfdf5', '#059669', 10)}
    ${txt(419, 86, 'WITH KV CACHE', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${[1,2,3,4].map((n, i) => {
      const y = 108 + i * 28;
      return `${n > 1 ? `<rect x="324" y="${y}" width="${(n - 1) * 42}" height="18" rx="4" fill="#a7f3d0" stroke="#059669" stroke-dasharray="2 2"/>` : ''}
              <rect x="${324 + (n - 1) * 42}" y="${y}" width="38" height="18" rx="4" fill="#059669"/>`;
    }).join('')}
    ${txt(419, 226, 'Cached K,V + compute 1 new!', 9.8, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(280, 274, 'Trade-off: Decode speeds up drastically, but KV cache consumes VRAM linearly with context.', 10, '#5f5b52', 500)}
  `, '#059669'),

  'p2p-quantization': () => wrap('Weight Precision: VRAM Footprint for 7B Params', `
    ${[
      ['FP16 / BF16 (16-bit)', 14, 340, '#6d28d9'],
      ['INT8 / Q8_0 (8-bit)', 7, 170, '#0284c7'],
      ['INT4 / Q4_K_M (4-bit)', 4.1, 100, '#059669']
    ].map(([lbl, gb, w, col], i) => {
      const y = 68 + i * 56;
      return `${txt(36, y + 22, lbl, 10.5, '#1b1a17', 700, 'start', FONT_MONO)}
              <rect x="200" y="${y}" width="${w}" height="34" rx="7" fill="${col}"/>
              ${txt(208 + w, y + 22, `~${gb} GB`, 10.5, col, 700, 'start', FONT_MONO)}`;
    }).join('')}
    <line x1="395" y1="54" x2="395" y2="236" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>
    ${txt(395, 252, 'RTX 5060: 8 GB VRAM limit', 10, '#dc2626', 700, 'middle', FONT_MONO)}
    ${txt(280, 278, 'Q4_K_M fits 7B–8B models right inside 8 GB VRAM with minimal quality drop.', 10.2, '#5f5b52', 500)}
  `, '#059669'),

  // Phase 2: Systems Programming & Hardware Reality
  'p2p-memory-hierarchy': () => wrap('Memory Bandwidth Pyramid (RTX 5060 Class)', `
    ${box(170, 52, 220, 50, '#ede9fe', '#6d28d9', 10)}
    ${txt(280, 75, 'GPU VRAM (8 GB)', 11, '#4c1d95', 700)}
    ${txt(280, 92, '~400+ GB/s bandwidth', 9.5, '#5b21b6', 600, 'middle', FONT_MONO)}
    ${arrow(280, 102, 280, 128, '#dc2626')}
    ${txt(356, 118, 'PCIe bus (~32 GB/s)', 9.2, '#dc2626', 700, 'start', FONT_MONO)}
    ${box(112, 130, 336, 52, '#f0f9ff', '#0284c7', 10)}
    ${txt(280, 154, 'Host System RAM (16 GB)', 11, '#075985', 700)}
    ${txt(280, 171, '~40–80 GB/s (CPU offload bottleneck)', 9.5, '#0369a1', 600, 'middle', FONT_MONO)}
    ${arrow(280, 182, 280, 206, '#64748b')}
    ${box(54, 208, 452, 50, '#e2e8f0', '#475569', 10)}
    ${txt(280, 232, 'NVMe SSD Storage (~3–7 GB/s)', 11, '#1e293b', 700)}
    ${txt(280, 249, 'Model loading only — way too slow per token', 9.5, '#475569', 500, 'middle', FONT_MONO)}
  `, '#dc2626'),

  'p2p-rust-async': () => wrap('Zero-Copy Async Pipeline Node (Rust / Tokio)', `
    ${box(28, 78, 126, 120, '#eef2ff', '#4338ca', 10)}
    ${txt(91, 108, 'TCP Socket', 11, '#312e81', 700)}
    ${txt(91, 132, 'BytesMut', 9.8, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(91, 154, 'no GIL lock', 9.5, '#475569', 500)}
    ${arrow(154, 138, 194, 138, '#0f766e')}
    ${box(198, 78, 164, 120, '#ccfbf1', '#0f766e', 10)}
    ${txt(280, 108, 'Shared Buffer', 11, '#134e4a', 700)}
    ${txt(280, 132, 'Zero-copy slice', 9.8, '#0f766e', 600, 'middle', FONT_MONO)}
    ${txt(280, 154, '&[u8] → tensor view', 9.4, '#115e59', 500, 'middle', FONT_MONO)}
    ${arrow(362, 138, 402, 138, '#0f766e')}
    ${box(406, 78, 126, 120, '#fff7ed', '#d97706', 10)}
    ${txt(469, 108, 'CUDA Task', 11, '#92400e', 700)}
    ${txt(469, 132, 'spawn_blocking', 9.4, '#b45309', 600, 'middle', FONT_MONO)}
    ${txt(469, 154, 'async send next', 9.5, '#78350f', 500)}
    ${txt(280, 240, 'Never block the Tokio event loop with heavy GPU/CPU math—offload to worker threads.', 10, '#5f5b52', 500)}
  `, '#0f766e'),

  'p2p-runtimes': () => wrap('Anatomy of llama.cpp / mistral.rs Runtime', `
    ${box(40, 56, 480, 198, '#f1f5f9', '#475569', 12)}
    ${txt(280, 78, 'INFERENCE ENGINE INTERNALS', 10.5, '#334155', 700, 'middle', FONT_MONO)}
    ${box(60, 96, 132, 66, '#eef2ff', '#4338ca', 8)} ${txt(126, 124, 'GGUF Loader', 10.5, '#312e81', 700)} ${txt(126, 144, 'mmap weights', 9.2, '#4338ca', 500, 'middle', FONT_MONO)}
    ${box(214, 96, 132, 66, '#ccfbf1', '#0f766e', 8)} ${txt(280, 124, 'KV Pool', 10.5, '#134e4a', 700)} ${txt(280, 144, 'Pre-allocated ring', 9.2, '#0f766e', 500, 'middle', FONT_MONO)}
    ${box(368, 96, 132, 66, '#fff7ed', '#d97706', 8)} ${txt(434, 124, 'Scheduler', 10.5, '#92400e', 700)} ${txt(434, 144, 'Token batching', 9.2, '#b45309', 500, 'middle', FONT_MONO)}
    ${box(60, 178, 440, 56, '#1e1b4b', '#4338ca', 8)}
    ${txt(280, 203, 'Compute Backend Kernels', 11, '#fff', 700)}
    ${txt(280, 221, 'CUDA / Tensor Cores   ·   Metal   ·   CPU AVX2/AVX-512', 9.8, '#c7d2fe', 500, 'middle', FONT_MONO)}
  `, '#4338ca'),

  // Phase 3: Model Partitioning & Distributed Inference
  'p2p-pp-vs-tp': () => wrap('Pipeline Parallelism vs. Tensor Parallelism', `
    ${box(28, 56, 240, 198, '#ecfdf5', '#059669', 10)}
    ${txt(148, 80, 'PIPELINE (Consumer P2P ✓)', 10.2, '#065f46', 700, 'middle', FONT_MONO)}
    ${box(46, 102, 82, 56, '#fff', '#059669', 7)} ${txt(87, 128, 'Node A', 10, '#065f46', 700)} ${txt(87, 144, 'L0..L15', 9.2, '#047857', 600, 'middle', FONT_MONO)}
    ${arrow(128, 130, 166, 130, '#059669')}
    ${box(170, 102, 82, 56, '#fff', '#059669', 7)} ${txt(211, 128, 'Node B', 10, '#065f46', 700)} ${txt(211, 144, 'L16..L31', 9.2, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(148, 188, '1 activation send / hop', 9.8, '#065f46', 600)}
    ${txt(148, 210, 'Fits internet bandwidth!', 9.8, '#047857', 700)}
    ${box(292, 56, 240, 198, '#fef2f2', '#dc2626', 10)}
    ${txt(412, 80, 'TENSOR (Datacenter Only)', 10.2, '#991b1b', 700, 'middle', FONT_MONO)}
    ${box(310, 102, 82, 56, '#fff', '#dc2626', 7)} ${txt(351, 128, 'GPU 0', 10, '#991b1b', 700)} ${txt(351, 144, 'Half Mat', 9.2, '#7f1d1d', 500, 'middle', FONT_MONO)}
    ${box(434, 102, 82, 56, '#fff', '#dc2626', 7)} ${txt(475, 128, 'GPU 1', 10, '#991b1b', 700)} ${txt(475, 144, 'Half Mat', 9.2, '#7f1d1d', 500, 'middle', FONT_MONO)}
    <line x1="392" y1="122" x2="434" y2="122" stroke="#dc2626" stroke-width="2"/>
    <line x1="392" y1="138" x2="434" y2="138" stroke="#dc2626" stroke-width="2"/>
    ${txt(412, 188, '2× All-Reduce per layer!', 9.8, '#991b1b', 600)}
    ${txt(412, 210, 'Needs NVLink (~900 GB/s)', 9.8, '#7f1d1d', 700)}
  `, '#059669'),

  'p2p-activations': () => wrap('Activation Transfer Size Over LAN vs. WAN', `
    ${box(34, 72, 134, 76, '#eef2ff', '#4338ca', 10)}
    ${txt(101, 104, 'FP16 Hidden State', 10, '#312e81', 700)}
    ${txt(101, 126, '1 × 4096 × 2B = 8 KB', 9.4, '#4338ca', 600, 'middle', FONT_MONO)}
    ${arrow(168, 110, 210, 110, '#0f766e')}
    ${box(214, 72, 132, 76, '#fff7ed', '#d97706', 10)}
    ${txt(280, 104, 'Compress (INT8)', 10, '#92400e', 700)}
    ${txt(280, 126, '~4 KB payload', 9.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${arrow(346, 110, 388, 110, '#0f766e')}
    ${box(392, 72, 134, 76, '#ecfdf5', '#059669', 10)}
    ${txt(459, 104, 'WAN Latency', 10, '#065f46', 700)}
    ${txt(459, 126, '~30–80 ms / hop', 9.5, '#047857', 700, 'middle', FONT_MONO)}
    ${box(50, 180, 460, 74, '#f1f5f9', '#64748b', 9)}
    ${txt(280, 206, 'Prefill (1000 tokens) = 8 MB FP16  ·  Decode (1 token) = 8 KB FP16', 10, '#1e293b', 700, 'middle', FONT_MONO)}
    ${txt(280, 232, 'In WAN P2P, round-trip PING latency often beats payload transfer time!', 10.2, '#5f5b52', 500)}
  `, '#0f766e'),

  'p2p-scheduling': () => wrap('Continuous Batching & Capability Routing', `
    ${txt(150, 56, 'Static vs. Continuous Batching', 10.5, '#334155', 700)}
    ${box(34, 74, 240, 174, '#fff', '#cbd5e1', 9)}
    ${txt(154, 96, 'Req A [████████░░] done', 9.2, '#059669', 600, 'middle', FONT_MONO)}
    ${txt(154, 124, 'Req B [███]  → free slot!', 9.2, '#0284c7', 700, 'middle', FONT_MONO)}
    ${txt(154, 152, 'Req D       [███████] joins', 9.2, '#6d28d9', 700, 'middle', FONT_MONO)}
    ${txt(154, 188, 'No waiting for slowest', 9.8, '#065f46', 600)}
    ${txt(154, 206, 'request in the batch ↑', 9.8, '#065f46', 600)}
    ${box(296, 74, 234, 174, '#eef2ff', '#4338ca', 9)}
    ${txt(413, 98, 'Router Score Function', 10.5, '#312e81', 700)}
    ${txt(314, 130, '✓ Free VRAM >= shard', 9.8, '#1e1b4b', 600, 'start')}
    ${txt(314, 156, '✓ Lowest RTT ping', 9.8, '#1e1b4b', 600, 'start')}
    ${txt(314, 182, '✓ Shortest queue depth', 9.8, '#1e1b4b', 600, 'start')}
    ${txt(314, 208, '✓ High uptime score', 9.8, '#059669', 700, 'start')}
  `, '#4338ca'),

  // Phase 4: P2P Networking & Fault Tolerance
  'p2p-dht': () => wrap('DHT (Kademlia) + Gossip Shard Discovery', `
    <circle cx="280" cy="146" r="88" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>
    ${[
      [280, 58, 'Peer A\nL0–L7'],
      [364, 118, 'Peer B\nL8–L15'],
      [332, 218, 'Peer C\nL16–L23'],
      [228, 218, 'Peer D\nL24–L31'],
      [196, 118, 'Peer E\nL8–L15']
    ].map(([cx, cy, lbl], i) => {
      const [a, b] = lbl.split('\n');
      return `<circle cx="${cx}" cy="${cy}" r="32" fill="${i === 1 || i === 4 ? '#ccfbf1' : '#eef2ff'}" stroke="${i === 1 || i === 4 ? '#0f766e' : '#4338ca'}" stroke-width="1.8"/>
              ${txt(cx, cy - 3, a, 9.5, '#1b1a17', 700)}
              ${txt(cx, cy + 11, b, 8.8, '#0f766e', 600, 'middle', FONT_MONO)}`;
    }).join('')}
    ${txt(280, 146, 'XOR Lookup', 10, '#0f766e', 700, 'middle', FONT_MONO)}
    ${txt(280, 160, 'O(log N) hops', 9, '#5f5b52', 500, 'middle', FONT_MONO)}
    ${txt(280, 278, 'Peers advertise layer ranges + free VRAM via DHT records & gossip heartbeats.', 10.2, '#5f5b52', 500)}
  `, '#0f766e'),

  'p2p-nat': () => wrap('NAT Traversal: STUN, Hole Punch & TURN Relay', `
    ${box(28, 128, 114, 62, '#eef2ff', '#4338ca', 9)} ${txt(85, 155, 'Peer A', 11, '#312e81', 700)} ${txt(85, 173, 'Behind Home NAT', 8.8, '#4338ca', 500)}
    ${box(418, 128, 114, 62, '#eef2ff', '#4338ca', 9)} ${txt(475, 155, 'Peer B', 11, '#312e81', 700)} ${txt(475, 173, 'Behind Home NAT', 8.8, '#4338ca', 500)}
    ${box(220, 48, 120, 48, '#ccfbf1', '#0f766e', 9)} ${txt(280, 70, '1. STUN Server', 10, '#134e4a', 700)} ${txt(280, 86, 'Discovers public IP', 8.6, '#0f766e', 500)}
    ${arrow(142, 142, 220, 80, '#0f766e', '4 3')}
    ${arrow(418, 142, 340, 80, '#0f766e', '4 3')}
    ${arrow(142, 159, 416, 159, '#059669')}
    ${txt(280, 150, '2. Direct UDP Hole Punch (fastest)', 9.6, '#065f46', 700)}
    ${box(206, 208, 148, 48, '#fff7ed', '#d97706', 9)} ${txt(280, 230, '3. TURN Relay Fallback', 10, '#92400e', 700)} ${txt(280, 246, 'Symmetric NAT → extra hop', 8.6, '#b45309', 500)}
    ${arrow(120, 190, 206, 230, '#d97706', '4 3')}
    ${arrow(440, 190, 354, 230, '#d97706', '4 3')}
  `, '#059669'),

  'p2p-churn': () => wrap('Mid-Stream Peer Drop & Replica Failover', `
    ${box(28, 96, 108, 60, '#eef2ff', '#4338ca', 9)} ${txt(82, 122, 'Peer A', 10.5, '#312e81', 700)} ${txt(82, 140, 'L0..L15', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${arrow(136, 118, 206, 86, '#dc2626', '4 3')}
    ${box(210, 56, 134, 56, '#fef2f2', '#dc2626', 9)} ${txt(277, 81, 'Peer B (DROPPED)', 10, '#991b1b', 700)} ${txt(277, 98, 'Heartbeat timeout ×', 8.8, '#dc2626', 600)}
    ${arrow(136, 138, 206, 178, '#059669')}
    ${box(210, 156, 134, 58, '#ecfdf5', '#059669', 9)} ${txt(277, 181, 'Replica B′', 10.5, '#065f46', 700)} ${txt(277, 199, 'L16..L31 backup', 9, '#047857', 600, 'middle', FONT_MONO)}
    ${arrow(344, 185, 408, 136, '#059669')}
    ${box(412, 96, 118, 60, '#f0f9ff', '#0284c7', 9)} ${txt(471, 122, 'Replay Prompt', 10, '#075985', 700)} ${txt(471, 140, 'Rebuild KV cache', 9, '#0369a1', 500)}
    ${txt(280, 260, 'Stateless failover: replay tokens to B′. Stateful: checkpoint KV cache externally.', 10, '#5f5b52', 500)}
  `, '#059669'),

  // Phase 5: Verification, Security & Incentives
  'p2p-untrusted': () => wrap('Why Untrusted Peers Might Cheat', `
    ${[
      ['Lazy Skipping', 'Skip layers 8–24, return fake vector to save GPU power', '#dc2626', '#fef2f2'],
      ['Model Downgrade', 'Claim 70B model, secretly serve cheap 1B model', '#d97706', '#fffbeb'],
      ['Garbage / Poison', 'Inject wrong logits to corrupt answers or DoS', '#be123c', '#fff1f2'],
      ['Self-Report Inflation', 'Claim 10,000 tokens served when only 500 ran', '#6d28d9', '#f5f3ff']
    ].map(([t, d, col, bg], i) => {
      const y = 52 + i * 54;
      return `${box(36, y, 488, 44, bg, col, 8)}
              ${txt(56, y + 20, t, 10.5, col, 700, 'start')}
              ${txt(56, y + 35, d, 9.5, '#334155', 500, 'start')}`;
    }).join('')}
    ${txt(280, 282, 'Rule: Never pay or trust raw output from an unverified peer.', 10.2, '#5f5b52', 600)}
  `, '#dc2626'),

  'p2p-verification': () => wrap('Probabilistic Spot-Check Verification', `
    ${box(28, 92, 114, 68, '#eef2ff', '#4338ca', 9)} ${txt(85, 122, 'Task + Seed', 10.5, '#312e81', 700)} ${txt(85, 142, '10% sampled', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${arrow(142, 116, 188, 86, '#0f766e')}
    ${arrow(142, 138, 188, 168, '#0f766e')}
    ${box(192, 54, 152, 56, '#fff', '#475569', 9)} ${txt(268, 79, 'Untrusted Peer Output', 10, '#1e293b', 700)} ${txt(268, 96, 'logit hash = 0x8f2a', 9, '#475569', 600, 'middle', FONT_MONO)}
    ${box(192, 144, 152, 56, '#ccfbf1', '#0f766e', 9)} ${txt(268, 169, 'Trusted Verifier Re-run', 10, '#134e4a', 700)} ${txt(268, 186, 'logit hash = 0x8f2a', 9, '#0f766e', 600, 'middle', FONT_MONO)}
    ${arrow(344, 82, 392, 118, '#0f766e')}
    ${arrow(344, 172, 392, 136, '#0f766e')}
    ${box(396, 92, 134, 68, '#ecfdf5', '#059669', 9)} ${txt(463, 119, 'Compare', 11, '#065f46', 700)} ${txt(463, 138, 'Cosine sim ≥ 0.99?', 9.2, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(280, 240, 'Mismatch → slash reputation score & blacklist peer immediately.', 10.2, '#991b1b', 600)}
    ${txt(280, 262, 'Re-checking 5–10% of requests deters cheating while keeping cost low.', 10, '#5f5b52', 500)}
  `, '#0f766e'),

  'p2p-metering': () => wrap('Abuse Resistance & Verified Metering', `
    ${box(32, 62, 152, 154, '#eef2ff', '#4338ca', 10)}
    ${txt(108, 88, 'Sybil Defense', 10.5, '#312e81', 700)}
    ${txt(108, 118, 'Stake / deposit', 9.8, '#334155', 500)}
    ${txt(108, 142, 'Hardware proof', 9.8, '#334155', 500)}
    ${txt(108, 166, 'Slow reputation', 9.8, '#334155', 500)}
    ${txt(108, 190, 'ramp-up', 9.8, '#4338ca', 600)}
    ${arrow(184, 139, 206, 139, '#0f766e')}
    ${box(210, 62, 152, 154, '#ccfbf1', '#0f766e', 10)}
    ${txt(286, 88, 'Verified Metering', 10.5, '#134e4a', 700)}
    ${txt(286, 118, 'Router logs tokens', 9.8, '#115e59', 600)}
    ${txt(286, 142, 'Signed receipts', 9.8, '#115e59', 600)}
    ${txt(286, 166, 'No self-reported', 9.8, '#b91c1c', 600)}
    ${txt(286, 190, 'FLOP counts!', 9.8, '#b91c1c', 600)}
    ${arrow(362, 139, 384, 139, '#0f766e')}
    ${box(388, 62, 144, 154, '#ecfdf5', '#059669', 10)}
    ${txt(460, 88, 'Credits / Limits', 10.5, '#065f46', 700)}
    ${txt(460, 118, 'Per-key quotas', 9.8, '#047857', 600)}
    ${txt(460, 142, '429 throttle', 9.8, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(460, 166, 'Payout escrow', 9.8, '#047857', 600)}
    ${txt(460, 190, 'after challenge', 9.8, '#047857', 600)}
    ${txt(280, 256, 'Metering must live with a verifier or mutually signed receipt—never the miner alone.', 10, '#5f5b52', 500)}
  `, '#0f766e'),

  // Bonus Milestone Map diagram (attached to last P2P card / optional)
  'p2p-milestones': () => wrap('4-Milestone Local Build Order (RTX 5060)', `
    ${[
      ['M1', 'Toy Runner', 'Print TTFT, tok/s & KV size'],
      ['M2', '2-Process Split', 'TCP/gRPC L0..N/2 → L N/2..N'],
      ['M3', 'Failover + DHT', 'Kill Proc B → reroute to B′'],
      ['M4', 'Spot-Check', 'Verify vs. trusted baseline']
    ].map(([m, t, d], i) => {
      const y = 50 + i * 56;
      const col = ['#4338ca', '#0284c7', '#0f766e', '#059669'][i];
      return `<circle cx="72" cy="${y + 22}" r="20" fill="${col}"/>
              ${txt(72, y + 27, m, 11, '#fff', 700, 'middle', FONT_MONO)}
              ${i < 3 ? `<line x1="72" y1="${y + 42}" x2="72" y2="${y + 58}" stroke="${col}" stroke-width="2"/>` : ''}
              ${box(112, y + 2, 412, 40, '#fff', '#e5dfd3', 8)}
              ${txt(130, y + 26, t, 11, col, 700, 'start')}
              ${txt(506, y + 26, d, 10, '#475569', 500, 'end', FONT_MONO)}`;
    }).join('')}
  `, '#059669')
};
