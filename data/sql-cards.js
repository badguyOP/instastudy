// ============================================================
// Track 8: Big-Company SQL & Filtering Logic (5 Stages · 18 Decks)
// Every deck: Cover -> Plain-English Brief -> Diagram -> SQL Spec
// -> Real-World Example -> Quiz -> Takeaways (+ sim on SQL-18!)
// ============================================================

const STG = {
  1: { unitId: 'sql-s1', unitLabel: 'Stage 1 · Foundations & Filtering', topicId: 'sql-found', diff: 'Foundation' },
  2: { unitId: 'sql-s2', unitLabel: 'Stage 2 · Joins & Set Logic', topicId: 'sql-joins', diff: 'Core' },
  3: { unitId: 'sql-s3', unitLabel: 'Stage 3 · Multi-Step Queries', topicId: 'sql-cte', diff: 'Core' },
  4: { unitId: 'sql-s4', unitLabel: 'Stage 4 · Analytical & Time-Series', topicId: 'sql-window', diff: 'Core' },
  5: { unitId: 'sql-s5', unitLabel: 'Stage 5 · Performance & Big-Co Logic', topicId: 'sql-perf', diff: 'Advanced' }
};

function sq(n, stg, title, hook, metricVal, metricLbl, briefText, analogy, remember, terms, sqlCode, promptTip, q, opts, ci, qExp, takeaways) {
  const m = STG[stg];
  const code = `SQL-${String(n).padStart(2, '0')}`;
  const slides = [
    { type: 'cover', hook, subtitle: `${title} · Big-Company SQL`, metric: { value: metricVal, label: metricLbl } },
    { type: 'brief', kicker: 'In plain English', title, paragraphs: [briefText], analogy, terms, remember },
    { type: 'diagram', kicker: 'Visual model', title, diagramId: `sql-${String(n).padStart(2, '0')}`, caption: `${code} · ${title}` },
    { type: 'spec', kicker: 'SQL pattern', title: 'Production-grade snippet', code: sqlCode, promptTip },
    { type: 'quiz', kicker: 'Quick check', question: q, options: opts, correctIndex: ci, explanation: qExp },
    { type: 'takeaways', title: `Remember · ${code}`, bullets: takeaways }
  ];
  return {
    id: `sql-${n}`, track: 'sql', code,
    unitId: m.unitId, unitLabel: m.unitLabel, topicId: m.topicId,
    topicTag: `Stage ${stg} · SQL`, difficulty: m.diff,
    title, readTimeMin: 3, baseLikes: 185 + ((n * 11) % 95),
    summary: briefText, objectives: takeaways,
    prerequisites: stg === 1 ? ['Basic table/row awareness'] : [`Stage ${stg - 1} SQL fluency`],
    keyTerms: terms, slides
  };
}

