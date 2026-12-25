// ============================================================
// Annotated SVG Diagrams — Track 8: Big-Company SQL (18)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 8, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#0369a1') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="sq-arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 12.6, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#0369a1') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#sq-arr-${color.slice(1)})"/>`;

const flow = (title, steps, foot, accent = '#0369a1') => {
  const n = steps.length, gap = 12, bw = Math.floor((508 - gap * (n - 1)) / n);
  const pal = ['#f0f9ff', '#eef2ff', '#ecfdf5', '#fffbeb', '#f5f3ff'];
  return wrap(title, `
    ${steps.map(([a, b], i) => {
      const x = 26 + i * (bw + gap);
      return `${box(x, 88, bw, 94, pal[i % pal.length], accent, 9)}
              ${txt(x + bw / 2, 125, a, bw < 100 ? 9.2 : 10.4, accent, 700, 'middle', FONT_MONO)}
              ${txt(x + bw / 2, 146, b, bw < 100 ? 8.2 : 9.2, '#334155', 500)}
              ${i < n - 1 ? arrow(x + bw, 135, x + bw + gap - 2, 135, accent) : ''}`;
    }).join('')}
    ${box(36, 214, 488, 48, '#fff', '#e5dfd3', 8)}
    ${txt(280, 242, foot, 10, '#334155', 600)}
  `, accent);
};

const cmp = (title, lH, lL, rH, rL, foot, lC = '#dc2626', rC = '#059669') =>
  wrap(title, `
    ${box(28, 58, 240, 174, '#fff', lC, 10, 1.7)}
    ${txt(148, 84, lH, 10, lC, 700, 'middle', FONT_MONO)}
    ${lL.map((l, i) => txt(148, 118 + i * 28, l, 9.6, '#334155', 500, 'middle', i === 0 ? FONT_MONO : FONT_UI)).join('')}
    ${box(292, 58, 240, 174, '#fff', rC, 10, 1.7)}
    ${txt(412, 84, rH, 10, rC, 700, 'middle', FONT_MONO)}
    ${rL.map((l, i) => txt(412, 118 + i * 28, l, 9.6, '#064e3b', 600, 'middle', i === 0 ? FONT_MONO : FONT_UI)).join('')}
    ${txt(280, 266, foot, 10, '#5f5b52', 600)}
  `, rC);

