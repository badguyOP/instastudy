// ============================================================
// Annotated SVG Diagrams — Syllabus 1: Backend & Systems (23)
// ============================================================

const BG = '#faf8f4';
const FONT_UI = 'Hanken Grotesk, system-ui, sans-serif';
const FONT_MONO = 'IBM Plex Mono, monospace';

const box = (x, y, w, h, fill, stroke, rx = 9, sw = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const txt = (x, y, s, size = 11.5, fill = '#1b1a17', weight = 600, anchor = 'middle', font = FONT_UI) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const wrap = (title, body, accent = '#4338ca') => `
  <svg viewBox="0 0 560 300" role="img" aria-label="${title}">
    <defs>
      <marker id="arr-${accent.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="${accent}"/>
      </marker>
    </defs>
    <rect width="560" height="300" rx="12" fill="${BG}"/>
    ${txt(280, 26, title, 13, '#1b1a17', 700)}
    ${body}
  </svg>`;

const arrow = (x1, y1, x2, y2, color = '#4338ca', dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#arr-${color.slice(1)})"/>`;

export const BACKEND_DIAGRAMS = {
  // Module 1: Boundaries, Networking & Contracts
  'be-trust-boundary': () => wrap('Client vs. Server Trust Boundary', `
    ${box(28, 52, 206, 210, '#f1f5f9', '#64748b', 12)}
    ${txt(131, 76, 'UNTRUSTED CLIENT', 10.5, '#475569', 700, 'middle', FONT_MONO)}
    ${box(48, 94, 166, 36, '#fff', '#cbd5e1', 7)} ${txt(131, 117, 'localStorage.isPaid = true', 10.5, '#b91c1c', 600, 'middle', FONT_MONO)}
    ${box(48, 142, 166, 36, '#fff', '#cbd5e1', 7)} ${txt(131, 165, 'Forged price: 0.01', 10.5, '#b91c1c', 600, 'middle', FONT_MONO)}
    ${box(48, 190, 166, 36, '#fff', '#cbd5e1', 7)} ${txt(131, 213, 'DevTools / curl / replay', 10.5, '#475569', 500)}
    <line x1="280" y1="48" x2="280" y2="268" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>
    ${box(246, 134, 68, 30, '#dc2626', '#991b1b', 15)} ${txt(280, 153, 'VERIFY', 10, '#fff', 700, 'middle', FONT_MONO)}
    ${box(326, 52, 206, 210, '#ecfdf5', '#059669', 12)}
    ${txt(429, 76, 'TRUSTED SERVER', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${box(346, 94, 166, 36, '#fff', '#6ee7b7', 7)} ${txt(429, 117, 'Signed session / JWT check', 10.5, '#065f46', 600)}
    ${box(346, 142, 166, 36, '#fff', '#6ee7b7', 7)} ${txt(429, 165, 'DB lookup: plan & price', 10.5, '#065f46', 600)}
    ${box(346, 190, 166, 36, '#fff', '#6ee7b7', 7)} ${txt(429, 213, 'Recompute totals & limits', 10.5, '#065f46', 600)}
    ${txt(280, 286, 'Rule: Never enforce billing, permissions, or limits only in frontend JS.', 10.5, '#5f5b52', 500)}
  `, '#4338ca'),

  'be-http-contracts': () => wrap('HTTP Status Code Decision Map', `
    ${box(28, 52, 160, 210, '#eef2ff', '#4338ca', 10)}
    ${txt(108, 76, '2xx SUCCESS', 11, '#312e81', 700, 'middle', FONT_MONO)}
    ${box(42, 92, 132, 34, '#fff', '#c7d2fe', 7)} ${txt(108, 113, '200 OK / 201 Created', 10, '#1e1b4b', 600, 'middle', FONT_MONO)}
    ${box(42, 138, 132, 34, '#fff', '#c7d2fe', 7)} ${txt(108, 159, '202 Accepted (async)', 10, '#1e1b4b', 600, 'middle', FONT_MONO)}
    ${box(42, 184, 132, 34, '#fff', '#c7d2fe', 7)} ${txt(108, 205, '204 No Content', 10, '#1e1b4b', 600, 'middle', FONT_MONO)}
    ${box(200, 52, 170, 210, '#fff7ed', '#d97706', 10)}
    ${txt(285, 76, '4xx CLIENT FAULT', 11, '#92400e', 700, 'middle', FONT_MONO)}
    ${txt(214, 106, '400  Malformed syntax', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 129, '401  Not logged in', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 152, '403  Forbidden role/owner', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 175, '404  Not found / hidden', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 198, '409  Duplicate / conflict', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 221, '422  Failed schema rules', 10, '#78350f', 600, 'start', FONT_MONO)}
    ${txt(214, 244, '429  Rate limited', 10, '#b91c1c', 700, 'start', FONT_MONO)}
    ${box(382, 52, 150, 210, '#fef2f2', '#dc2626', 10)}
    ${txt(457, 76, '5xx SERVER FAULT', 11, '#991b1b', 700, 'middle', FONT_MONO)}
    ${box(396, 100, 122, 42, '#fff', '#fecaca', 7)} ${txt(457, 120, '500', 12, '#991b1b', 700, 'middle', FONT_MONO)} ${txt(457, 134, 'Internal bug', 9.5, '#7f1d1d', 500)}
    ${box(396, 158, 122, 42, '#fff', '#fecaca', 7)} ${txt(457, 178, '502 / 504', 11, '#991b1b', 700, 'middle', FONT_MONO)} ${txt(457, 192, 'Upstream timeout', 9.5, '#7f1d1d', 500)}
    ${txt(280, 286, 'Spec rule: Demand exact status codes—never return 200 { error: "..." }.', 10.5, '#5f5b52', 500)}
  `, '#4338ca'),

  'be-validation-cors': () => wrap('Strict Request Validation Gate & CORS', `
    ${box(24, 104, 106, 70, '#f1f5f9', '#64748b')}
    ${txt(77, 133, 'Incoming JSON', 10.5, '#1e293b', 700)}
    ${txt(77, 151, '{ email, role? }', 9.2, '#b91c1c', 600, 'middle', FONT_MONO)}
    ${arrow(130, 139, 162, 139, '#4338ca')}
    ${box(166, 76, 126, 126, '#eef2ff', '#4338ca', 10)}
    ${txt(229, 99, '1. Size + CORS', 10.5, '#312e81', 700)}
    ${txt(229, 122, 'Max body ≤ 1 MB', 9.5, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(229, 146, 'Origin allowlist', 9.5, '#4338ca', 600, 'middle', FONT_MONO)}
    ${txt(229, 170, '(not wildcard *)', 9.2, '#64748b', 500)}
    ${arrow(292, 139, 322, 139, '#4338ca')}
    ${box(326, 76, 128, 126, '#fff7ed', '#d97706', 10)}
    ${txt(390, 99, '2. Strict Schema', 10.5, '#92400e', 700)}
    ${txt(390, 124, 'extra = "forbid"', 9.8, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(390, 148, 'Type + min/max', 9.5, '#78350f', 500)}
    ${txt(390, 172, 'Reject "role"!', 9.8, '#dc2626', 700)}
    ${arrow(454, 118, 482, 102, '#4338ca')}
    ${arrow(454, 162, 482, 182, '#4338ca')}
    ${box(486, 78, 56, 46, '#059669', '#047857', 8)} ${txt(514, 105, 'Handler', 9.5, '#fff', 700)}
    ${box(486, 164, 56, 46, '#dc2626', '#991b1b', 8)} ${txt(514, 191, '422', 11, '#fff', 700, 'middle', FONT_MONO)}
    ${txt(280, 260, 'CORS protects browsers, NOT APIs—still validate auth & schema on the server.', 10.5, '#5f5b52', 500)}
  `, '#4338ca'),

  'be-secrets-env': () => wrap('Environment Isolation & Secret Flow', `
    ${['DEV (.env.local)', 'STAGING', 'PRODUCTION'].map((env, i) => {
      const x = 30 + i * 172;
      const col = ['#0284c7', '#d97706', '#059669'][i];
      const bg = ['#f0f9ff', '#fffbeb', '#ecfdf5'][i];
      return `${box(x, 60, 156, 126, bg, col, 10)}
              ${txt(x + 78, 86, env, 10.5, col, 700, 'middle', FONT_MONO)}
              ${txt(x + 78, 114, 'API_KEY = ...', 9.5, '#334155', 500, 'middle', FONT_MONO)}
              ${txt(x + 78, 136, 'DB_URL = ...', 9.5, '#334155', 500, 'middle', FONT_MONO)}
              ${txt(x + 78, 160, 'Isolated store', 9.5, col, 600)}`;
    }).join('')}
    ${box(30, 210, 240, 56, '#fef2f2', '#dc2626', 10)}
    ${txt(150, 234, 'NEVER in client bundle', 11, '#991b1b', 700)}
    ${txt(150, 252, 'VITE_* / NEXT_PUBLIC_* = PUBLIC!', 9.5, '#b91c1c', 600, 'middle', FONT_MONO)}
    ${box(290, 210, 240, 56, '#eef2ff', '#4338ca', 10)}
    ${txt(410, 234, 'Git Hygiene', 11, '#312e81', 700)}
    ${txt(410, 252, '.env in .gitignore · commit .env.example', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
  `, '#4338ca'),

  // Module 2: AuthN, AuthZ & Abuse Protection
  'be-authn-authz': () => wrap('Authentication (Who) vs. Authorization (What)', `
    ${box(32, 86, 136, 116, '#f5f3ff', '#6d28d9', 10)}
    ${txt(100, 112, '1. AuthN', 12, '#4c1d95', 700)}
    ${txt(100, 134, 'Verify identity', 10.5, '#5b21b6', 500)}
    ${txt(100, 158, 'JWT / Session', 9.8, '#334155', 600, 'middle', FONT_MONO)}
    ${txt(100, 182, 'Fail → 401', 10, '#dc2626', 700, 'middle', FONT_MONO)}
    ${arrow(168, 144, 206, 144, '#6d28d9')}
    ${box(210, 86, 146, 116, '#eef2ff', '#4338ca', 10)}
    ${txt(283, 112, '2. AuthZ', 12, '#312e81', 700)}
    ${txt(283, 134, 'Verify permission', 10.5, '#4338ca', 500)}
    ${txt(283, 158, 'Role + Owner ID', 9.8, '#334155', 600, 'middle', FONT_MONO)}
    ${txt(283, 182, 'Fail → 403', 10, '#dc2626', 700, 'middle', FONT_MONO)}
    ${arrow(356, 144, 394, 144, '#6d28d9')}
    ${box(398, 86, 130, 116, '#ecfdf5', '#059669', 10)}
    ${txt(463, 112, '3. Tenant Row', 12, '#065f46', 700)}
    ${txt(463, 134, 'Scoped query', 10.5, '#047857', 500)}
    ${txt(463, 158, 'WHERE org=...', 9.5, '#065f46', 600, 'middle', FONT_MONO)}
    ${txt(463, 182, 'Allow → 200', 10, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(280, 248, 'Being logged in (401 passed) does NOT mean you own the resource (403 check).', 10.5, '#5f5b52', 500)}
  `, '#6d28d9'),

  'be-idor': () => wrap('IDOR Attack: Changing One Number', `
    ${box(30, 62, 224, 188, '#fef2f2', '#dc2626', 10)}
    ${txt(142, 88, 'VULNERABLE HANDLER', 10.5, '#991b1b', 700, 'middle', FONT_MONO)}
    ${txt(142, 116, 'GET /invoices/12 → 200 (yours)', 9.5, '#334155', 500, 'middle', FONT_MONO)}
    ${txt(142, 140, 'GET /invoices/13 → 200 (LEAK!)', 9.5, '#b91c1c', 700, 'middle', FONT_MONO)}
    ${box(48, 162, 188, 66, '#fff', '#fecaca', 7)}
    ${txt(142, 188, 'SELECT * FROM invoices', 9.2, '#7f1d1d', 600, 'middle', FONT_MONO)}
    ${txt(142, 208, 'WHERE id = $1', 9.2, '#b91c1c', 700, 'middle', FONT_MONO)}
    ${box(306, 62, 224, 188, '#ecfdf5', '#059669', 10)}
    ${txt(418, 88, 'SAFE SCOPED HANDLER', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(418, 116, 'user_id from signed token', 9.5, '#047857', 600)}
    ${txt(418, 140, 'GET /invoices/13 → 404/403', 9.5, '#059669', 700, 'middle', FONT_MONO)}
    ${box(324, 162, 188, 66, '#fff', '#6ee7b7', 7)}
    ${txt(418, 188, 'SELECT * FROM invoices', 9.2, '#065f46', 600, 'middle', FONT_MONO)}
    ${txt(418, 208, 'WHERE id=$1 AND user_id=$2', 9.2, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(280, 278, 'Always scope queries by server-verified user_id / tenant_id.', 10.5, '#5f5b52', 500)}
  `, '#dc2626'),

  'be-rate-limit': () => wrap('Why In-Memory Rate Limits Break at Scale', `
    ${box(214, 46, 132, 42, '#eef2ff', '#4338ca', 8)}
    ${txt(280, 71, 'Load Balancer', 11, '#312e81', 700)}
    ${arrow(240, 88, 128, 126, '#4338ca')}
    ${arrow(320, 88, 432, 126, '#4338ca')}
    ${box(40, 128, 174, 72, '#fff7ed', '#d97706', 9)}
    ${txt(127, 152, 'Server A (RAM dict)', 10.5, '#92400e', 700)}
    ${txt(127, 174, 'count = 1 / 5', 10, '#b45309', 600, 'middle', FONT_MONO)}
    ${box(346, 128, 174, 72, '#fff7ed', '#d97706', 9)}
    ${txt(433, 152, 'Server B (RAM dict)', 10.5, '#92400e', 700)}
    ${txt(433, 174, 'count = 1 / 5', 10, '#b45309', 600, 'middle', FONT_MONO)}
    ${arrow(160, 200, 232, 226, '#059669')}
    ${arrow(400, 200, 328, 226, '#059669')}
    ${box(176, 220, 208, 52, '#ecfdf5', '#059669', 10)}
    ${txt(280, 243, 'Shared Redis Counter', 11, '#065f46', 700)}
    ${txt(280, 260, 'Atomic INCR + TTL → 429', 9.5, '#047857', 600, 'middle', FONT_MONO)}
  `, '#059669'),

  'be-prompt-security': () => wrap('Prompt Injection Defense Layers', `
    ${box(28, 58, 120, 180, '#f5f3ff', '#6d28d9', 10)}
    ${txt(88, 84, 'System', 11, '#4c1d95', 700)}
    ${txt(88, 102, 'Policy', 11, '#4c1d95', 700)}
    ${txt(88, 140, 'Assume it', 9.5, '#6b21a8', 500)}
    ${txt(88, 155, 'CAN leak!', 9.5, '#b91c1c', 700)}
    ${txt(88, 185, 'No secrets', 9.5, '#6b21a8', 600)}
    ${txt(88, 200, 'in prompt', 9.5, '#6b21a8', 600)}
    ${arrow(148, 148, 174, 148, '#6d28d9')}
    ${box(178, 58, 168, 180, '#fff7ed', '#d97706', 10)}
    ${txt(262, 84, 'Delimited Input', 11, '#92400e', 700)}
    ${box(194, 104, 136, 62, '#fff', '#fdba74', 7)}
    ${txt(262, 126, '<user_doc>', 9.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(262, 142, 'untrusted text...', 9, '#64748b', 500)}
    ${txt(262, 156, '</user_doc>', 9.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(262, 194, 'Treat as DATA,', 9.8, '#92400e', 600)}
    ${txt(262, 210, 'never instructions', 9.8, '#92400e', 600)}
    ${arrow(346, 148, 372, 148, '#6d28d9')}
    ${box(376, 58, 156, 180, '#ecfdf5', '#059669', 10)}
    ${txt(454, 84, 'Output Gate', 11, '#065f46', 700)}
    ${txt(454, 120, 'Schema validation', 9.8, '#047857', 600)}
    ${txt(454, 148, 'Tool allowlist', 9.8, '#047857', 600)}
    ${txt(454, 176, 'Server AuthZ', 9.8, '#047857', 600)}
    ${txt(454, 204, 'before action', 9.8, '#047857', 600)}
    ${txt(280, 272, 'Never rely on wording alone to block tools—gate tool calls in deterministic code.', 10.2, '#5f5b52', 500)}
  `, '#6d28d9'),

  // Module 3: Databases, State & Migrations
  'be-relational': () => wrap('Relational Modeling: 1:N & N:M Joins', `
    ${box(28, 72, 134, 124, '#eef2ff', '#4338ca', 10)}
    ${txt(95, 96, 'users', 11.5, '#312e81', 700, 'middle', FONT_MONO)}
    ${txt(42, 124, 'PK  id', 9.5, '#4338ca', 700, 'start', FONT_MONO)}
    ${txt(42, 146, '    email (uniq)', 9.2, '#334155', 500, 'start', FONT_MONO)}
    ${txt(42, 168, '    plan', 9.2, '#334155', 500, 'start', FONT_MONO)}
    ${arrow(162, 128, 208, 128, '#4338ca')}
    ${txt(185, 118, '1 : N', 9.5, '#4338ca', 700, 'middle', FONT_MONO)}
    ${box(212, 72, 142, 124, '#f0f9ff', '#0284c7', 10)}
    ${txt(283, 96, 'projects', 11.5, '#075985', 700, 'middle', FONT_MONO)}
    ${txt(226, 124, 'PK  id', 9.5, '#0284c7', 700, 'start', FONT_MONO)}
    ${txt(226, 146, 'FK  user_id (idx)', 9.2, '#0369a1', 700, 'start', FONT_MONO)}
    ${txt(226, 168, '    title', 9.2, '#334155', 500, 'start', FONT_MONO)}
    ${arrow(354, 128, 398, 128, '#4338ca')}
    ${txt(376, 118, 'N : M', 9.5, '#4338ca', 700, 'middle', FONT_MONO)}
    ${box(402, 72, 130, 124, '#ecfdf5', '#059669', 10)}
    ${txt(467, 96, 'project_tags', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${txt(416, 126, 'FK  project_id', 9.2, '#047857', 600, 'start', FONT_MONO)}
    ${txt(416, 148, 'FK  tag_id', 9.2, '#047857', 600, 'start', FONT_MONO)}
    ${txt(416, 170, 'PK (both)', 9.2, '#065f46', 700, 'start', FONT_MONO)}
    ${box(80, 224, 400, 44, '#fff7ed', '#d97706', 9)}
    ${txt(280, 250, 'Index foreign keys & WHERE columns—avoid full table scans on large lists.', 10.5, '#92400e', 600)}
  `, '#4338ca'),

  'be-rls': () => wrap('Defense in Depth: App Check + DB RLS', `
    ${box(32, 108, 120, 74, '#f1f5f9', '#64748b', 9)}
    ${txt(92, 140, 'API Handler', 11, '#1e293b', 700)}
    ${txt(92, 158, 'Bug: forgot WHERE', 9.2, '#dc2626', 600)}
    ${arrow(152, 145, 198, 145, '#0f766e')}
    ${box(202, 74, 164, 142, '#ccfbf1', '#0f766e', 10)}
    ${txt(284, 100, 'Postgres RLS Policy', 11, '#134e4a', 700)}
    ${box(218, 118, 132, 54, '#fff', '#5eead4', 7)}
    ${txt(284, 140, 'USING (', 9.5, '#0f766e', 700, 'middle', FONT_MONO)}
    ${txt(284, 158, 'owner_id = auth.uid()', 9, '#0f766e', 600, 'middle', FONT_MONO)}
    ${txt(284, 196, 'Enforced on EVERY query', 9.5, '#115e59', 600)}
    ${arrow(366, 145, 412, 145, '#0f766e')}
    ${box(416, 100, 114, 90, '#ecfdf5', '#059669', 9)}
    ${txt(473, 132, 'Only user’s', 10.5, '#065f46', 700)}
    ${txt(473, 150, 'own rows', 10.5, '#065f46', 700)}
    ${txt(473, 170, 'returned', 9.5, '#047857', 500)}
    ${txt(280, 260, 'Second line of defense: even if an endpoint omits a filter, data stays isolated.', 10.5, '#5f5b52', 500)}
  `, '#0f766e'),

  'be-migrations': () => wrap('Safe Zero-Downtime Schema Evolution', `
    ${['001 Add col\n(nullable)', '002 Backfill\nexisting rows', '003 Dual-write\nnew code', '004 Set NOT NULL\n& drop old'].map((lbl, i) => {
      const x = 28 + i * 132;
      const lines = lbl.split('\n');
      return `${box(x, 86, 114, 90, i === 3 ? '#ecfdf5' : '#eef2ff', i === 3 ? '#059669' : '#4338ca', 10)}
              ${txt(x + 57, 118, lines[0], 10, i === 3 ? '#065f46' : '#312e81', 700, 'middle', FONT_MONO)}
              ${txt(x + 57, 140, lines[1], 9.5, '#475569', 500)}
              ${i < 3 ? arrow(x + 114, 131, x + 130, 131, '#4338ca') : ''}`;
    }).join('')}
    ${box(60, 206, 440, 56, '#fff7ed', '#d97706', 9)}
    ${txt(280, 230, 'Expand → Migrate → Contract', 11.5, '#92400e', 700)}
    ${txt(280, 248, 'Test: wipe empty DB → run all migrations from 001 → must succeed cleanly.', 9.8, '#78350f', 500)}
  `, '#4338ca'),

  'be-transactions': () => wrap('Atomic Transactions: All or Nothing', `
    ${box(40, 62, 480, 128, '#eef2ff', '#4338ca', 12, 2)}
    ${txt(280, 86, 'BEGIN TRANSACTION', 10.5, '#312e81', 700, 'middle', FONT_MONO)}
    ${box(70, 104, 180, 56, '#fff', '#818cf8', 8)}
    ${txt(160, 128, '1. Deduct quota −1', 10.5, '#1e1b4b', 700)}
    ${txt(160, 146, 'WHERE credits > 0', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${arrow(250, 132, 304, 132, '#4338ca')}
    ${box(308, 104, 180, 56, '#fff', '#818cf8', 8)}
    ${txt(398, 128, '2. Insert usage row', 10.5, '#1e1b4b', 700)}
    ${txt(398, 146, 'INSERT INTO jobs...', 9.2, '#4338ca', 600, 'middle', FONT_MONO)}
    ${arrow(180, 190, 140, 224, '#059669')}
    ${arrow(380, 190, 420, 224, '#dc2626')}
    ${box(50, 226, 200, 46, '#ecfdf5', '#059669', 9)} ${txt(150, 253, 'Both succeed → COMMIT', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${box(310, 226, 200, 46, '#fef2f2', '#dc2626', 9)} ${txt(410, 253, 'Either fails → ROLLBACK', 10.5, '#991b1b', 700, 'middle', FONT_MONO)}
  `, '#4338ca'),

  // Module 4: Async Execution, Time & Failure Handling
  'be-sync-async': () => wrap('Sync Request vs. Async Job Lifecycle', `
    ${box(28, 56, 504, 72, '#fef2f2', '#dc2626', 10)}
    ${txt(44, 80, 'SYNC (Hangs on 30s LLM/PDF):', 10, '#991b1b', 700, 'start', FONT_MONO)}
    ${txt(44, 106, 'Client ── POST /generate ────────── [waiting 30s...] ── 504 Timeout!', 9.8, '#7f1d1d', 500, 'start', FONT_MONO)}
    ${box(28, 150, 504, 118, '#ecfdf5', '#059669', 10)}
    ${txt(44, 174, 'ASYNC (Instant 202 + Job ID):', 10, '#065f46', 700, 'start', FONT_MONO)}
    ${['queued', 'running', 'done / failed'].map((st, i) => {
      const x = 158 + i * 124;
      const fill = i === 2 ? '#059669' : '#fff';
      const fg = i === 2 ? '#fff' : '#065f46';
      return `${box(x, 198, 104, 38, fill, '#059669', 19)} ${txt(x + 52, 221, st, 10, fg, 700, 'middle', FONT_MONO)} ${i < 2 ? arrow(x + 104, 217, x + 122, 217, '#059669') : ''}`;
    }).join('')}
    ${box(44, 198, 92, 38, '#fff', '#059669', 8)} ${txt(90, 221, '202 {id}', 10, '#065f46', 700, 'middle', FONT_MONO)}
    ${arrow(136, 217, 156, 217, '#059669')}
    ${txt(280, 256, 'Poll GET /jobs/:id or stream status via SSE / WebSocket.', 9.8, '#047857', 600)}
  `, '#059669'),

  'be-queues': () => wrap('Producer → Queue → Worker + Dead-Letter', `
    ${box(28, 98, 98, 56, '#eef2ff', '#4338ca', 9)} ${txt(77, 130, 'API Producer', 10.5, '#312e81', 700)}
    ${arrow(126, 126, 158, 126, '#4338ca')}
    ${box(162, 92, 148, 68, '#fff7ed', '#d97706', 10)}
    ${txt(236, 114, 'Job Queue', 10.5, '#92400e', 700)}
    ${[0, 1, 2].map((i) => box(178 + i * 40, 126, 32, 22, '#fbbf24', '#b45309', 4)).join('')}
    ${arrow(310, 112, 348, 90, '#4338ca')}
    ${arrow(310, 140, 348, 162, '#4338ca')}
    ${box(352, 62, 114, 48, '#ecfdf5', '#059669', 9)} ${txt(409, 90, 'Worker 1 (LLM)', 10, '#065f46', 700)}
    ${box(352, 138, 114, 48, '#ecfdf5', '#059669', 9)} ${txt(409, 166, 'Worker 2 (PDF)', 10, '#065f46', 700)}
    ${arrow(409, 186, 409, 214, '#dc2626', '4 3')}
    ${box(306, 218, 206, 48, '#fef2f2', '#dc2626', 9)}
    ${txt(409, 240, 'Dead-Letter Queue (DLQ)', 10.5, '#991b1b', 700)}
    ${txt(409, 256, 'Failed after max retries → alert', 9, '#7f1d1d', 500)}
    ${txt(150, 244, 'Enforce per-job timeouts!', 10, '#5f5b52', 600)}
  `, '#4338ca'),

  'be-idempotency': () => wrap('Idempotency Keys Stop Double Charges', `
    ${box(28, 66, 178, 174, '#f1f5f9', '#64748b', 10)}
    ${txt(117, 92, 'Client Retry', 11, '#1e293b', 700)}
    ${txt(117, 122, 'Attempt 1 (timeout)', 9.8, '#475569', 500)}
    ${txt(117, 142, 'Key: idem_8f9a', 9.8, '#4338ca', 700, 'middle', FONT_MONO)}
    ${txt(117, 182, 'Attempt 2 (same key)', 9.8, '#475569', 500)}
    ${txt(117, 202, 'Key: idem_8f9a', 9.8, '#4338ca', 700, 'middle', FONT_MONO)}
    ${arrow(206, 132, 246, 132, '#4338ca')}
    ${arrow(206, 192, 246, 192, '#059669')}
    ${box(250, 66, 282, 174, '#eef2ff', '#4338ca', 10)}
    ${txt(391, 92, 'Server + Unique Key Table', 11, '#312e81', 700)}
    ${box(268, 108, 246, 46, '#fff', '#818cf8', 7)}
    ${txt(391, 135, 'Not seen → execute & save response', 9.6, '#1e1b4b', 600)}
    ${box(268, 168, 246, 46, '#ecfdf5', '#059669', 7)}
    ${txt(391, 195, 'Already seen → return cached result!', 9.6, '#065f46', 700)}
    ${txt(280, 272, 'Without idempotency, every network retry risks duplicate rows or double billing.', 10.2, '#5f5b52', 500)}
  `, '#4338ca'),

  'be-retries-logs': () => wrap('Exponential Backoff + Jitter & Request ID', `
    ${txt(150, 56, 'Retry Wait Times (Exponential + Jitter)', 10.5, '#334155', 700)}
    ${[1, 2, 4, 8].map((h, i) => {
      const x = 44 + i * 62;
      const bh = h * 15;
      return `<rect x="${x}" y="${208 - bh}" width="38" height="${bh}" rx="5" fill="#4338ca" opacity="${0.45 + i * 0.17}"/>
              ${txt(x + 19, 226, `${h}s±`, 9.8, '#312e81', 600, 'middle', FONT_MONO)}`;
    }).join('')}
    <line x1="34" y1="208" x2="290" y2="208" stroke="#94a3b8" stroke-width="1.4"/>
    ${txt(162, 250, 'Jitter prevents thundering herd', 9.5, '#5f5b52', 500)}
    ${box(316, 60, 218, 192, '#111827', '#374151', 10)}
    ${txt(425, 86, 'Structured JSON Log', 10.5, '#93c5fd', 700, 'middle', FONT_MONO)}
    ${txt(332, 118, '{ "req_id": "req_92f",', 9.2, '#d1fae5', 500, 'start', FONT_MONO)}
    ${txt(332, 138, '  "user_id": "u_41",', 9.2, '#d1fae5', 500, 'start', FONT_MONO)}
    ${txt(332, 158, '  "route": "/v1/eval",', 9.2, '#d1fae5', 500, 'start', FONT_MONO)}
    ${txt(332, 178, '  "status": 502,', 9.2, '#fca5a5', 600, 'start', FONT_MONO)}
    ${txt(332, 198, '  "retry": 2,', 9.2, '#fde68a', 500, 'start', FONT_MONO)}
    ${txt(332, 218, '  "latency_ms": 1840 }', 9.2, '#d1fae5', 500, 'start', FONT_MONO)}
  `, '#4338ca'),

  // Module 5: Applied DSA
  'be-big-o': () => wrap('Spotting O(n²) vs. O(n) & O(log n)', `
    <line x1="58" y1="234" x2="516" y2="234" stroke="#64748b" stroke-width="1.6"/>
    <line x1="58" y1="234" x2="58" y2="54" stroke="#64748b" stroke-width="1.6"/>
    <path d="M58 234 Q180 220 262 62" fill="none" stroke="#dc2626" stroke-width="2.8"/>
    <path d="M58 234 Q240 200 500 132" fill="none" stroke="#d97706" stroke-width="2.4"/>
    <path d="M58 234 Q210 218 504 202" fill="none" stroke="#059669" stroke-width="2.4"/>
    <line x1="58" y1="226" x2="504" y2="226" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/>
    ${txt(274, 72, 'O(n²) nested loop!', 10.5, '#dc2626', 700, 'start', FONT_MONO)}
    ${txt(442, 126, 'O(n) scan', 10, '#d97706', 700, 'middle', FONT_MONO)}
    ${txt(446, 194, 'O(log n) index', 10, '#059669', 700, 'middle', FONT_MONO)}
    ${txt(446, 220, 'O(1) hash map', 10, '#0284c7', 700, 'middle', FONT_MONO)}
    ${txt(286, 260, 'Input size n (rows / tokens / users)', 10.5, '#475569', 600)}
    ${txt(280, 282, 'At n = 10,000: O(n) = 10k ops · O(n²) = 100,000,000 ops!', 10, '#991b1b', 600, 'middle', FONT_MONO)}
  `, '#dc2626'),

  'be-core-structures': () => wrap('5 Core Structures You Prompt For', `
    ${[
      ['Hash Map / Dict', 'O(1) lookup, cache, count', '#4338ca', '#eef2ff'],
      ['Set', 'Dedup & instant membership', '#0284c7', '#f0f9ff'],
      ['Queue (FIFO)', 'Background job workers', '#059669', '#ecfdf5'],
      ['Stack (LIFO)', 'Nested JSON / tag parsing', '#d97706', '#fffbeb'],
      ['Sliding Window', 'Rate limits & text chunks', '#be123c', '#fff1f2']
    ].map(([name, use, col, bg], i) => {
      const y = 46 + i * 48;
      return `${box(40, y, 480, 40, bg, col, 8)}
              ${txt(62, y + 25, name, 11, col, 700, 'start', FONT_MONO)}
              ${txt(502, y + 25, use, 10.5, '#334155', 500, 'end')}`;
    }).join('')}
  `, '#4338ca'),

  'be-chunking': () => wrap('Sliding-Window Text Chunking with Overlap', `
    ${box(36, 70, 488, 36, '#e2e8f0', '#64748b', 6)}
    ${txt(280, 93, 'Source document tokens [0 … 1,200]', 10.5, '#1e293b', 600, 'middle', FONT_MONO)}
    ${box(36, 128, 198, 42, '#dbeafe', '#2563eb', 7)} ${txt(135, 153, 'Chunk 1 (0–400)', 10, '#1e3a8a', 700, 'middle', FONT_MONO)}
    ${box(196, 182, 198, 42, '#ede9fe', '#6d28d9', 7)} ${txt(295, 207, 'Chunk 2 (320–720)', 10, '#4c1d95', 700, 'middle', FONT_MONO)}
    ${box(356, 128, 168, 42, '#ccfbf1', '#0f766e', 7)} ${txt(440, 153, 'Chunk 3 (640–1040)', 10, '#134e4a', 700, 'middle', FONT_MONO)}
    <rect x="196" y="128" width="38" height="96" fill="#f59e0b" opacity="0.22"/>
    ${txt(215, 250, 'Overlap (80 tok)', 9.5, '#b45309', 700, 'middle', FONT_MONO)}
    ${txt(280, 276, 'Overlap prevents splitting a key sentence or answer right across a boundary.', 10.2, '#5f5b52', 500)}
  `, '#6d28d9'),

  // Module 6: Testing, Structured Outputs & AI Evals
  'be-det-vs-llm': () => wrap('Put Hard Rules in Code, Judgment in LLM', `
    ${box(30, 56, 236, 200, '#ecfdf5', '#059669', 10)}
    ${txt(148, 82, 'DETERMINISTIC CODE', 10.5, '#065f46', 700, 'middle', FONT_MONO)}
    ${['Math & billing totals', 'Permissions & AuthZ', 'JSON schema validation', 'Dates, quotas, rate limits', 'DB writes & transactions'].map((s, i) =>
      `${txt(50, 118 + i * 26, `✓  ${s}`, 10.5, '#064e3b', 600, 'start')}`
    ).join('')}
    ${box(294, 56, 236, 200, '#f5f3ff', '#6d28d9', 10)}
    ${txt(412, 82, 'LLM JUDGMENT', 10.5, '#4c1d95', 700, 'middle', FONT_MONO)}
    ${['Summarizing messy notes', 'Classifying user intent', 'Extracting unstructured info', 'Drafting & tone matching', 'Rubric-based evaluation'].map((s, i) =>
      `${txt(314, 118 + i * 26, `◆  ${s}`, 10.5, '#4c1d95', 600, 'start')}`
    ).join('')}
    ${txt(280, 282, 'Golden rule: If a bug costs money or leaks data, enforce it in code.', 10.5, '#5f5b52', 600)}
  `, '#059669'),

  'be-structured-out': () => wrap('Structured Output Verification Pipeline', `
    ${['LLM Raw\nOutput', 'Strict JSON\nSchema Parse', 'Business Rules\nCheck', 'Safe DB\nWrite'].map((lbl, i) => {
      const x = 26 + i * 134;
      const lines = lbl.split('\n');
      const cols = ['#6d28d9', '#d97706', '#0284c7', '#059669'];
      const bgs = ['#f5f3ff', '#fffbeb', '#f0f9ff', '#ecfdf5'];
      return `${box(x, 96, 112, 72, bgs[i], cols[i], 10)}
              ${txt(x + 56, 128, lines[0], 10.5, cols[i], 700)}
              ${txt(x + 56, 146, lines[1], 10, '#334155', 500)}
              ${i < 3 ? arrow(x + 112, 132, x + 132, 132, '#4338ca') : ''}`;
    }).join('')}
    ${arrow(216, 168, 216, 206, '#dc2626', '4 3')}
    ${box(122, 210, 188, 52, '#fef2f2', '#dc2626', 9)}
    ${txt(216, 232, 'Malformed? Reject & retry once', 10, '#991b1b', 700)}
    ${txt(216, 249, 'Never save raw prose into DB', 9.2, '#7f1d1d', 500)}
  `, '#4338ca'),

  'be-test-layers': () => wrap('Testing Pyramid for AI-Backed APIs', `
    <polygon points="280,52 178,130 382,130" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
    ${txt(280, 108, 'LLM Evals', 10.5, '#4c1d95', 700)}
    ${txt(280, 122, '(Golden set)', 9, '#6b21a8', 500)}
    <polygon points="168,138 392,138 438,198 122,198" fill="#eef2ff" stroke="#4338ca" stroke-width="1.8"/>
    ${txt(280, 167, 'Integration Tests (Mocked LLM)', 11, '#312e81', 700)}
    ${txt(280, 184, 'API routes + AuthZ + real test DB', 9.5, '#4338ca', 500)}
    <polygon points="112,206 448,206 492,262 68,262" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    ${txt(280, 233, 'Unit Tests (Fast & Free)', 11.5, '#065f46', 700)}
    ${txt(280, 250, 'Pure logic, validators, math, chunking', 9.5, '#047857', 500)}
    ${txt(280, 286, 'Mock LLM APIs in CI so 95% of tests run in milliseconds with zero token cost.', 10, '#5f5b52', 500)}
  `, '#4338ca'),

  'be-evals': () => wrap('LLM Eval & Prompt A/B Regression Loop', `
    ${box(28, 72, 146, 134, '#eef2ff', '#4338ca', 10)}
    ${txt(101, 96, 'Golden Test Set', 10.5, '#312e81', 700)}
    ${txt(101, 122, '• Happy paths', 9.8, '#334155', 500)}
    ${txt(101, 144, '• Edge / weak cases', 9.8, '#334155', 500)}
    ${txt(101, 166, '• Injection probes', 9.8, '#b91c1c', 600)}
    ${arrow(174, 138, 206, 138, '#4338ca')}
    ${box(210, 72, 144, 134, '#fff7ed', '#d97706', 10)}
    ${txt(282, 96, 'Graders', 10.5, '#92400e', 700)}
    ${txt(282, 124, '1. Code checks', 9.8, '#78350f', 600)}
    ${txt(282, 146, '   (JSON, regex)', 9, '#78350f', 500)}
    ${txt(282, 172, '2. Rubric / Judge', 9.8, '#78350f', 600)}
    ${arrow(354, 138, 386, 138, '#4338ca')}
    ${box(390, 72, 142, 134, '#ecfdf5', '#059669', 10)}
    ${txt(461, 96, 'Separate Metrics', 10.5, '#065f46', 700)}
    ${txt(461, 124, 'Schema pass: 99%', 9.5, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(461, 148, 'False refuse: 2%', 9.5, '#047857', 600, 'middle', FONT_MONO)}
    ${txt(461, 172, 'Inject block: 100%', 9.5, '#059669', 700, 'middle', FONT_MONO)}
    ${box(126, 228, 308, 42, '#f5f3ff', '#6d28d9', 9)}
    ${txt(280, 253, 'A/B Prompt v1 vs v2 → ship only when metrics improve', 10.2, '#4c1d95', 700)}
  `, '#6d28d9')
};