export const SQL_CARDS = [
  // ---- Stage 1: Foundations & Filtering Mechanics (4) ----
  sq(1, 1, 'Query execution order', 'SQL doesn’t run SELECT first—it runs FROM & WHERE first!', '8 steps', 'FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER → LIMIT',
    'Humans write SELECT at line 1, yet databases execute FROM/JOIN and WHERE first, then GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, and LIMIT. That explains why a column alias defined in SELECT throws an error if used inside WHERE!',
    'Like cooking dinner: gather ingredients (FROM), wash & chop (WHERE), combine (GROUP BY), plate nicely (SELECT), and serve top portion (LIMIT).',
    'Filter raw rows in WHERE; filter grouped aggregates in HAVING.',
    ['Execution order', 'WHERE vs HAVING', 'Alias scope'],
    `SELECT user_id, SUM(amount) AS total   -- runs 5th!
FROM orders                            -- runs 1st
WHERE status = 'paid'                  -- runs 2nd (no alias 'total'!)
GROUP BY user_id                       -- runs 3rd
HAVING SUM(amount) > 1000              -- runs 4th
ORDER BY total DESC                    -- runs 7th (alias works!)
LIMIT 20;                              -- runs 8th`,
    'Never filter aggregated totals in WHERE or rely on SELECT aliases before ORDER BY.',
    'Why does `WHERE total > 100` fail when `total` is defined as `SUM(amount) AS total` in SELECT?',
    ['SQL bans numbers', 'WHERE runs BEFORE SELECT and before grouping—use HAVING SUM(amount) > 100', 'LIMIT is missing', 'Aliases require quotes'], 1,
    'Because WHERE executes step 2 (row-level) long before SELECT step 5 creates the alias.',
    ['Memorize FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER → LIMIT.', 'Use WHERE for row filters, HAVING for aggregate filters.', 'SELECT aliases only work cleanly in ORDER BY.']),

  sq(2, 1, 'Predicates & 3-valued NULL logic', 'Why does `WHERE status != "test"` silently drop NULL rows?', '3 values', 'TRUE · FALSE · UNKNOWN (NULL breaks naive =)',
    'In SQL, NULL means “unknown,” not empty text or zero. Comparing anything with = or != against NULL returns UNKNOWN—and WHERE drops both FALSE and UNKNOWN! Use IS NULL, IS NOT NULL, COALESCE(), or IS DISTINCT FROM.',
    'Asking “is mystery box #2 not red?” can’t be answered TRUE if nobody opened the box yet.',
    'Never write `= NULL`; always assume columns can hold NULL unless NOT NULL constrained.',
    ['3-valued logic', 'IS NULL', 'COALESCE'],
    `-- BAD: drops rows where status IS NULL!
SELECT * FROM orders WHERE status != 'cancelled';

-- SAFE: keeps NULL statuses explicitly
SELECT * FROM orders
WHERE COALESCE(status, 'pending') != 'cancelled';
-- or: WHERE status IS DISTINCT FROM 'cancelled';`,
    'Always specify in your prompt/spec how NULL rows should be treated in filters.',
    'A table has 100 rows: 80 “paid”, 10 “cancelled”, 10 NULL. How many return from `WHERE status != "cancelled"`?',
    ['90 rows', '80 rows (all 10 NULL rows silently dropped!)', '100 rows', '10 rows'], 1,
    '`NULL != "cancelled"` evaluates to UNKNOWN, so WHERE excludes all 10 NULL rows!',
    ['Only TRUE passes WHERE—UNKNOWN is dropped silently.', 'Use IS NULL / IS NOT NULL / COALESCE / IS DISTINCT FROM.', 'Check NULL rates on key columns before trusting counts.']),

  sq(3, 1, 'Aggregations & FILTER (WHERE ...)', 'COUNT(*) vs COUNT(col) vs COUNT(DISTINCT) changes answers!', 'FILTER()', 'Clean conditional sums without ugly nested CASE',
    'COUNT(*) counts every row including NULLs. COUNT(col) skips NULLs. COUNT(DISTINCT id) prevents duplicate-row inflation. Postgres/modern warehouses also support `FILTER (WHERE ...)` for super readable conditional KPIs.',
    'Counting attendance sheets (COUNT(*)) vs. unique people who signed in (COUNT(DISTINCT user_id)).',
    'Use FILTER (WHERE ...) for crisp side-by-side revenue & conversion metrics.',
    ['COUNT(DISTINCT)', 'FILTER', 'NULL skip'],
    `SELECT
  COUNT(*)                                            AS total_events,
  COUNT(DISTINCT user_id)                             AS unique_users,
  SUM(amount) FILTER (WHERE status = 'paid')          AS paid_rev,
  COUNT(*)    FILTER (WHERE status = 'refunded')      AS refund_cnt
FROM orders;`,
    'Always watch AVG(col) — it divides only by non-NULL rows, skewing metrics silently!',
    'In a column with values [10, 20, NULL], what does `AVG(col)` return?',
    ['10 (divided by 3)', '15 (NULL ignored, divided by 2!)', 'NULL', '30'], 1,
    'Standard SQL aggregates skip NULLs, so wrap with COALESCE(col, 0) if missing means zero!',
    ['Check whether NULL means “unknown” or “zero” before AVG/COUNT.', 'Use COUNT(DISTINCT entity_id) when rows may duplicate.', 'Prefer FILTER (WHERE ...) for readable conditional metrics.']),

  sq(4, 1, 'Conditional shaping (CASE WHEN)', 'Bucket values, flag risks & pivot metrics cleanly.', 'First match', 'Evaluates top-down and stops at first TRUE',
    'CASE WHEN turns raw rows into tidy business categories (tiers, age buckets, flags, status pivots). It evaluates top-to-bottom and returns on the FIRST matching WHEN clause—always include an explicit ELSE so unexpected rows never become surprise NULLs.',
    'Like a coin sorter: narrowest slot first so coins land in the exact right tray.',
    'Order CASE conditions most-specific → broadest, and always add ELSE.',
    ['CASE WHEN', 'Bucketing', 'Pivot'],
    `SELECT
  user_id,
  CASE
    WHEN lifetime_usd >= 10000 THEN 'enterprise'
    WHEN lifetime_usd >= 1000  THEN 'mid_market'
    WHEN lifetime_usd >  0     THEN 'starter'
    ELSE 'unclassified'
  END AS tier
FROM accounts;`,
    'Include an explicit ELSE branch so unexpected data stands out instead of turning silently NULL.',
    'What happens when a CASE expression has NO matching WHEN clause and NO ELSE?',
    ['Throws syntax error', 'Returns NULL silently', 'Returns 0', 'Returns last row'], 1,
    'Missing ELSE defaults quietly to NULL—always handle edge values deliberately.',
    ['Order branches from tightest/highest down.', 'Add ELSE to catch unexpected values explicitly.', 'Great for pivoting long logs into wide dashboards.']),

  // ---- Stage 2: Relational Joins & Set Logic (3) ----
  sq(5, 2, 'Core joins (INNER, LEFT, FULL, CROSS, Self)', 'One wrong join multiplies revenue silently (fan-out!).', '5 joins', 'INNER · LEFT · FULL OUTER · CROSS · Self-join',
    'INNER keeps matches only. LEFT keeps all left rows (watch: putting a right-table filter inside WHERE accidentally turns LEFT JOIN into INNER JOIN!). CROSS builds every combination (great for calendar date grids). Self-joins link hierarchies inside one table.',
    'LEFT JOIN keeps every customer even if they haven’t bought yet—vital for retention & zero-activity checks.',
    'Put right-table filters in the ON clause of a LEFT JOIN—not WHERE!',
    ['LEFT JOIN trap', 'CROSS JOIN', 'Fan-out'],
    `-- SAFE LEFT JOIN: filter right table inside ON!
SELECT u.id, COUNT(o.id) AS q4_orders
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.id
 AND o.created_at >= DATE '2026-10-01'
GROUP BY u.id;`,
    'Check row counts before and after every join to catch accidental 1:N fan-out double-counting!',
    'Putting `WHERE o.status = "paid"` after a `LEFT JOIN orders o` accidentally turns it into which join?',
    ['CROSS JOIN', 'INNER JOIN (drops users with zero paid orders!)', 'FULL OUTER JOIN', 'Unchanged'], 1,
    'Because unmatched users have o.status = NULL, which WHERE drops silently!',
    ['Keep right-table conditions inside ON for LEFT JOINs.', 'Use CROSS JOIN deliberately for date/matrix spines.', 'Verify row counts pre/post join to stop revenue fan-out.']),

  sq(6, 2, 'Semi-joins & anti-joins (EXISTS vs IN)', 'One NULL inside `NOT IN` returns ZERO rows forever!', 'NOT EXISTS', 'Safe & often faster than NOT IN on large tables',
    'Use EXISTS / NOT EXISTS whenever you just want to know “does a matching row exist?” without multiplying rows! Crucially, `NOT IN (subquery)` completely breaks if the subquery returns even a single NULL row—returning zero rows silently.',
    'Asking “is there at least one receipt?” (EXISTS) vs. hauling every single receipt onto the desk just to check.',
    'Always default to NOT EXISTS instead of NOT IN for anti-joins.',
    ['EXISTS', 'NOT EXISTS', 'Anti-join'],
    `-- SAFE ANTI-JOIN (immune to NULLs & no fan-out!)
SELECT u.id, u.email
FROM users u
WHERE NOT EXISTS (
  SELECT 1
  FROM orders o
  WHERE o.user_id = u.id
    AND o.status = 'paid'
);`,
    'Never use `WHERE id NOT IN (SELECT user_id FROM ...)` if user_id can ever be NULL.',
    'A subquery returns `(1, 2, NULL)`. What does `SELECT id FROM a WHERE id NOT IN (1, 2, NULL)` return?',
    ['All IDs except 1 & 2', 'ZERO rows!', 'Only NULL rows', 'Syntax error'], 1,
    '`id != NULL` is UNKNOWN, so every single row evaluates to UNKNOWN and gets dropped!',
    ['Prefer EXISTS/NOT EXISTS for presence checks.', 'Semi-joins never create duplicate fan-out rows.', 'Ban NOT IN on nullable columns completely.']),

  sq(7, 2, 'Set operations: UNION ALL vs. UNION', 'Don’t pay for hidden sort/hash deduping you don’t need.', 'UNION ALL', 'Stacks fast · UNION dedupes every column via sort/hash',
    'UNION ALL simply appends two compatible result sets in O(n) streaming speed. Plain UNION runs a heavy global sort or hash across EVERY column to drop duplicates—slow and memory-hungry on big warehouses.',
    'Shuffling two decks together cleanly (UNION ALL) vs. checking every single card for duplicates (UNION).',
    'Default to UNION ALL—dedupe explicitly only on real keys when needed.',
    ['UNION ALL', 'UNION', 'Sort/Hash cost'],
    `-- Fast union of disjoint partitions (no duplicates possible)
SELECT id, event_date, 'web' AS src FROM web_events
UNION ALL
SELECT id, event_date, 'ios' AS src FROM ios_events;`,
    'Add a literal source tag (`web`/`ios`) so you never accidentally drop rows with identical values.',
    'When combining two already-disjoint tables (`web_events` and `ios_events`), which operator is faster & safer?',
    ['UNION', 'UNION ALL', 'CROSS JOIN', 'FULL OUTER JOIN'], 1,
    'UNION ALL skips expensive warehouse-wide deduplication sorting and preserves true counts.',
    ['Default to UNION ALL unless deduping is truly required.', 'Tag source origin explicitly.', 'Verify identical column counts & types on both sides.']),

  // ---- Stage 3: Multi-Step Query Structuring (3) ----
  sq(8, 3, 'CTEs (WITH) & clean pipelines', 'Write SQL like readable prose from top to bottom.', 'WITH cte', 'Modular steps · Zero copy-paste repeated logic',
    'Deeply nested subqueries read inside-out and quickly become unmaintainable. Common Table Expressions (WITH ...) lay logic out top-to-bottom like a pipeline: raw_filtered → mapped_ids → deduped → metrics.',
    'Clear recipe steps (“1. Chop, 2. Marinate, 3. Sear”) instead of one giant run-on sentence.',
    'Name each CTE after the exact grain of its rows (e.g., `orders_deduped_per_id`).',
    ['CTE', 'Grain', 'Modularity'],
    `WITH q4_paid AS (
  SELECT order_id, user_id, amount
  FROM orders
  WHERE created_at >= DATE '2026-10-01'
    AND created_at <  DATE '2027-01-01'
    AND status = 'paid'
)
SELECT user_id, SUM(amount) AS q4_rev
FROM q4_paid
GROUP BY user_id;`,
    'Include grain notes in CTE names so teammates know instantly if a row is an event, order, or user.',
    'What is the biggest practical win of well-named CTEs over deeply nested subqueries?',
    ['Runs on magic hardware', 'Top-to-bottom readability, easy step debugging & zero repeated logic', 'Bypasses permissions', 'Disables indexes'], 1,
    'You can SELECT * from any intermediate CTE in 2 seconds to pinpoint where counts jumped or dropped.',
    ['One clean logical transformation per CTE.', 'State each CTE’s row grain clearly.', 'Debug intermediate counts step by step.']),

  sq(9, 3, 'Recursive CTEs', 'Walk org trees, BOMs & gapless date calendars in pure SQL.', 'WITH RECURSIVE', 'Anchor UNION ALL Recursive step until empty',
    'Recursive CTEs solve problems normal joins can’t: traversing arbitrary-depth org charts, hardware bills of materials (BOM), referral trees, and generating continuous calendar date spines so zero-order days still show up cleanly.',
    'Following “who reports to whom?” down every floor of a company until you reach individual contributors.',
    'Always guard against cycles / max depth on messy real-world graphs!',
    ['Anchor', 'Cycle guard', 'Date spine'],
    `WITH RECURSIVE dates AS (
  SELECT DATE '2026-10-01' AS d
  UNION ALL
  SELECT (d + INTERVAL '1 day')::date
  FROM dates
  WHERE d < DATE '2026-10-31'
)
SELECT d FROM dates;`,
    'Include a `depth < 20` guard when walking user-editable parent/child tables to stop infinite loops.',
    'What are the two mandatory parts inside a Recursive CTE?',
    ['GROUP BY + HAVING', 'Anchor member + UNION ALL + Recursive member (with stop condition)', 'CROSS JOIN + LIMIT', 'DISTINCT + ORDER BY'], 1,
    'The anchor seeds level 0; the recursive query expands each next level until the stop condition halts.',
    ['Always include an explicit termination condition.', 'Add cycle/depth guards on graph data.', 'Great for gapless calendar spines before LEFT JOINing facts.']),

  sq(10, 3, 'Constraints, upserts & safe deletes', 'Keep tables clean under retries & protect prod from oops!', 'ON CONFLICT', 'Atomic upserts + previewed bounded DELETEs',
    'Big-company pipelines re-run constantly. Using primary/unique constraints plus `INSERT ... ON CONFLICT DO UPDATE` (upserts) makes loads idempotent. Before any DELETE/UPDATE in prod, preview exact rows with SELECT COUNT(*) inside a transaction!',
    'Upsert is like updating a contact card if their phone exists instead of creating duplicate cards every sync.',
    'Never run DELETE or UPDATE without a tested WHERE clause inside a transaction.',
    ['Upsert', 'ON CONFLICT', 'Safe DELETE'],
    `INSERT INTO daily_metrics (day, metric, val)
VALUES (DATE '2026-12-26', 'active_users', 4210)
ON CONFLICT (day, metric)
DO UPDATE SET val = EXCLUDED.val, updated_at = NOW();`,
    'For huge table purges, delete in small batched chunks (e.g., LIMIT 10000) to avoid locking prod!',
    'Why do data pipelines use `INSERT ... ON CONFLICT DO UPDATE` (upsert) instead of plain `INSERT`?',
    ['Bypasses schemas', 'Makes retried/replayed loads idempotent with zero duplicate rows', 'Deletes whole table', 'Slower'], 1,
    'Re-running a failed ETL job updates cleanly instead of crashing on duplicates or double-counting!',
    ['Enforce uniqueness at the DB level.', 'Use upserts so retries are safe.', 'Always SELECT-preview & wrap destructive DML in transactions.']),

  // ---- Stage 4: Analytical & Time-Series SQL (4) ----
  sq(11, 4, 'Window functions (OVER)', 'Compute rankings & totals WITHOUT collapsing rows!', 'OVER (...)', 'PARTITION BY groups · ORDER BY orders inside group',
    'GROUP BY shrinks 100 rows down to 1 summary row. Window functions compute an aggregate, rank, or rolling metric across related rows while KEEPING every individual row intact—perfect for % of user spend, latest status, or running totals.',
    'Putting a sticky note on each receipt showing “this is 24% of your monthly total” without throwing the receipts away.',
    'Window functions run right at SELECT time—after WHERE & GROUP BY!',
    ['OVER()', 'PARTITION BY', 'Row preserved'],
    `SELECT
  order_id,
  user_id,
  amount,
  ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY user_id), 1)
    AS pct_of_user_spend
FROM orders;`,
    'Remember: you can’t put window functions straight inside WHERE — wrap in a CTE or use QUALIFY.',
    'What is the key difference between `SUM(amount)` with `GROUP BY` vs `SUM(amount) OVER (PARTITION BY user_id)`?',
    ['Different math', 'Window keeps every individual row intact instead of collapsing into one row per group', 'Window skips NULLs', 'GROUP BY is newer'], 1,
    'Window functions attach group context directly alongside each detail row.',
    ['PARTITION BY defines the peer group; ORDER BY sequences it.', 'Filter window outputs in an outer CTE or QUALIFY.', 'Ideal for share-of-total, deduping & time series.']),

  sq(12, 4, 'Ranking & deduping (ROW_NUMBER / RANK)', 'Pick EXACTLY 1 latest row per account reliably.', 'RN = 1', 'ROW_NUMBER · RANK (gaps) · DENSE_RANK (no gaps)',
    'ROW_NUMBER() assigns unique 1,2,3… (the gold standard for deduplicating to the latest row per entity!). RANK() gives ties 1,1,3 (skips gap). DENSE_RANK() gives ties 1,1,2 (great for “top 3 salary tiers”). Always add a unique tie-breaker!',
    'Photo-finish race: ROW_NUMBER assigns lanes cleanly (1,2,3); DENSE_RANK hands out gold, gold, silver.',
    'Always add a deterministic tie-breaker (e.g., `updated_at DESC, event_id DESC`).',
    ['ROW_NUMBER', 'RANK', 'DENSE_RANK'],
    `WITH ranked AS (
  SELECT *,
    ROW_NUMBER() OVER (
      PARTITION BY canonical_id
      ORDER BY updated_at DESC, id DESC  -- deterministic tie-breaker!
    ) AS rn
  FROM accounts
)
SELECT * FROM ranked WHERE rn = 1;`,
    'Without a unique tie-breaker, re-running a dedupe query can randomly flip which tied row survives!',
    'Three products tie on sales [500, 500, 400]. Which function returns ranks [1, 1, 2]?',
    ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'LAG()'], 2,
    'DENSE_RANK leaves zero gaps after ties (1, 1, 2); RANK skips to 3; ROW_NUMBER gives 1, 2, 3.',
    ['Use ROW_NUMBER() = 1 for strict 1-row-per-entity deduping.', 'Use DENSE_RANK() for “top N values including ties.”', 'Always include a unique secondary tie-breaker.']),

  sq(13, 4, 'Offsets & deltas (LAG / LEAD)', 'Period-over-period growth & retention with zero self-joins.', 'LAG / LEAD', 'Peek at previous or next row in one clean scan',
    'LAG(col, 1) reads the previous row; LEAD(col, 1) peeks at the next row inside the same partition. Use them for MoM/WoW revenue growth, time between customer orders, and churn detection—far faster and cleaner than messy self-joins!',
    'Reading yesterday’s journal entry side-by-side with today’s without flipping across two binders.',
    'Guard divisions with `NULLIF(prev_val, 0)` so zero months never crash with divide-by-zero!',
    ['LAG', 'LEAD', 'NULLIF'],
    `SELECT
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_rev,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
    / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 1) AS mom_pct
FROM monthly_rev;`,
    'Always wrap denominators in NULLIF(..., 0) in growth-rate SQL.',
    'Which function lets you inspect the time gap until a user’s NEXT event without a self-join?',
    ['LAG()', 'LEAD()', 'COUNT(*)', 'UNION ALL'], 1,
    'LEAD(event_ts) looks forward to the subsequent row within the user’s ordered partition.',
    ['LAG looks backward; LEAD looks forward.', 'Guard growth denominators with NULLIF(prev, 0).', 'Ensure no missing dates skew offsets (join a date spine if needed!).']),

  sq(14, 4, 'Window frames (ROWS vs. RANGE)', 'Don’t let default RANGE silently bundle duplicate dates!', 'ROWS BETWEEN', 'Explicit physical row frames beat sneaky defaults',
    'When you write `OVER (ORDER BY day)` with NO frame clause, SQL quietly defaults to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`—bundling ALL tied rows on the same date together! Use explicit `ROWS BETWEEN` for exact row rolling averages.',
    'Counting exactly the last 7 daily bars (ROWS) vs. accidentally grouping tied timestamps together (RANGE).',
    'Write `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` explicitly for 7-row moving averages.',
    ['ROWS BETWEEN', 'RANGE BETWEEN', 'Rolling avg'],
    `SELECT
  day,
  orders,
  AVG(orders) OVER (
    ORDER BY day
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS rolling_7_day_avg
FROM daily_orders;`,
    'Always confirm one row per date before trusting a “7-day rolling average” using ROWS BETWEEN!',
    'Why does omitting the frame clause on `SUM(x) OVER (ORDER BY day)` sometimes jump strangely on duplicate dates?',
    ['Random bug', 'Default frame is RANGE, which sums ALL tied rows with the same `day` together', 'ORDER BY ignores dates', 'SUM fails on ints'], 1,
    'RANGE groups identical ORDER BY values; specify ROWS BETWEEN explicitly when you want exact row-by-row running totals.',
    ['Explicit ROWS BETWEEN beats implicit RANGE default.', 'Check date grain (1 row/day) before rolling averages.', 'Use UNBOUNDED FOLLOWING only when you intend full-partition lookahead.']),

  // ---- Stage 5: Advanced Patterns & Big-Company Logic (4) ----
  sq(15, 5, 'Gaps-and-islands (streaks & sessions)', 'Group consecutive logins or unchanged states effortlessly.', 'd − ROW_NUM', 'Consecutive dates minus seq = constant island key!',
    'One of the most famous big-company interview & analytics patterns: grouping contiguous streaks, user sessions, or unchanged subscription tiers. Subtracting ROW_NUMBER() from consecutive dates yields the EXACT same anchor date for every day in a streak!',
    'Two runners moving at the exact same pace stay the same distance apart—when a day is skipped, the gap shifts, starting a new island!',
    'Classic streak SQL: `date_col - ROW_NUMBER()::int AS island_id`.',
    ['Gaps & islands', 'Streaks', 'Sessionization'],
    `WITH tagged AS (
  SELECT user_id, active_day,
    active_day - ROW_NUMBER() OVER (
      PARTITION BY user_id ORDER BY active_day
    )::int AS island_id
  FROM (SELECT DISTINCT user_id, active_day FROM logins) d
)
SELECT user_id, MIN(active_day) AS start_d,
       MAX(active_day) AS end_d, COUNT(*) AS streak_days
FROM tagged
GROUP BY user_id, island_id;`,
    'Dedupe to DISTINCT `(user_id, active_day)` FIRST or multiple logins on one day break the streak math!',
    'In the gaps-and-islands trick, why must you run `DISTINCT` on `(user_id, active_day)` before computing `ROW_NUMBER()`?',
    ['To sort faster', 'Duplicate logins on the same day bump ROW_NUMBER twice and split one streak into fake islands', 'SQL requires it', 'Saves RAM only'], 1,
    'Clean 1-row-per-day grain ensures every consecutive day shifts both date and ROW_NUMBER by exactly +1.',
    ['Dedupe to 1 row per user per day first.', 'Subtract sequential rank to label each contiguous island.', 'GROUP BY (user_id, island_id) for start, end & streak length.']),

  sq(16, 5, 'Point-in-time / AS-OF joins (SCD Type 2)', 'Match every order to the FX rate or price active THEN.', 'valid_from ≤ t', 'Half-open [from, to) prevents overlaps & future leaks',
    'Joining an order to today’s price table quietly rewrites history whenever prices or FX rates change! Point-in-time (AS-OF) joins match event timestamp `t` against SCD Type 2 validity windows `[valid_from, valid_to)` so every metric reflects reality at that exact moment.',
    'Checking the exchange rate printed on the day you flew—not today’s rate six months later.',
    'Always use half-open windows (`>= valid_from AND < valid_to`) to prevent boundary double-matches.',
    ['AS-OF join', 'SCD Type 2', 'Half-open'],
    `SELECT o.order_id, o.amount_eur * fx.eur_to_usd AS amount_usd
FROM orders o
JOIN fx_rates fx
  ON fx.pair = 'EUR_USD'
 AND o.created_at >= fx.valid_from
 AND o.created_at <  COALESCE(fx.valid_to, TIMESTAMP '9999-12-31');`,
    'Never use `BETWEEN valid_from AND valid_to` when consecutive windows share an exact boundary timestamp!',
    'Why do data engineers prefer `>= valid_from AND < valid_to` over `BETWEEN` for SCD Type 2 joins?',
    ['Shorter to type', 'Prevents an event sitting right on a midnight boundary from matching BOTH old & new rows', 'Ignores NULLs', 'Bypasses indexes'], 1,
    'Half-open `[from, to)` guarantees every single timestamp maps to at most ONE validity window.',
    ['Never rewrite past revenue with today’s pricing/FX snapshot.', 'Use half-open `[valid_from, valid_to)` windows.', 'Verify zero overlapping validity intervals per key.']),

  sq(17, 5, 'Plans, SARGability & partition pruning', 'One `DATE(created_at)` wrapper triggers a billion-row scan!', 'Bare column', 'Keep partition/index columns untouched on the left',
    'SARGable means “Search ARGument-able”: the engine can prune partitions or seek an index directly. Wrapping a partitioned/indexed column in a function like `DATE(created_at) = ...` or `EXTRACT(YEAR FROM ...)` forces a full table scan. Always inspect `EXPLAIN`!',
    'Asking a librarian for “every book whose year-function equals 2026” forces checking every shelf instead of walking straight to the 2026 aisle.',
    'Rewrite function filters into bare half-open ranges: `>= start AND < next_start`.',
    ['SARGability', 'Partition prune', 'EXPLAIN'],
    `-- SLOW (kills partition pruning & indexes!)
WHERE DATE(created_at) = DATE '2026-10-01'

-- FAST (prunes straight to 1 partition/index range!)
WHERE created_at >= TIMESTAMP '2026-10-01 00:00:00'
  AND created_at <  TIMESTAMP '2026-10-02 00:00:00'`,
    'Check EXPLAIN / query plan whenever a query touches huge fact tables—watch for Seq Scan vs Index/Partition Scan!',
    'Which filter allows warehouse partition pruning & B-tree index seeks?',
    ['WHERE YEAR(event_ts) = 2026', 'WHERE DATE(event_ts) = "2026-10-01"', 'WHERE event_ts >= "2026-10-01" AND event_ts < "2026-11-01"', 'WHERE event_ts::text LIKE "2026-10%"'], 2,
    'Leaving `event_ts` bare lets the planner jump directly to the exact partition/index range.',
    ['Never wrap indexed/partitioned columns in functions in WHERE.', 'Read EXPLAIN plans to spot accidental full scans.', 'Partition by event_date; cluster by high-selectivity lookup keys.']),

  sq(18, 5, 'Big-Company Logic: Date → Type → Identity', 'How huge warehouses stay fast AND never double-count!', '3-step order', '1. Date prune → 2. Type narrow → 3. Identity dedupe',
    'When asked for “last quarter’s enterprise orders, deduplicated to latest account ID,” weak SQL joins billions of raw rows first. Strong SQL narrows in strict order: (1) SARGable date range prunes partitions, (2) event/status type drops noise before joins, (3) canonical identity mapping + ROW_NUMBER() = 1 prevents double-counting.',
    'Don’t sort every grain of sand on the beach before picking shells—block off one square meter (Date), keep only white shells (Type), and pick one pristine copy of each species (Identity).',
    'Date → Type → Identity cuts both cloud bill AND double-counting bugs together.',
    ['Date → Type → ID', 'Canonical ID', 'Dedupe'],
    `WITH filtered AS (
  SELECT event_id, raw_acct_id, amount, updated_at
  FROM events
  WHERE event_date >= DATE '2026-10-01'      -- 1. DATE FIRST
    AND event_date <  DATE '2027-01-01'
    AND event_type IN ('checkout_completed', 'invoice_paid') -- 2. TYPE
),
resolved AS (
  SELECT m.canonical_id, f.amount, f.updated_at,
    ROW_NUMBER() OVER (
      PARTITION BY m.canonical_id ORDER BY f.updated_at DESC, f.event_id DESC
    ) AS rn                                   -- 3. IDENTITY & DEDUPE
  FROM filtered f
  JOIN id_bridge m ON m.raw_id = f.raw_acct_id
)
SELECT canonical_id, amount FROM resolved WHERE rn = 1;`,
    'Demand Date → Type → Identity ordering anytime you prompt an AI to write analytics warehouse SQL!',
    'In big-company analytics SQL, why should Date & Type filtering happen BEFORE Identity joining & ranking?',
    ['Alphabetical order', 'Dramatically shrinks scanned rows & join explosion before expensive sorting/ranking', 'SQL forces it', 'Hides NULLs'], 1,
    'Pruning partitions and irrelevant events first cuts compute, memory, and double-count risk massively.',
    ['1. Bare Date range (partition pruning).', '2. Event/status Type narrowing (prevent join explosion).', '3. Canonical ID bridge + deterministic ROW_NUMBER() = 1.'])
];
