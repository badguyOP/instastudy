// ============================================================
// InstaStudy Simulators: P2P AI Inference (7) + Big-Co SQL (6)
// Pure vanilla ES module, zero dependencies, mobile-safe UI.
// ============================================================

export const SIMS_MAP = {
  'p2p-1-1': { simId: 'sim-sampling',       title: 'Try it: Token Sampling (Temp / Top-k / Top-p)' },
  'p2p-1-2': { simId: 'sim-prefill-decode', title: 'Try it: Prefill (TTFT) vs. Decode Speed' },
  'p2p-1-4': { simId: 'sim-quant',          title: 'Try it: Quantization & RTX 5060 8 GB Fit' },
  'p2p-2-1': { simId: 'sim-offload',        title: 'Try it: GPU vs. CPU Layer Offloading' },
  'p2p-3-2': { simId: 'sim-act-compress',   title: 'Try it: Activation Compression per Hop' },
  'p2p-4-1': { simId: 'sim-dht-hops',       title: 'Try it: Kademlia DHT O(log N) Hops' },
  'p2p-5-2': { simId: 'sim-spotcheck',      title: 'Try it: Spot-Check Verification Game' },
  'sql-1':   { simId: 'sim-sql-order',      title: 'Try it: SQL Execution Order Stepper' },
  'sql-2':   { simId: 'sim-sql-null',       title: 'Try it: 3-Valued NULL Logic Tester' },
  'sql-5':   { simId: 'sim-sql-join',       title: 'Try it: Join Types, Fan-Out & ON vs. WHERE' },
  'sql-6':   { simId: 'sim-sql-notin',      title: 'Try it: NOT IN + NULL Trap vs. NOT EXISTS' },
  'sql-12':  { simId: 'sim-sql-rank',       title: 'Try it: ROW_NUMBER vs. RANK vs. DENSE_RANK' },
  'sql-17':  { simId: 'sim-sql-sarg',       title: 'Try it: SARGable Date Filter & Pruning' }
};

export const SIMS_PDF = {
  'sim-sampling':       'Interactive lab: tune Temperature, Top-k and Top-p across 4 candidate tokens to inspect softmax distribution & entropy.',
  'sim-prefill-decode': 'Interactive lab: vary prompt/output tokens, compute TFLOP/s and VRAM GB/s to measure TTFT, decode tok/s and bottleneck.',
  'sim-quant':          'Interactive lab: pick model size (3B-70B) and FP16/BF16/INT8/Q4/Q2 to check weight GB, RTX 5060 8 GB fit and perplexity hit.',
  'sim-offload':        'Interactive lab: slide layers kept on GPU VRAM vs CPU RAM across PCIe Gen3-5 to see transfer penalty & tok/s cliff.',
  'sim-act-compress':   'Interactive lab: compare FP16/INT8/FP8/sparse activations across hidden dim, batch and LAN vs WAN Mbps for MB/hop & ms.',
  'sim-dht-hops':       'Interactive lab: scale network peers (16-1M) and k-bucket size to contrast Kademlia O(log N) hops vs O(N) broadcast.',
  'sim-spotcheck':      'Interactive lab: adjust cheat rate %, spot-check % and query count N to see detection odds & escaped bad tokens.',
  'sim-sql-order':      'Interactive lab: step Prev/Next through FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.',
  'sim-sql-null':       'Interactive lab: test =, !=, IS NULL and IS DISTINCT FROM with NULL operands to inspect 3-valued TRUE/FALSE/UNKNOWN & WHERE fate.',
  'sim-sql-join':       'Interactive lab: compare INNER/LEFT/FULL/CROSS joins, right-table dupes (1-4x) and ON vs WHERE filtering for fan-out traps.',
  'sim-sql-notin':      'Interactive lab: toggle NULL in the subquery and compare NOT IN vs NOT EXISTS across 5 rows to catch the silent 0-row trap.',
  'sim-sql-rank':       'Interactive lab: flip the 3rd score between tied vs lower and toggle a tie-breaker to view live ROW_NUMBER / RANK / DENSE_RANK.',
  'sim-sql-sarg':       'Interactive lab: toggle DATE(created_at) wrapper vs bare >= / < range across daily partitions to compare seek vs full scan ms.'
};

const slider = (key, label, min, max, step, val, unit = '') => `
  <label class="sim-slider-row">
    <span class="sim-label">${label}</span>
    <input type="range" data-sim-input="${key}" min="${min}" max="${max}" step="${step}" value="${val}" />
    <span class="sim-val" data-sim-val="${key}">${val}${unit}</span>
  </label>`;

const SQL_STEPS = [
  { name: 'FROM / JOIN', rows: 10000, alias: 'Table only',   sql: 'FROM orders o JOIN users u ON o.user_id = u.id', note: 'Loads & joins base tables. SELECT alias "total" does NOT exist yet.' },
  { name: 'WHERE',       rows: 2400,  alias: 'Table only',   sql: "WHERE o.status = 'paid' AND o.created_at >= '2025-01-01'", note: 'Filters raw rows before grouping. Using "total" here throws ERROR!' },
  { name: 'GROUP BY',    rows: 480,   alias: 'Table only',   sql: 'GROUP BY o.user_id', note: 'Collapses 2,400 paid rows into 480 per-user buckets.' },
  { name: 'HAVING',      rows: 120,   alias: 'Aggregates',   sql: 'HAVING SUM(o.amount) > 500', note: 'Filters grouped buckets (post-aggregation); drops 360 small accounts.' },
  { name: 'SELECT',      rows: 120,   alias: 'Created! ✓',   sql: 'SELECT o.user_id, SUM(o.amount) AS total', note: 'Computes columns & finally creates alias "total"!' },
  { name: 'DISTINCT',    rows: 114,   alias: 'Visible ✓',    sql: 'SELECT DISTINCT o.user_id, total', note: 'Removes 6 duplicate projected rows after SELECT.' },
  { name: 'ORDER BY',    rows: 114,   alias: 'Visible ✓',    sql: 'ORDER BY total DESC', note: 'Sorts 114 rows — alias "total" IS valid here!' },
  { name: 'LIMIT',       rows: 10,    alias: 'Visible ✓',    sql: 'LIMIT 10', note: 'Returns only the top 10 rows to the client.' }
];