export const SQL_DIAGRAMS = {
  'sql-01': () => wrap('SQL True Execution Order (NOT Top-to-Bottom!)', `
    ${[['1. FROM / JOIN','Load & link tables'],['2. WHERE','Prune raw rows'],['3. GROUP BY','Bucket rows'],['4. HAVING','Filter groups'],['5. SELECT','Compute cols/alias'],['6. DISTINCT','Dedupe output'],['7. ORDER BY','Sort final'],['8. LIMIT','Cap rows']].map(([a,b], i) => {
      const col = i < 4 ? 0 : 1, row = i % 4;
      const x = 34 + col * 252, y = 48 + row * 50;
      const c = col === 0 ? '#0369a1' : '#059669';
      const bg = col === 0 ? '#f0f9ff' : '#ecfdf5';
      return `${box(x, y, 236, 40, bg, c, 7)} ${txt(x + 14, y + 24, a, 9.8, c, 700, 'start', FONT_MONO)} ${txt(x + 224, y + 24, b, 9, '#334155', 500, 'end')}`;
    }).join('')}
    ${txt(280, 272, 'That’s why a SELECT alias fails inside WHERE — SELECT hasn’t run yet!', 10.1, '#991b1b', 700)}
  `, '#0369a1'),

  'sql-02': () => cmp('3-Valued NULL Logic (TRUE · FALSE · UNKNOWN)', 'NAIVE EQUALITY ×', ['col = NULL → UNKNOWN','col != "foo" drops NULLs!','1 = 1 OR NULL → TRUE'], 'SAFE NULL HANDLING ✓', ['col IS NULL / IS NOT NULL','COALESCE(col, "none")','IS DISTINCT FROM'], 'In WHERE, only TRUE passes — BOTH FALSE and UNKNOWN are dropped!', '#dc2626', '#059669'),

  'sql-03': () => wrap('Aggregations & FILTER (WHERE ...)', `
    ${box(32, 56, 238, 178, '#f0f9ff', '#0369a1', 10)}
    ${txt(151, 84, 'COUNT TRAPS', 10.2, '#075985', 700, 'middle', FONT_MONO)}
    ${txt(151, 118, 'COUNT(*) → all rows (incl NULL)', 9.3, '#1e293b', 600, 'middle', FONT_MONO)}
    ${txt(151, 146, 'COUNT(col) → skips NULLs', 9.3, '#0369a1', 600, 'middle', FONT_MONO)}
    ${txt(151, 174, 'COUNT(DISTINCT id) → unique', 9.3, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(151, 206, 'AVG(x) ignores NULL rows!', 9.4, '#b91c1c', 700)}
    ${box(290, 56, 240, 178, '#ecfdf5', '#059669', 10)}
    ${txt(410, 84, 'CLEAN FILTER CLAUSE', 10.2, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(410, 126, 'SUM(amt) FILTER (', 9.8, '#064e3b', 700, 'middle', FONT_MONO)}
    ${txt(410, 146, "  WHERE status = 'paid'", 9.5, '#059669', 600, 'middle', FONT_MONO)}
    ${txt(410, 166, ') AS paid_revenue', 9.8, '#064e3b', 700, 'middle', FONT_MONO)}
    ${txt(410, 204, 'Cleaner than CASE WHEN SUM!', 9.5, '#047857', 600)}
  `, '#059669'),

  'sql-04': () => flow('Conditional Shaping with CASE WHEN', [['Raw Row','status / amt'],['CASE WHEN','First match wins'],['Flag / Bucket','0/1 or tier'],['Pivot','SUM(CASE...)']], 'Order CASE branches most-specific FIRST — SQL stops at the first TRUE!', '#4338ca'),

  'sql-05': () => wrap('Core Relational Joins at a Glance', `
    ${[['INNER','Only matching A∩B','#059669','#ecfdf5'],['LEFT','All A + matching B (NULLs)','#0369a1','#f0f9ff'],['FULL OUTER','All A and all B','#6d28d9','#f5f3ff'],['CROSS','Every A×B pair (date grids)','#b45309','#fffbeb'],['SELF','Table joined to itself (org)','#be123c','#fff1f2']].map(([k,d,c,bg], i) => {
      const y = 46 + i * 47;
      return `${box(36, y, 488, 39, bg, c, 7)} ${txt(56, y + 24, k, 10.5, c, 700, 'start', FONT_MONO)} ${txt(504, y + 24, d, 9.8, '#334155', 600, 'end')}`;
    }).join('')}
  `, '#0369a1'),

  'sql-06': () => cmp('NOT IN NULL Trap vs. NOT EXISTS (Safe!)', 'NOT IN (Subquery) ×', ['SELECT id FROM a','WHERE id NOT IN (1, 2, NULL)','Returns ZERO ROWS forever!'], 'NOT EXISTS (Safe ✓)', ['WHERE NOT EXISTS (','  SELECT 1 FROM b','  WHERE b.id = a.id )'], 'One single NULL inside a NOT IN list turns the entire filter UNKNOWN.', '#dc2626', '#059669'),

  'sql-07': () => cmp('UNION ALL vs. UNION', 'UNION ALL (Fast ✓)', ['Stacks rows directly','Keeps duplicates','No sort / hash shuffle!'], 'UNION (Slower)', ['Stacks + dedupes ALL cols','Triggers heavy sort/hash','Only use when needed'], 'Default to UNION ALL unless you truly require deduplication.', '#059669', '#b45309'),

  'sql-08': () => flow('Readable CTE Pipeline (WITH ...)', [['raw_filtered','Date + type'],['canon_ids','Map entity'],['deduped','ROW_NUMBER=1'],['final_agg','Metrics out']], 'CTEs turn nested spaghetti subqueries into top-down readable steps.', '#4338ca'),

  'sql-09': () => flow('Recursive CTE Anatomy', [['Anchor Member','Start root / d0'],['UNION ALL','Combine levels'],['Recursive Step','Child = parent'],['Stop Condition','No more rows']], 'Powers org charts, bill-of-materials trees & gapless calendar spines.', '#0f766e'),

  'sql-10': () => cmp('Safe DML: Upserts & Bounded Deletes', 'RISKY ×', ['DELETE FROM logs;','No WHERE / no preview!','Duplicate INSERT crashes'], 'SAFE ✓', ['ON CONFLICT (id) DO UPDATE','Preview SELECT COUNT(*) 1st','Run in txn + batch LIMIT'], 'Always preview a DELETE/UPDATE row count inside a transaction first.', '#dc2626', '#059669'),

  'sql-11': () => wrap('GROUP BY Collapses vs. Window Keeps Every Row', `
    ${box(28, 66, 232, 166, '#fff7ed', '#d97706', 10)}
    ${txt(144, 94, 'GROUP BY', 11, '#92400e', 700, 'middle', FONT_MONO)}
    ${box(74, 114, 140, 26, '#fde68a', '#d97706', 5)} ${txt(144, 131, '4 rows → 1 row', 9.8, '#78350f', 700, 'middle', FONT_MONO)}
    ${txt(144, 174, 'Detail rows disappear', 9.8, '#78350f', 500)}
    ${box(296, 66, 236, 166, '#ecfdf5', '#059669', 10)}
    ${txt(414, 94, 'WINDOW OVER (...)', 10.6, '#065f46', 700, 'middle', FONT_MONO)}
    ${[0,1,2,3].map((i) => box(326, 112 + i * 22, 176, 17, '#a7f3d0', '#059669', 4)).join('')}
    ${txt(414, 214, 'All 4 rows kept + group calc!', 9.6, '#065f46', 700)}
    ${txt(280, 266, 'PARTITION BY groups · ORDER BY sets sequence inside each partition.', 10, '#5f5b52', 600)}
  `, '#059669'),

  'sql-12': () => wrap('Ranking Tied Scores: [100, 100, 90]', `
    ${[['ROW_NUMBER()','1, 2, 3  (Always unique → DEDUPE!)','#059669','#ecfdf5'],['RANK()','1, 1, 3  (Skips gaps on ties)','#0369a1','#f0f9ff'],['DENSE_RANK()','1, 1, 2  (No gaps — Top-N tiers!)','#6d28d9','#f5f3ff']].map(([k,v,c,bg], i) => {
      const y = 62 + i * 62;
      return `${box(36, y, 488, 50, bg, c, 9)} ${txt(56, y + 30, k, 11, c, 700, 'start', FONT_MONO)} ${txt(504, y + 30, v, 10.2, '#1b1a17', 600, 'end', FONT_MONO)}`;
    }).join('')}
    ${txt(280, 268, 'Always add a deterministic tie-breaker in ORDER BY (e.g., updated_at DESC, id DESC).', 9.9, '#5f5b52', 600)}
  `, '#059669'),

  'sql-13': () => flow('Offsets: LAG() & LEAD() Period Deltas', [['Prior Row','LAG(val, 1)'],['Current Row','val'],['Next Row','LEAD(val, 1)'],['Growth %','(v−lag)/lag']], 'Replaces expensive self-joins for MoM growth & next-event gaps!', '#0369a1'),

  'sql-14': () => cmp('Window Frames: ROWS vs. RANGE', 'ROWS BETWEEN', ['Physical row count','6 PRECEDING AND CURRENT','Exact 7-row rolling avg ✓'], 'RANGE BETWEEN', ['Logical VALUE range','Default ORDER BY mode!','Bundles tied dates together'], 'Watch out: ORDER BY without ROWS defaults to RANGE — tying duplicates!', '#059669', '#b45309'),

  'sql-15': () => flow('Gaps-and-Islands Pattern (Streaks/Sessions)', [['Active Dates','Sorted d'],['ROW_NUMBER()','seq = 1,2,3…'],['d − seq','Same Island ID!'],['GROUP BY id','Start, End, Len']], 'Consecutive dates minus consecutive integers equal a CONSTANT island key!', '#6d28d9'),

  'sql-16': () => flow('Point-in-Time / AS-OF Join (SCD Type 2)', [['Event Time','tx.created_at'],['Match Window','valid_from ≤ t'],['Open End','< valid_to'],['Exact History','No future leak!']], 'Matches each order to the FX rate or pricing tier active AT THAT moment.', '#0f766e'),

  'sql-17': () => cmp('Non-SARGable Killer vs. Partition Pruning', 'FULL TABLE SCAN ×', ['WHERE DATE(created_at)','  = "2026-10-01"','Function kills index & pruning!'], 'PRUNED FAST RANGE ✓', ['WHERE created_at >= "2026-10-01"','  AND created_at < "2026-11-01"','Prunes 99% partitions!'], 'Keep indexed/partitioned columns BARE on the left side of comparisons.', '#dc2626', '#059669'),

  'sql-18': () => flow('Big-Company Lookup: Date → Type → Identity', [['1. DATE','Bare range prune'],['2. TYPE','Drop test/noise'],['3. IDENTITY','Canonical map'],['4. DEDUPE','ROW_NUMBER = 1']], 'Narrow billions → millions BEFORE joining or ranking to avoid double-counting!', '#059669')
};