const SAMPLE_TOKENS = [
  { key: 't0', word: '"city"',  logit: 3.4 },
  { key: 't1', word: '"town"',  logit: 2.4 },
  { key: 't2', word: '"coast"', logit: 1.6 },
  { key: 't3', word: '"mars"',  logit: 0.4 }
];

const QUANT_META = {
  fp16: { bpp: 2.00, label: 'FP16',   ppl: 0.0 },
  bf16: { bpp: 2.00, label: 'BF16',   ppl: 0.02 },
  int8: { bpp: 1.05, label: 'INT8',   ppl: 0.3 },
  q4:   { bpp: 0.60, label: 'Q4_K_M', ppl: 1.8 },
  q2:   { bpp: 0.33, label: 'Q2_K',   ppl: 18.0 }
};

const fmtPeers = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);
const fmtNum = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1000 ? `${Math.round(n).toLocaleString()}` : String(n);

export function renderSim(simId, cardId) {
  switch (simId) {
    case 'sim-sampling':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Top Token</small><strong data-out="top">70%</strong></div>
          <div class="sim-kpi"><small>Active Pool</small><strong data-out="kept">3 / 4</strong></div>
          <div class="sim-kpi"><small>Entropy</small><strong data-out="ent">1.08 b</strong></div>
        </div>
        <div class="sim-bars">
          ${SAMPLE_TOKENS.map((t) => `<div class="sim-bar-row"><span>${t.word}</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="${t.key}" style="width:25%"></div></div><span class="sim-mini" data-out="${t.key}">25%</span></div>`).join('')}
        </div>
        <div class="sim-controls">
          ${slider('temp', 'Temperature', 0.1, 2.0, 0.1, 0.7, '')}
          ${slider('topk', 'Top-k Cap', 1, 4, 1, 4, '')}
          ${slider('topp', 'Top-p (Nuc.)', 0.2, 1.0, 0.05, 0.9, '')}
        </div>
        <div class="sim-status ok" data-out="note">Balanced sampling: likely picks "city" with occasional variety.</div>`;

    case 'sim-prefill-decode':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>TTFT</small><strong data-out="ttft">655 ms</strong></div>
          <div class="sim-kpi accent"><small>Decode</small><strong data-out="tps">70 tok/s</strong></div>
          <div class="sim-kpi"><small>Total</small><strong data-out="tot">4.3 s</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Prefill</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="pre" style="width:15%"></div></div><span class="sim-mini" data-out="prePct">15%</span></div>
          <div class="sim-bar-row"><span>Decode</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="dec" style="width:85%"></div></div><span class="sim-mini" data-out="decPct">85%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('prompt', 'Prompt (tok)', 128, 8192, 128, 1024, '')}
          ${slider('out', 'Output (tok)', 32, 1024, 32, 256, '')}
          ${slider('tflops', 'Compute', 5, 80, 5, 25, ' TF')}
          ${slider('bw', 'VRAM BW', 100, 1000, 20, 448, ' GB/s')}
        </div>
        <div class="sim-status warn" data-out="note">BW-BOUND decode (8B Q4 · 4.8 GB read/token). Faster VRAM raises tok/s.</div>`;

    case 'sim-quant':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Weights</small><strong data-out="wt">4.80 GB</strong></div>
          <div class="sim-kpi accent"><small>RTX 5060</small><strong data-out="fit">FITS ✓</strong></div>
          <div class="sim-kpi"><small>PPL Hit</small><strong data-out="ppl">+1.8%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>8 GB cap</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="vram" style="width:60%"></div></div><span class="sim-mini" data-out="pct">60%</span></div>
          <div class="sim-bar-row"><span>Quality</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="qual" style="width:94%"></div></div><span class="sim-mini" data-out="qtxt">98%</span></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Model:
              <select data-sim-select="params" class="sim-select">
                <option value="3">3B</option>
                <option value="7">7B</option>
                <option value="8" selected>8B</option>
                <option value="14">14B</option>
                <option value="32">32B</option>
                <option value="70">70B</option>
              </select>
            </label>
            <label>Format:
              <select data-sim-select="fmt" class="sim-select">
                <option value="fp16">FP16 (16b)</option>
                <option value="bf16">BF16 (16b)</option>
                <option value="int8">INT8 (8b)</option>
                <option value="q4" selected>Q4_K_M (4.8b)</option>
                <option value="q2">Q2_K (2.6b)</option>
              </select>
            </label>
          </div>
        </div>
        <div class="sim-status ok" data-out="note">3.20 GB left on 8 GB RTX 5060 for KV cache + CUDA scratch.</div>`;

    case 'sim-offload':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>PCIe Pen.</small><strong data-out="pen">6.7 ms</strong></div>
          <div class="sim-kpi accent"><small>Est. Speed</small><strong data-out="tps">6.1 tok/s</strong></div>
          <div class="sim-kpi"><small>GPU Split</small><strong data-out="split">24 / 32</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>GPU work</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="gtime" style="width:11%"></div></div><span class="sim-mini" data-out="gpct">11%</span></div>
          <div class="sim-bar-row"><span>CPU+PCIe</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="ctime" style="width:89%"></div></div><span class="sim-mini" data-out="cpct">89%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('layers', 'Total Layers', 16, 64, 4, 32, ' L')}
          ${slider('gpu', 'On GPU VRAM', 0, 64, 1, 24, ' L')}
          <div class="sim-toggle-row">
            <label>Bus:
              <select data-sim-select="pcie" class="sim-select">
                <option value="12">PCIe 3.0 (12 GB/s)</option>
                <option value="24" selected>PCIe 4.0 (24 GB/s)</option>
                <option value="48">PCIe 5.0 (48 GB/s)</option>
              </select>
            </label>
          </div>
        </div>
        <div class="sim-status bad" data-out="note">CPU bottleneck! Offloading 8 layers cuts speed dramatically.</div>`;

    case 'sim-act-compress':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>MB / Hop</small><strong data-out="mb">2.10 MB</strong></div>
          <div class="sim-kpi accent"><small>Hop Time</small><strong data-out="ms">364 ms</strong></div>
          <div class="sim-kpi"><small>Size Cut</small><strong data-out="cut">50%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>vs FP16</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="sz" style="width:50%"></div></div><span class="sim-mini" data-out="szPct">50%</span></div>
          <div class="sim-bar-row"><span>RTT share</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="rtt" style="width:8%"></div></div><span class="sim-mini" data-out="rttPct">8%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('batch', 'Batch (B)', 1, 16, 1, 4, '')}
          <div class="sim-toggle-row">
            <label>Dim:
              <select data-sim-select="dim" class="sim-select">
                <option value="2048">2048</option>
                <option value="4096" selected>4096</option>
                <option value="5120">5120</option>
                <option value="8192">8192</option>
              </select>
            </label>
            <label>Pack:
              <select data-sim-select="prec" class="sim-select">
                <option value="fp16">FP16 (1×)</option>
                <option value="int8" selected>INT8 (0.5×)</option>
                <option value="fp8">FP8 (0.5×)</option>
                <option value="sparse">Sparse (0.12×)</option>
              </select>
            </label>
          </div>
          <div class="sim-toggle-row">
            <label>Link:
              <select data-sim-select="net" class="sim-select">
                <option value="1000">LAN (1000 Mbps)</option>
                <option value="250">Fiber (250 Mbps)</option>
                <option value="50" selected>WAN (50 Mbps)</option>
                <option value="15">Slow (15 Mbps)</option>
              </select>
            </label>
          </div>
        </div>
        <div class="sim-status warn" data-out="note">Seq=128 microbatch: bandwidth dominates hop time on WAN.</div>`;

    case 'sim-dht-hops':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Avg Hops</small><strong data-out="hops">2.5 hops</strong></div>
          <div class="sim-kpi"><small>Broadcast</small><strong data-out="bcast">1,023</strong></div>
          <div class="sim-kpi"><small>Msgs Cut</small><strong data-out="saved">99.2%</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>DHT logN</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="dht" style="width:12%"></div></div><span class="sim-mini" data-out="dmsgs">8</span></div>
          <div class="sim-bar-row"><span>Flood N</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="flood" style="width:100%"></div></div><span class="sim-mini" data-out="fmsgs">1k</span></div>
        </div>
        <div class="sim-controls">
          ${slider('pow', 'Peers (2^x)', 4, 20, 1, 10, '')}
          ${slider('kb', 'k-bucket', 4, 32, 2, 16, ' k')}
        </div>
        <div class="sim-status ok" data-out="note">1,024 peers: ~2.5 Kademlia hops (~8 queries) vs 1,023 broadcast!</div>`;

    case 'sim-spotcheck':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Catch Odds</small><strong data-out="odds">53%</strong></div>
          <div class="sim-kpi"><small>Bad Escaped</small><strong data-out="esc">4.3 q</strong></div>
          <div class="sim-kpi"><small>Total Cheats</small><strong data-out="tot">5.0 q</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Detected</span><div class="sim-bar-track"><div class="sim-bar-fill amber" data-bar="det" style="width:53%"></div></div><span class="sim-mini" data-out="detPct">53%</span></div>
          <div class="sim-bar-row"><span>Unchecked</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="miss" style="width:85%"></div></div><span class="sim-mini" data-out="missPct">85%</span></div>
        </div>
        <div class="sim-controls">
          ${slider('cheat', 'Cheat Rate', 1, 50, 1, 10, '%')}
          ${slider('check', 'Spot-Check', 1, 50, 1, 15, '%')}
          ${slider('queries', 'Queries (N)', 5, 200, 5, 50, ' q')}
        </div>
        <div class="sim-status bad" data-out="note">Only 53% chance of catching a cheater in 50 queries! Raise checks.</div>`;

    case 'sim-sql-order':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Step</small><strong data-out="step">1 / 8</strong></div>
          <div class="sim-kpi"><small>Rows Left</small><strong data-out="rows">10,000</strong></div>
          <div class="sim-kpi"><small>Alias "total"</small><strong data-out="alias">Table only</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Rows %</span><div class="sim-bar-track"><div class="sim-bar-fill teal" data-bar="rows" style="width:100%"></div></div><span class="sim-mini" data-out="rpct">100%</span></div>
        </div>
        <div class="sim-status" data-out="clause" style="font-family:var(--font-mono);font-size:10.5px;">1. FROM orders o JOIN users u ON o.user_id = u.id</div>
        <div class="sim-btn-row">
          <button type="button" class="sim-btn" data-sim-btn="sql-prev">← Prev</button>
          <button type="button" class="sim-btn primary" data-sim-btn="sql-next">Next →</button>
        </div>
        <div class="sim-status warn" data-out="note">Loads &amp; joins base tables. SELECT alias "total" does NOT exist yet.</div>`;

    case 'sim-sql-null':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Expression</small><strong data-out="expr">NULL = NULL</strong></div>
          <div class="sim-kpi accent"><small>3-Value</small><strong data-out="val">UNKNOWN</strong></div>
          <div class="sim-kpi"><small>WHERE Row</small><strong data-out="where">DROPPED</strong></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>L:
              <select data-sim-select="left" class="sim-select">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="NULL" selected>NULL</option>
              </select>
            </label>
            <label>Op:
              <select data-sim-select="op" class="sim-select">
                <option value="=" selected>=</option>
                <option value="!=">!=</option>
                <option value="IS NULL">IS NULL</option>
                <option value="IS DISTINCT FROM">IS DISTINCT FROM</option>
              </select>
            </label>
            <label>R:
              <select data-sim-select="right" class="sim-select">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="NULL" selected>NULL</option>
              </select>
            </label>
          </div>
        </div>
        <div class="sim-status bad" data-out="note">SQL trap! NULL = NULL evaluates to UNKNOWN, so WHERE drops the row.</div>`;

    case 'sim-sql-join':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Rows Out</small><strong data-out="rows">3</strong></div>
          <div class="sim-kpi"><small>Fan-Out</small><strong data-out="fan">1.0×</strong></div>
          <div class="sim-kpi"><small>Alert</small><strong data-out="alert">CLEAN ✓</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>vs 4 L-rows</span><div class="sim-bar-track"><div class="sim-bar-fill green" data-bar="fan" style="width:25%"></div></div><span class="sim-mini" data-out="rpct">3</span></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Join:
              <select data-sim-select="jtype" class="sim-select">
                <option value="INNER" selected>INNER</option>
                <option value="LEFT">LEFT</option>
                <option value="FULL">FULL</option>
                <option value="CROSS">CROSS</option>
              </select>
            </label>
            <label>Filter:
              <select data-sim-select="filter" class="sim-select">
                <option value="none">None</option>
                <option value="on" selected>In ON</option>
                <option value="where">In WHERE</option>
              </select>
            </label>
          </div>
          ${slider('dupes', 'R Dupes/Key', 1, 4, 1, 1, '×')}
        </div>
        <div class="sim-status ok" data-out="note">4 left rows (3 match, 1 unmatched). Clean 1:1 join!</div>`;

    case 'sim-sql-notin':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi accent"><small>Rows Out</small><strong data-out="rows">0 / 5</strong></div>
          <div class="sim-kpi"><small>Expected</small><strong data-out="exp">3 / 5</strong></div>
          <div class="sim-kpi"><small>Verdict</small><strong data-out="verdict">TRAP ×</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Returned</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="ret" style="width:2%"></div></div><span class="sim-mini" data-out="rpct">0%</span></div>
        </div>
        <div class="sim-status" data-out="set" style="font-family:var(--font-mono);font-size:10.5px;">{1,2,3,4,5} NOT IN (2, 4, NULL) → ∅</div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Op:
              <select data-sim-select="mode" class="sim-select">
                <option value="notin" selected>NOT IN (subquery)</option>
                <option value="notexists">NOT EXISTS (subquery)</option>
              </select>
            </label>
            <label><input type="checkbox" data-sim-check="hasnull" checked /> Subquery has NULL</label>
          </div>
        </div>
        <div class="sim-status bad" data-out="note">Silent zero-row bug! Any NULL turns every NOT IN check into UNKNOWN.</div>`;

    case 'sim-sql-rank':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Max RN</small><strong data-out="rn">4</strong></div>
          <div class="sim-kpi accent"><small>Max RANK</small><strong data-out="rk">4</strong></div>
          <div class="sim-kpi"><small>Max DENSE</small><strong data-out="dr">3</strong></div>
        </div>
        <div data-out="tbl"></div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>3rd score:
              <select data-sim-select="s3" class="sim-select">
                <option value="90" selected>90 (tied w/ Ben)</option>
                <option value="85">85 (lower unique)</option>
              </select>
            </label>
          </div>
          <div class="sim-toggle-row">
            <label><input type="checkbox" data-sim-check="tb" /> Tie-breaker: ORDER BY score DESC, id ASC</label>
          </div>
        </div>
        <div class="sim-status warn" data-out="note">RANK skips #3 after tie (1,2,2,4); DENSE_RANK stays gapless (1,2,2,3).</div>`;

    case 'sim-sql-sarg':
      return `
        <div class="sim-kpis">
          <div class="sim-kpi"><small>Partitions</small><strong data-out="parts">90 / 90</strong></div>
          <div class="sim-kpi accent"><small>Plan</small><strong data-out="plan">FULL SCAN</strong></div>
          <div class="sim-kpi"><small>Est. Time</small><strong data-out="ms">1,620 ms</strong></div>
        </div>
        <div class="sim-bars">
          <div class="sim-bar-row"><span>Scanned</span><div class="sim-bar-track"><div class="sim-bar-fill red" data-bar="scan" style="width:100%"></div></div><span class="sim-mini" data-out="spct">100%</span></div>
        </div>
        <div class="sim-controls">
          <div class="sim-toggle-row">
            <label>Filter:
              <select data-sim-select="pred" class="sim-select">
                <option value="wrap" selected>DATE(col) = '2025-05-01'</option>
                <option value="range">&gt;= '05-01' AND &lt; '05-02'</option>
              </select>
            </label>
          </div>
          ${slider('parts', 'Partitions', 10, 365, 5, 90, ' d')}
        </div>
        <div class="sim-status bad" data-out="note">Function wrapper blocks index seek &amp; partition pruning!</div>`;

    default:
      return null;
  }
}

export function updateSim(simId, el, h) {
  const { getNum, getSel, getChk, setOut, setHtml, setNoteClass, setBar, stateMap } = h;

  switch (simId) {
    case 'sim-sampling': {
      const T = Math.max(0.1, getNum('temp', 0.7));
      const topK = Math.max(1, Math.min(4, Math.round(getNum('topk', 4))));
      const topP = Math.max(0.05, Math.min(1, getNum('topp', 0.9)));

      const scaled = SAMPLE_TOKENS.map((t, idx) => ({ ...t, idx, s: t.logit / T }));
      const maxS = Math.max(...scaled.map((t) => t.s));
      const exps = scaled.map((t) => ({ ...t, e: Math.exp(t.s - maxS) }));
      const sumE = exps.reduce((a, b) => a + b.e, 0);
      const sorted = exps.map((t) => ({ ...t, p: t.e / sumE })).sort((a, b) => b.p - a.p);

      // Apply top-k then top-p (nucleus)
      let cum = 0;
      const keptFlags = sorted.map((t, rank) => {
        if (rank >= topK) return false;
        if (rank === 0) { cum += t.p; return true; }
        const keep = cum < topP;
        cum += t.p;
        return keep;
      });
      const keptSum = sorted.reduce((acc, t, i) => acc + (keptFlags[i] ? t.p : 0), 0);
      const finalByKey = {};
      let keptCount = 0;
      let ent = 0;
      let topPct = 0;
      sorted.forEach((t, i) => {
        const p = keptFlags[i] ? t.p / Math.max(keptSum, 1e-9) : 0;
        finalByKey[t.key] = p;
        if (keptFlags[i]) {
          keptCount++;
          if (p > 1e-9) ent -= p * Math.log2(p);
        }
        if (i === 0) topPct = p * 100;
      });

      SAMPLE_TOKENS.forEach((t) => {
        const pct = Math.round((finalByKey[t.key] || 0) * 100);
        const cls = pct === 0 ? 'red' : t.key === 't0' ? 'green' : t.key === 't1' ? 'teal' : 'amber';
        setBar(t.key, pct === 0 ? 0 : pct, cls);
        const barEl = el.querySelector(`[data-bar="${t.key}"]`);
        if (barEl && pct === 0) barEl.style.width = '0%';
        setOut(t.key, pct === 0 ? 'cut' : `${pct}%`);
      });
      setOut('top', `${Math.round(topPct)}%`);
      setOut('kept', `${keptCount} / 4`);
      setOut('ent', `${ent.toFixed(2)} b`);
      if (ent < 0.35) {
        setOut('note', `Greedy / deterministic (H=${ent.toFixed(2)}b). Safe for code/SQL; repetitive prose.`);
        setNoteClass('ok');
      } else if (ent < 1.35) {
        setOut('note', `Balanced (H=${ent.toFixed(2)}b): sharp peak with ${keptCount} plausible choices.`);
        setNoteClass('ok');
      } else {
        setOut('note', `Flat / creative (H=${ent.toFixed(2)}b): tail token "mars" can hijack output!`);
        setNoteClass('warn');
      }
      return true;
    }

    case 'sim-prefill-decode': {
      const prompt = getNum('prompt', 1024);
      const outTok = getNum('out', 256);
      const tflops = getNum('tflops', 25);
      const bw = getNum('bw', 448);

      const ttftMs = (2 * 8e9 * prompt) / (tflops * 1e12) * 1000;
      const tps = (bw * 0.75) / 4.8; // 8B Q4 weights (~4.8 GB/tok) @ 75% BW efficiency
      const decMs = (outTok / Math.max(tps, 0.1)) * 1000;
      const totMs = ttftMs + decMs;
      const prePct = Math.round((ttftMs / Math.max(totMs, 1)) * 100);
      const decPct = 100 - prePct;

      setOut('ttft', ttftMs >= 1000 ? `${(ttftMs / 1000).toFixed(2)} s` : `${Math.round(ttftMs)} ms`);
      setOut('tps', `${tps.toFixed(0)} tok/s`);
      setOut('tot', `${(totMs / 1000).toFixed(2)} s`);
      setBar('pre', prePct, prePct >= 50 ? 'red' : 'amber');
      setBar('dec', decPct, decPct > 50 ? 'teal' : 'green');
      setOut('prePct', `${prePct}%`);
      setOut('decPct', `${decPct}%`);

      const prefillBound = prePct >= 50;
      setOut('note', prefillBound
        ? `COMPUTE-BOUND (Prefill ${prePct}%). TTFT hurts first token—needs TFLOP/s or prefix cache.`
        : `BW-BOUND (Decode ${decPct}%). Reading 4.8 GB/tok limits tok/s—needs VRAM GB/s or quant.`);
      setNoteClass(prefillBound ? 'warn' : 'ok');
      return true;
    }

    case 'sim-quant': {
      const params = Number(getSel('params', '8'));
      const fmt = getSel('fmt', 'q4');
      const m = QUANT_META[fmt] || QUANT_META.q4;
      const wt = params * m.bpp;
      const pplHit = m.ppl * (params <= 3 ? 1.3 : params >= 32 ? 0.75 : 1.0);
      const fits = wt <= 6.5;
      const tight = !fits && wt <= 8.0;
      const vramPct = Math.min(100, (wt / 8.0) * 100);
      const qualPct = Math.max(20, Math.round(100 - pplHit * 2.5));

      setOut('wt', `${wt.toFixed(2)} GB`);
      setOut('fit', fits ? 'FITS ✓' : tight ? 'TIGHT' : 'OOM ×');
      setOut('ppl', pplHit === 0 ? 'Base' : `+${pplHit < 1 ? pplHit.toFixed(2) : pplHit.toFixed(1)}%`);
      setBar('vram', vramPct, fits ? 'green' : tight ? 'amber' : 'red');
      setOut('pct', `${Math.round((wt / 8.0) * 100)}%`);
      setBar('qual', qualPct, pplHit < 1 ? 'green' : pplHit < 5 ? 'teal' : 'red');
      setOut('qtxt', `${Math.max(10, Math.round(100 - pplHit * 1.5))}%`);

      if (fits) {
        const left = (8.0 - wt).toFixed(2);
        setOut('note', pplHit > 10
          ? `Fits (${left} GB free), but ${m.label} hurts quality heavily (+${pplHit.toFixed(1)}% PPL).`
          : `${left} GB left on 8 GB RTX 5060 for KV cache + CUDA scratch.`);
        setNoteClass(pplHit > 10 ? 'warn' : 'ok');
      } else if (tight) {
        setOut('note', `Weights (${wt.toFixed(2)} GB) crowd out KV/CUDA buffer (~1.5 GB needed). Risky!`);
        setNoteClass('warn');
      } else {
        setOut('note', `Over 8 GB by ${(wt - 8.0).toFixed(2)} GB! Use Q4, smaller model, or offload layers.`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-offload': {
      const layers = getNum('layers', 32);
      const gpuRaw = getNum('gpu', 24);
      const onGpu = Math.min(gpuRaw, layers);
      const onCpu = layers - onGpu;
      const pcieBw = Number(getSel('pcie', '24'));

      const gpuInp = el.querySelector('[data-sim-input="gpu"]');
      if (gpuInp) {
        gpuInp.max = String(layers);
        if (gpuRaw > layers) gpuInp.value = String(onGpu);
      }
      const gpuVal = el.querySelector('[data-sim-val="gpu"]');
      if (gpuVal) gpuVal.textContent = `${onGpu} L`;

      const tGpu = onGpu * 0.75;
      const tCpu = onCpu * 17.5;
      const tPcie = (onGpu > 0 && onCpu > 0) ? (3.5 + onCpu * 0.4) * (24 / pcieBw) : 0;
      const tokMs = Math.max(0.5, tGpu + tCpu + tPcie);
      const tps = 1000 / tokMs;
      const gPct = Math.round((tGpu / tokMs) * 100);
      const cPct = 100 - gPct;

      setOut('pen', `${tPcie.toFixed(1)} ms`);
      setOut('tps', tps >= 10 ? `${tps.toFixed(1)} tok/s` : `${tps.toFixed(2)} tok/s`);
      setOut('split', `${onGpu} / ${layers}`);
      setBar('gtime', gPct, onCpu === 0 ? 'green' : 'teal');
      setBar('ctime', cPct, onCpu === 0 ? 'green' : onCpu <= 6 ? 'amber' : 'red');
      setOut('gpct', `${gPct}%`);
      setOut('cpct', `${cPct}%`);

      if (onCpu === 0) {
        setOut('note', `100% GPU VRAM! Zero PCIe hop penalty → peak ${tps.toFixed(1)} tok/s.`);
        setNoteClass('ok');
      } else if (onGpu === 0) {
        setOut('note', `CPU-only RAM decode: ${tps.toFixed(2)} tok/s (DDR bandwidth bottleneck).`);
        setNoteClass('bad');
      } else {
        setOut('note', `CPU bottleneck! ${onCpu} offloaded layers + ${tPcie.toFixed(1)} ms PCIe sync cut speed.`);
        setNoteClass(onCpu <= 4 ? 'warn' : 'bad');
      }
      return true;
    }

    case 'sim-act-compress': {
      const dim = Number(getSel('dim', '4096'));
      const batch = getNum('batch', 4);
      const prec = getSel('prec', 'int8');
      const mbps = Number(getSel('net', '50'));
      const seq = 128;

      const multMap = { fp16: 1.0, int8: 0.5, fp8: 0.5, sparse: 0.12 };
      const mult = multMap[prec] ?? 1.0;
      const rawBytes = dim * seq * batch * 2;
      const bytes = rawBytes * mult;
      const mb = bytes / 1e6;
      const rtt = mbps >= 500 ? 1 : mbps >= 200 ? 10 : 28;
      const txMs = (bytes * 8) / (mbps * 1e6) * 1000;
      const hopMs = txMs + rtt;
      const rttPct = Math.round((rtt / Math.max(hopMs, 1)) * 100);
      const cutPct = Math.round((1 - mult) * 100);

      setOut('mb', `${mb.toFixed(2)} MB`);
      setOut('ms', hopMs >= 1000 ? `${(hopMs / 1000).toFixed(2)} s` : `${Math.round(hopMs)} ms`);
      setOut('cut', cutPct === 0 ? '0%' : `−${cutPct}%`);
      setBar('sz', mult * 100, mult <= 0.2 ? 'green' : mult <= 0.5 ? 'teal' : 'amber');
      setOut('szPct', `${Math.round(mult * 100)}%`);
      setBar('rtt', rttPct, rttPct >= 60 ? 'amber' : 'teal');
      setOut('rttPct', `${rttPct}%`);

      setOut('note', rttPct >= 60
        ? `Seq=${seq}: latency (RTT ${rtt}ms) dominates — more compression helps little.`
        : `Seq=${seq}: bandwidth (${mbps} Mbps) dominates — ${prec.toUpperCase()} cuts hop wait!`);
      setNoteClass(hopMs < 60 ? 'ok' : hopMs < 350 ? 'warn' : 'bad');
      return true;
    }

    case 'sim-dht-hops': {
      const pow = getNum('pow', 10);
      const kb = getNum('kb', 16);
      const peers = Math.pow(2, pow);
      const hops = Math.max(1, pow / Math.max(1, Math.log2(kb)));
      const dhtMsgs = Math.round(hops * 3); // alpha=3 parallel lookups per hop
      const bcast = peers - 1;
      const saved = (1 - dhtMsgs / Math.max(bcast, 1)) * 100;

      const powVal = el.querySelector('[data-sim-val="pow"]');
      if (powVal) powVal.textContent = fmtPeers(peers);

      setOut('hops', `${hops.toFixed(1)} hops`);
      setOut('bcast', fmtNum(bcast));
      setOut('saved', `${Math.max(0, saved).toFixed(1)}%`);
      setBar('dht', Math.min(100, (hops / 10) * 100), 'green');
      setOut('dmsgs', `${dhtMsgs}`);
      setBar('flood', 100, 'red');
      setOut('fmsgs', fmtPeers(bcast));
      setOut('note', `${fmtNum(peers)} peers: ~${hops.toFixed(1)} O(log N) hops (~${dhtMsgs} msgs) vs ${fmtNum(bcast)} broadcast!`);
      setNoteClass(hops <= 5 ? 'ok' : 'warn');
      return true;
    }

    case 'sim-spotcheck': {
      const cheat = getNum('cheat', 10) / 100;
      const check = getNum('check', 15) / 100;
      const n = getNum('queries', 50);

      const pCatchQ = cheat * check;
      const pDetect = 1 - Math.pow(1 - pCatchQ, n);
      const expCheat = n * cheat;
      const expEsc = expCheat * (1 - check);
      const detPct = Math.round(pDetect * 100);
      const missPct = Math.round((1 - check) * 100);

      setOut('odds', `${detPct}%`);
      setOut('esc', `${expEsc.toFixed(1)} q`);
      setOut('tot', `${expCheat.toFixed(1)} q`);
      setBar('det', detPct, detPct >= 90 ? 'green' : detPct >= 60 ? 'amber' : 'red');
      setOut('detPct', `${detPct}%`);
      setBar('miss', missPct, missPct <= 60 ? 'amber' : 'red');
      setOut('missPct', `${missPct}%`);

      if (detPct >= 90) {
        setOut('note', `High deterrence! ${detPct}% odds to catch cheating within ${n} queries.`);
        setNoteClass('ok');
      } else if (detPct >= 60) {
        setOut('note', `Moderate catch odds (${detPct}%). Expect ~${expEsc.toFixed(1)} bad queries to slip past.`);
        setNoteClass('warn');
      } else {
        setOut('note', `Weak audit! Only ${detPct}% catch odds — raise spot-check % or slash stakes.`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-sql-order': {
      if (!stateMap.has(el)) stateMap.set(el, { step: 0 });
      const st = stateMap.get(el);
      const s = SQL_STEPS[st.step];
      const pct = Math.round((s.rows / 10000) * 100);

      setOut('step', `${st.step + 1} / ${SQL_STEPS.length}`);
      setOut('rows', s.rows.toLocaleString());
      setOut('alias', s.alias);
      setBar('rows', pct, st.step >= 4 ? 'green' : 'teal');
      setOut('rpct', `${pct}%`);
      setOut('clause', `${st.step + 1}. ${s.sql}`);
      setOut('note', s.note);
      setNoteClass(st.step === 1 ? 'warn' : st.step >= 4 ? 'ok' : '');
      return true;
    }

    case 'sim-sql-null': {
      const L = getSel('left', 'NULL');
      const op = getSel('op', '=');
      const R = getSel('right', 'NULL');
      const rSel = el.querySelector('[data-sim-select="right"]');
      if (rSel) rSel.disabled = op === 'IS NULL';

      let res = 'UNKNOWN';
      let expr = `${L} ${op} ${R}`;
      if (op === 'IS NULL') {
        expr = `${L} IS NULL`;
        res = L === 'NULL' ? 'TRUE' : 'FALSE';
      } else if (op === 'IS DISTINCT FROM') {
        res = L === R ? 'FALSE' : 'TRUE';
      } else if (op === '=') {
        res = (L === 'NULL' || R === 'NULL') ? 'UNKNOWN' : (L === R ? 'TRUE' : 'FALSE');
      } else if (op === '!=') {
        res = (L === 'NULL' || R === 'NULL') ? 'UNKNOWN' : (L !== R ? 'TRUE' : 'FALSE');
      }

      const kept = res === 'TRUE';
      setOut('expr', expr);
      setOut('val', res);
      setOut('where', kept ? 'KEPT ✓' : 'DROPPED');
      if (res === 'TRUE') {
        setOut('note', `${expr} → TRUE. WHERE keeps only TRUE rows!`);
        setNoteClass('ok');
      } else if (res === 'FALSE') {
        setOut('note', `${expr} → FALSE. WHERE drops the row cleanly.`);
        setNoteClass('warn');
      } else {
        setOut('note', `3-valued NULL trap! ${expr} → UNKNOWN, so WHERE drops it (use IS NULL / IS DISTINCT FROM).`);
        setNoteClass('bad');
      }
      return true;
    }

    case 'sim-sql-join': {
      const jtype = getSel('jtype', 'INNER');
      const filter = getSel('filter', 'on');
      const dupes = getNum('dupes', 1);

      let rows = 0;
      let note = '';
      let cls = 'ok';
      if (jtype === 'CROSS') {
        const rightTotal = 3 * dupes + 1;
        rows = filter === 'where' ? 4 * (2 * dupes) : 4 * rightTotal;
        note = `CROSS join multiplies all 4 left × ${filter === 'where' ? 2 * dupes : rightTotal} right rows!`;
        cls = 'bad';
      } else if (jtype === 'INNER') {
        const keys = filter === 'none' ? 3 : 2;
        rows = keys * dupes;
        note = dupes > 1
          ? `Fan-out! ${dupes}× right dupes inflate sums & counts to ${rows} rows.`
          : `INNER drops 1 unmatched left row (${filter === 'none' ? 'ON = WHERE' : 'ON & WHERE match for INNER'}).`;
        cls = dupes > 1 ? 'warn' : 'ok';
      } else if (jtype === 'LEFT') {
        if (filter === 'none') { rows = 3 * dupes + 1; note = 'Keeps all 4 left users (1 unmatched gets NULLs).'; }
        else if (filter === 'on') { rows = 2 * dupes + 2; note = 'Filter in ON preserves unmatched left rows as NULL!'; }
        else { rows = 2 * dupes; note = 'TRAP! WHERE on right column kills NULL rows → turns LEFT into INNER!'; cls = 'bad'; }
      } else { // FULL
        if (filter === 'none') { rows = 3 * dupes + 2; note = 'Keeps unmatched left + right rows with NULLs.'; }
        else if (filter === 'on') { rows = 2 * dupes + 3; note = 'Filter in ON preserves unmatched rows on both sides.'; }
        else { rows = 2 * dupes; note = 'TRAP! WHERE kills NULL-extended rows → collapses FULL to INNER!'; cls = 'bad'; }
      }

      const fan = rows / 4;
      if (dupes > 1 && cls === 'ok') { cls = 'warn'; note = `Fan-out (${fan.toFixed(1)}×)! Dedupe right table before joining.`; }
      setOut('rows', String(rows));
      setOut('fan', `${fan.toFixed(1)}×`);
      setOut('alert', jtype === 'CROSS' ? 'EXPLOSION' : (jtype === 'LEFT' || jtype === 'FULL') && filter === 'where' ? 'NOW INNER!' : dupes > 1 ? 'FAN-OUT!' : 'CLEAN ✓');
      setBar('fan', Math.min(100, (rows / 24) * 100), cls === 'bad' ? 'red' : cls === 'warn' ? 'amber' : 'green');
      setOut('rpct', String(rows));
      setOut('note', note);
      setNoteClass(cls);
      return true;
    }

    case 'sim-sql-notin': {
      const mode = getSel('mode', 'notin');
      const hasNull = getChk('hasnull');
      const trap = mode === 'notin' && hasNull;
      const rows = trap ? 0 : 3;
      const pct = Math.round((rows / 5) * 100);

      setOut('rows', `${rows} / 5`);
      setOut('exp', '3 / 5');
      setOut('verdict', trap ? 'TRAP ×' : 'SAFE ✓');
      setBar('ret', pct, trap ? 'red' : 'green');
      setOut('rpct', `${pct}%`);
      const sub = hasNull ? '(2, 4, NULL)' : '(2, 4)';
      setOut('set', mode === 'notin'
        ? `{1,2,3,4,5} NOT IN ${sub} → ${trap ? '∅ (ALL UNKNOWN!)' : '{1, 3, 5}'}`
        : `{1,2,3,4,5} NOT EXISTS ${sub} → {1, 3, 5}`);
      setOut('note', trap
        ? 'Silent zero-row bug! x != NULL is UNKNOWN, collapsing the entire NOT IN result to 0 rows.'
        : mode === 'notexists' && hasNull
          ? 'NOT EXISTS handles NULL safely and returns all 3 expected rows {1, 3, 5}!'
          : 'No NULL in subquery → returns expected rows {1, 3, 5}. (Still prefer NOT EXISTS!)');
      setNoteClass(trap ? 'bad' : 'ok');
      return true;
    }

    case 'sim-sql-rank': {
      const s3 = Number(getSel('s3', '90'));
      const tb = getChk('tb');
      const data = [
        { id: 1, name: 'Ava', score: 100 },
        { id: 2, name: 'Ben', score: 90 },
        { id: 3, name: 'Kai', score: s3 },
        { id: 4, name: 'Zoe', score: 80 }
      ];
      // Compute RN, RANK, DENSE_RANK
      let rank = 1;
      let dense = 1;
      const rows = data.map((r, i) => {
        if (i > 0) {
          if (r.score < data[i - 1].score) { rank = i + 1; dense++; }
        }
        return { ...r, rn: i + 1, rk: rank, dr: dense };
      });
      const maxRk = rows[rows.length - 1].rk;
      const maxDr = rows[rows.length - 1].dr;
      const tied = s3 === 90;

      const html = `<table style="width:100%;border-collapse:collapse;font-family:var(--font-mono);font-size:10.5px;text-align:center;">
        <thead><tr style="border-bottom:1px solid var(--paper-border);color:var(--paper-muted);">
          <th style="text-align:left;padding:3px 4px;">User</th><th>Score</th><th>RN</th><th>RANK</th><th>DENSE</th>
        </tr></thead>
        <tbody>${rows.map((r) => `<tr style="border-bottom:1px solid var(--paper-border);">
          <td style="text-align:left;padding:3px 4px;font-weight:600;">${r.name}</td>
          <td>${r.score}</td>
          <td>${r.rn}${tied && !tb && (r.id === 2 || r.id === 3) ? '?' : ''}</td>
          <td>${r.rk}</td>
          <td>${r.dr}</td>
        </tr>`).join('')}</tbody></table>`;
      setHtml('tbl', html);
      setOut('rn', '4');
      setOut('rk', String(maxRk));
      setOut('dr', String(maxDr));

      if (!tied) {
        setOut('note', 'All scores unique: ROW_NUMBER, RANK and DENSE_RANK produce identical 1,2,3,4.');
        setNoteClass('ok');
      } else if (!tb) {
        setOut('note', 'Tie at 90! RANK skips #3 (1,2,2,4); DENSE=1,2,2,3. RN is non-deterministic without id tie-breaker!');
        setNoteClass('warn');
      } else {
        setOut('note', 'Tie at 90 resolved cleanly: RN orders Ben→Kai via id ASC; RANK=1,2,2,4; DENSE=1,2,2,3.');
        setNoteClass('ok');
      }
      return true;
    }

    case 'sim-sql-sarg': {
      const pred = getSel('pred', 'wrap');
      const parts = getNum('parts', 90);
      const isRange = pred === 'range';
      const scanned = isRange ? 1 : parts;
      const pct = Math.max(1, Math.round((scanned / parts) * 100));
      const estMs = isRange ? (6 + Math.round(Math.log2(Math.max(2, parts)) * 2)) : parts * 18;
      const fullMs = parts * 18;
      const speedup = Math.max(1, Math.round(fullMs / Math.max(1, estMs)));

      setOut('parts', `${scanned} / ${parts}`);
      setOut('plan', isRange ? 'INDEX SEEK' : 'FULL SCAN');
      setOut('ms', estMs >= 1000 ? `${(estMs / 1000).toFixed(2)} s` : `${estMs} ms`);
      setBar('scan', pct, isRange ? 'green' : 'red');
      setOut('spct', `${pct}%`);
      setOut('note', isRange
        ? `SARGable range prunes ${parts - 1} partitions → ${speedup}× faster B-tree index seek!`
        : `Function wrapper DATE(created_at) disables pruning & index seek (scans all ${parts} partitions).`);
      setNoteClass(isRange ? 'ok' : 'bad');
      return true;
    }

    default:
      return false;
  }
}

export function clickSim(simId, el, btnAction, h) {
  if (simId !== 'sim-sql-order') return false;
  const { stateMap } = h;
  if (!stateMap.has(el)) stateMap.set(el, { step: 0 });
  const st = stateMap.get(el);
  if (btnAction === 'sql-next') st.step = Math.min(SQL_STEPS.length - 1, st.step + 1);
  else if (btnAction === 'sql-prev') st.step = Math.max(0, st.step - 1);
  else return false;
  updateSim(simId, el, h);
  return true;
}
