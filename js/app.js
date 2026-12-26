// ============================================================
// InstaStudy — Main Application Controller
// Zero-build ES module SPA for InstaXiv-style syllabus study
// ============================================================
import { SYLLABUS_META, TRACKS, TOPICS, UNITS, CARDS } from '../data/syllabus.js';
import { ICONS, escapeHtml, renderCarousel, renderStudyCard } from './renderers.js';
import { DIAGRAM_BUILDERS } from './diagrams.js';
import { downloadCardPdf, openPrintableStudySheet } from './pdf.js';
import { initAllSimulators, updateSimulator, handleSimClick } from './simulators.js';

const STORAGE_KEY = 'instastudy_state_v1';

const DEFAULT_STATE = {
  theme: 'dark', // 'dark' | 'light' | 'system'
  handle: 'curious-learner',
  liked: [],
  saved: [],
  mastered: [],
  readCards: [], // cards swiped past slide 2
  topicPrefs: {}, // { [topicId]: 'follow' | 'mute' }
  hideMastered: false,
  quizAnswers: {}, // { [cardId]: optionIndex }
  notes: {
    'be-1-1': [
      {
        id: 'seed-note-1',
        slide: 3,
        author: 'Study hint',
        text: 'Always ask AI to derive user_id from session and recompute prices/limits server-side—test with curl before shipping.',
        createdAt: '2026-12-26'
      }
    ],
    'p2p-1-3': [
      {
        id: 'seed-note-2',
        slide: 3,
        author: 'RTX 5060 note',
        text: 'With 8 GB VRAM, budget ~4.5 GB weights + ~1 GB KV + ~1 GB CUDA scratch = ~6.5 GB safe target.',
        createdAt: '2026-12-26'
      }
    ]
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      topicPrefs: parsed.topicPrefs || {},
      quizAnswers: parsed.quizAnswers || {},
      notes: parsed.notes || {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
const saveState = () => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
};

// Ephemeral UI state
const ui = {
  route: 'feed',
  track: 'all', // 'all' | 'backend' | 'p2p'
  feedTab: 'all', // 'all' | 'inprogress' | 'unseen' | 'topics'
  feedTopic: 'all',
  sortBy: 'syllabus', // 'syllabus' | 'shortest' | 'deepest' | 'liked'
  difficultyFilter: 'all', // 'all' | 'Foundation' | 'Core' | 'Advanced'
  exploreQuery: '',
  exploreTopic: 'all',
  libraryTab: 'map', // 'map' | 'saved' | 'mastered' | 'notes'
  slides: {}, // { [cardId]: currentSlideIndex }
  expanded: {}, // { [cardId]: boolean }
  flowStartCardId: null,
  activeCardId: CARDS[0]?.id || null,
  lastFlowAmbient: null
};

const topicMap = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const cardMap = Object.fromEntries(CARDS.map((c) => [c.id, c]));

// DOM refs
const mainEl = document.getElementById('main-content');
const rightRailEl = document.getElementById('sidebar-right');
const flowRoot = document.getElementById('flow-root');
const modalRoot = document.getElementById('modal-root');
const lightboxRoot = document.getElementById('lightbox-root');
const toastRoot = document.getElementById('toast-root');

// ---------- Utilities ----------
let toastTimer = null;
function showToast(msg) {
  toastRoot.innerHTML = `<div class="toast">${escapeHtml(msg)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastRoot.innerHTML = ''; }, 2400);
}

function getEffectiveTheme() {
  if (state.theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return state.theme;
}

function applyTheme() {
  const effective = getEffectiveTheme();
  document.documentElement.setAttribute('data-theme', effective);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = effective === 'light' ? '#ffffff' : '#08080a';

  const label = document.getElementById('theme-toggle-label');
  if (label) label.textContent = effective === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  const themeIcon = effective === 'dark' ? ICONS.sun : ICONS.moon;
  document.querySelectorAll('[data-icon="theme"]').forEach((el) => { el.innerHTML = themeIcon; });
  const mobileThemeBtn = document.getElementById('mobile-theme-btn');
  if (mobileThemeBtn) mobileThemeBtn.innerHTML = themeIcon;
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.getAttribute('data-icon');
    if (key === 'theme') return;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
  const searchBtn = document.getElementById('mobile-search-btn');
  if (searchBtn) searchBtn.innerHTML = ICONS.search;
}

function updateMobileProgress() {
  const el = document.getElementById('mobile-progress-text');
  if (el) el.textContent = `${state.mastered.length} / ${CARDS.length} mastered`;
}

function buildStudyNoteMarkdown(card) {
  const topic = topicMap[card.topicId];
  const lines = [
    `# ${card.title} (${card.code})`,
    `Topic: ${topic.name} · ${card.unitLabel} · Difficulty: ${card.difficulty}`,
    '',
    card.summary,
    '',
    '## Key Terms',
    card.keyTerms.join(', '),
    '',
    '## Learning Objectives',
    ...card.objectives.map((o) => `- ${o}`),
    ''
  ];
  const takeaway = card.slides.find((s) => s.type === 'takeaways');
  if (takeaway) {
    lines.push('## Takeaways', ...takeaway.bullets.map((b) => `- ${b}`));
  }
  return lines.join('\n');
}

function getFilteredFeedCards() {
  let list = [...CARDS];

  if (ui.track !== 'all') {
    list = list.filter((c) => c.track === ui.track);
  }

  // Topic tab or muted filtering
  if (ui.feedTab === 'topics' && ui.feedTopic !== 'all') {
    list = list.filter((c) => c.topicId === ui.feedTopic);
  } else {
    list = list.filter((c) => state.topicPrefs[c.topicId] !== 'mute');
  }

  if (ui.feedTab === 'inprogress') {
    list = list.filter((c) => state.readCards.includes(c.id) && !state.mastered.includes(c.id));
  } else if (ui.feedTab === 'unseen') {
    list = list.filter((c) => !state.readCards.includes(c.id));
  }

  if (state.hideMastered) {
    list = list.filter((c) => !state.mastered.includes(c.id));
  }

  if (ui.difficultyFilter !== 'all') {
    list = list.filter((c) => c.difficulty === ui.difficultyFilter);
  }

  // Prioritize followed topics in default syllabus order
  if (ui.sortBy === 'syllabus') {
    list.sort((a, b) => {
      const fa = state.topicPrefs[a.topicId] === 'follow' ? -1 : 0;
      const fb = state.topicPrefs[b.topicId] === 'follow' ? -1 : 0;
      if (fa !== fb) return fa - fb;
      return CARDS.indexOf(a) - CARDS.indexOf(b);
    });
  } else if (ui.sortBy === 'shortest') {
    list.sort((a, b) => a.slides.length - b.slides.length);
  } else if (ui.sortBy === 'deepest') {
    list.sort((a, b) => b.slides.length - a.slides.length);
  } else if (ui.sortBy === 'liked') {
    list.sort((a, b) => (b.baseLikes + (state.liked.includes(b.id) ? 1 : 0)) - (a.baseLikes + (state.liked.includes(a.id) ? 1 : 0)));
  }

  return list;
}

// ---------- Routing ----------
function parseHash() {
  const raw = (location.hash || '#/feed').replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const route = ['feed', 'explore', 'flow', 'library', 'settings'].includes(pathPart) ? pathPart : 'feed';
  const params = new URLSearchParams(queryPart || '');
  return { route, params };
}

function navigate(hash) {
  if (location.hash === hash) {
    handleRouteChange();
  } else {
    location.hash = hash;
  }
}

function handleRouteChange() {
  const { route, params } = parseHash();
  ui.route = route;

  if (params.get('topic')) {
    if (route === 'explore') ui.exploreTopic = params.get('topic');
    if (route === 'feed') {
      ui.feedTab = 'topics';
      ui.feedTopic = params.get('topic');
    }
  }

  const cardParam = params.get('card');
  const slideParam = params.get('slide');
  if (cardParam && cardMap[cardParam]) {
    ui.activeCardId = cardParam;
    if (slideParam !== null) {
      const idx = Math.max(0, Math.min(cardMap[cardParam].slides.length - 1, Number(slideParam) || 0));
      ui.slides[cardParam] = idx;
    }
    if (route === 'flow') {
      ui.flowStartCardId = cardParam;
    }
  }

  // Update nav active highlights
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-nav') === route);
  });

  if (route === 'flow') {
    renderFlowOverlay();
    flowRoot.classList.remove('hidden');
    flowRoot.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  } else {
    flowRoot.classList.add('hidden');
    flowRoot.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    renderMainView();
    if (cardParam && route === 'feed') {
      requestAnimationFrame(() => {
        const el = document.getElementById(`card-${cardParam}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  renderRightRail();
  updateMobileProgress();
}

// ---------- Right Discovery Sidebar ----------
function renderRightRail() {
  const masteredCount = state.mastered.length;
  const totalCount = CARDS.length;
  const pct = totalCount ? Math.round((masteredCount / totalCount) * 100) : 0;
  const beCards = CARDS.filter((c) => c.track === 'backend');
  const p2pCards = CARDS.filter((c) => c.track === 'p2p');
  const peCards = CARDS.filter((c) => c.track === 'prompt');
  const fmvaCards = CARDS.filter((c) => c.track === 'fmva');
  const szCards = CARDS.filter((c) => c.track === 'sizing');
  const lifeCards = CARDS.filter((c) => c.track === 'life');
  const igCards = CARDS.filter((c) => c.track === 'inner');
  const sqlCards = CARDS.filter((c) => c.track === 'sql');
  const mnCards = CARDS.filter((c) => c.track === 'money');
  const mktCards = CARDS.filter((c) => c.track === 'marketing');
  const beDone = beCards.filter((c) => state.mastered.includes(c.id)).length;
  const p2pDone = p2pCards.filter((c) => state.mastered.includes(c.id)).length;
  const peDone = peCards.filter((c) => state.mastered.includes(c.id)).length;
  const fmvaDone = fmvaCards.filter((c) => state.mastered.includes(c.id)).length;
  const szDone = szCards.filter((c) => state.mastered.includes(c.id)).length;
  const lifeDone = lifeCards.filter((c) => state.mastered.includes(c.id)).length;
  const igDone = igCards.filter((c) => state.mastered.includes(c.id)).length;
  const sqlDone = sqlCards.filter((c) => state.mastered.includes(c.id)).length;
  const mnDone = mnCards.filter((c) => state.mastered.includes(c.id)).length;
  const mktDone = mktCards.filter((c) => state.mastered.includes(c.id)).length;
  const visibleTopics = ui.track === 'all' ? TOPICS : TOPICS.filter((t) => t.track === ui.track);
  const upNext = CARDS.filter((c) => !state.mastered.includes(c.id) && (ui.track === 'all' || c.track === ui.track)).slice(0, 5);

  rightRailEl.innerHTML = `
    <div class="rail-card">
      <h2 class="rail-heading">Study Progress</h2>
      <div class="rail-big-stat">${masteredCount} / ${totalCount}</div>
      <p class="rail-sub">${pct}% mastered · BE ${beDone}/${beCards.length} · P2P ${p2pDone}/${p2pCards.length} · PE ${peDone}/${peCards.length} · FMVA ${fmvaDone}/${fmvaCards.length} · SZ ${szDone}/${szCards.length} · LIFE ${lifeDone}/${lifeCards.length} · IG ${igDone}/${igCards.length} · SQL ${sqlDone}/${sqlCards.length} · MN ${mnDone}/${mnCards.length} · MKT ${mktDone}/${mktCards.length}</p>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <button type="button" class="rail-cta" data-action="launch-flow">
        <span>Open Flow Reader</span>
        <span>→</span>
      </button>
    </div>

    <div>
      <h2 class="rail-heading">Up Next in Syllabus</h2>
      <div class="rail-list">
        ${upNext.length ? upNext.map((c, idx) => {
          const t = topicMap[c.topicId];
          return `
            <button type="button" class="rail-list-item" data-action="jump-card" data-card-id="${c.id}">
              <span class="rail-rank">${idx + 1}</span>
              <div>
                <div class="rail-item-title">${escapeHtml(c.title)}</div>
                <div class="rail-item-meta">${escapeHtml(t.name)} · ${c.slides.length} slides · ${escapeHtml(c.difficulty)}</div>
              </div>
            </button>`;
        }).join('') : `<p class="rail-sub" style="margin:0;">All decks in this track mastered!</p>`}
      </div>
    </div>

    <div>
      <h2 class="rail-heading">Browse by Module / Phase</h2>
      <div class="topic-pills-wrap">
        ${visibleTopics.map((t) => `
          <a href="#/explore?topic=${t.id}" class="topic-pill">
            <span class="topic-dot" style="background:${t.dot}"></span>
            ${escapeHtml(t.name)}
          </a>`).join('')}
      </div>
    </div>

    <div class="rail-footer">
      <strong>10 Complete Study Tracks (${CARDS.length} decks)</strong><br/>
      BE (${beCards.length}) · P2P (${p2pCards.length}) · PE (${peCards.length}) · FMVA (${fmvaCards.length}) · SZ (${szCards.length}) · Life (${lifeCards.length}) · Inner (${igCards.length}) · SQL (${sqlCards.length}) · Money (${mnCards.length}) · Mkt (${mktCards.length}). 78 interactive labs + PDF export on every deck.
    </div>`;
}

// ---------- Main Views ----------
let feedObserver = null;
function attachFeedObserver() {
  if (feedObserver) {
    feedObserver.disconnect();
    feedObserver = null;
  }
  const cards = mainEl.querySelectorAll('.study-card');
  if (!cards.length) return;
  feedObserver = new IntersectionObserver((entries) => {
    let best = null;
    for (const en of entries) {
      if (en.isIntersecting) {
        if (!best || en.intersectionRatio > best.intersectionRatio) best = en;
      }
    }
    if (best) ui.activeCardId = best.target.getAttribute('data-card-id');
  }, { rootMargin: '-12% 0px -45% 0px', threshold: [0.15, 0.5, 0.85] });
  cards.forEach((el) => feedObserver.observe(el));
}

function renderMainView() {
  if (ui.route === 'feed') renderFeedView();
  else if (ui.route === 'explore') renderExploreView();
  else if (ui.route === 'library') renderLibraryView();
  else if (ui.route === 'settings') renderSettingsView();
  if (ui.route === 'feed') attachFeedObserver();
  initAllSimulators(mainEl);
}

function renderFeedView() {
  const cards = getFilteredFeedCards();
  const hasFilter = ui.sortBy !== 'syllabus' || ui.difficultyFilter !== 'all' || state.hideMastered;
  const sortLabels = {
    syllabus: 'In syllabus order',
    shortest: 'Shortest decks first',
    deepest: 'Deep dives first',
    liked: 'Most liked'
  };

  mainEl.innerHTML = `
    <div class="feed-wrapper">
      <div class="feed-tabs-bar">
        <div class="feed-tabs" role="tablist" aria-label="Feed tabs">
          <button type="button" class="feed-tab ${ui.feedTab === 'all' ? 'active' : ''}" data-action="feed-tab" data-tab="all">For you</button>
          <button type="button" class="feed-tab ${ui.feedTab === 'inprogress' ? 'active' : ''}" data-action="feed-tab" data-tab="inprogress">In progress</button>
          <button type="button" class="feed-tab ${ui.feedTab === 'unseen' ? 'active' : ''}" data-action="feed-tab" data-tab="unseen">Unseen</button>
          <button type="button" class="feed-tab ${ui.feedTab === 'topics' ? 'active' : ''}" data-action="feed-tab" data-tab="topics">Topics</button>
        </div>
        <button type="button" class="filter-trigger" data-action="open-filter" aria-label="Sort and filter">
          ${ICONS.sliders}
          ${hasFilter ? '<span class="filter-dot"></span>' : ''}
        </button>
      </div>

      ${ui.feedTab === 'topics' ? `
        <div class="feed-topic-row">
          <button type="button" class="topic-pill ${ui.feedTopic === 'all' ? 'active' : ''}" data-action="feed-topic" data-topic="all">All modules</button>
          ${(ui.track === 'all' ? TOPICS : TOPICS.filter((t) => t.track === ui.track)).map((t) => `
            <button type="button" class="topic-pill ${ui.feedTopic === t.id ? 'active' : ''}" data-action="feed-topic" data-topic="${t.id}">
              <span class="topic-dot" style="background:${t.dot}"></span>
              ${escapeHtml(t.name)}
            </button>`).join('')}
        </div>` : ''}

      <div class="track-switcher" role="group" aria-label="Syllabus track">
        ${TRACKS.map((tr) => {
          const count = tr.id === 'all' ? CARDS.length : CARDS.filter((c) => c.track === tr.id).length;
          return `<button type="button" class="topic-pill ${ui.track === tr.id ? 'active' : ''}" data-action="set-track" data-track="${tr.id}">${escapeHtml(tr.label)} (${count})</button>`;
        }).join('')}
      </div>

      <div class="feed-sublabel">
        <span>${sortLabels[ui.sortBy]}${ui.difficultyFilter !== 'all' ? ` · ${ui.difficultyFilter}` : ''}${state.hideMastered ? ' · Hiding mastered' : ''}</span>
        <span>${cards.length} deck${cards.length === 1 ? '' : 's'}</span>
      </div>

      <div class="mock-banner">
        <span><strong>${CARDS.length} visual decks</strong> across 10 tracks — briefs, diagrams, 78 interactive labs &amp; PDF export.</span>
        <button type="button" class="badge-inline" data-action="launch-flow">Try Flow ↗</button>
      </div>

      <div id="feed-cards-list">
        ${cards.length
          ? cards.map((card) => renderStudyCard(card, topicMap[card.topicId], state, ui.slides[card.id] || 0, !!ui.expanded[card.id])).join('')
          : `<div class="empty-state">
              <h3>No decks match this filter</h3>
              <p>Try clearing filters or switching back to "For you".</p>
              <button type="button" class="btn-primary" data-action="reset-filters">Reset filters</button>
            </div>`}
      </div>
    </div>`;
}

function renderExploreView() {
  const q = ui.exploreQuery.trim().toLowerCase();
  const filtered = CARDS.filter((c) => {
    if (ui.track !== 'all' && c.track !== ui.track) return false;
    if (ui.exploreTopic !== 'all' && c.topicId !== ui.exploreTopic) return false;
    if (!q) return true;
    const topic = topicMap[c.topicId];
    const haystack = [
      c.title, c.code, c.summary, c.unitLabel, c.topicTag, topic.name,
      ...c.keyTerms,
      ...c.slides.map((s) => `${s.title || ''} ${s.hook || ''} ${s.body || ''} ${s.problem || ''}`)
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });

  mainEl.innerHTML = `
    <div class="page-container">
      <h1 class="page-title">Explore Syllabus</h1>
      <div class="search-bar-wrap">
        <span class="search-bar-icon">${ICONS.search}</span>
        <input id="explore-search" class="search-input" type="search" placeholder="Search topics, subtopics, formulas, or examples…" value="${escapeHtml(ui.exploreQuery)}" />
      </div>
      <div class="track-switcher" style="margin-bottom:8px;">
        ${TRACKS.map((tr) => {
          const cnt = tr.id === 'all' ? CARDS.length : CARDS.filter((c) => c.track === tr.id).length;
          return `<button type="button" class="topic-pill ${ui.track === tr.id ? 'active' : ''}" data-action="set-track" data-track="${tr.id}">${escapeHtml(tr.label)} (${cnt})</button>`;
        }).join('')}
      </div>
      <div class="topic-pills-wrap">
        <button type="button" class="topic-pill ${ui.exploreTopic === 'all' ? 'active' : ''}" data-action="explore-topic" data-topic="all">All modules</button>
        ${(ui.track === 'all' ? TOPICS : TOPICS.filter((t) => t.track === ui.track)).map((t) => {
          const count = CARDS.filter((c) => c.topicId === t.id).length;
          return `
            <button type="button" class="topic-pill ${ui.exploreTopic === t.id ? 'active' : ''}" data-action="explore-topic" data-topic="${t.id}">
              <span class="topic-dot" style="background:${t.dot}"></span>
              ${escapeHtml(t.name)} (${count})
            </button>`;
        }).join('')}
      </div>

      ${filtered.length ? `
        <div class="explore-grid">
          ${filtered.map((c) => {
            const t = topicMap[c.topicId];
            const mastered = state.mastered.includes(c.id);
            return `
              <button type="button" class="explore-tile" style="background:${t.gradient};" data-action="open-tile-flow" data-card-id="${c.id}">
                <div class="tile-top">
                  <span class="tile-badge">${c.slides.length} slides</span>
                  ${mastered ? '<span class="tile-check" title="Mastered">✓</span>' : ''}
                </div>
                <div class="tile-bottom">
                  <div class="tile-topic">${escapeHtml(t.name)}</div>
                  <div class="tile-title">${escapeHtml(c.title)}</div>
                </div>
              </button>`;
          }).join('')}
        </div>` : `
        <div class="empty-state" style="margin-top:20px;">
          <h3>Nothing matched “${escapeHtml(ui.exploreQuery)}”</h3>
          <p>Try searching “attention”, “gradient”, “bayes”, or “hash”.</p>
        </div>`}
    </div>`;

  const input = document.getElementById('explore-search');
  if (input) {
    input.addEventListener('input', (e) => {
      ui.exploreQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderExploreView();
      const refreshed = document.getElementById('explore-search');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }
}

function renderLibraryView() {
  const allNotes = Object.entries(state.notes).flatMap(([cardId, list]) =>
    list.map((n) => ({ ...n, cardId, card: cardMap[cardId] }))
  ).filter((n) => n.card);

  let body = '';
  if (ui.libraryTab === 'map') {
    const visibleUnits = ui.track === 'all' ? UNITS : UNITS.filter((u) => u.track === ui.track);
    body = `
      <div class="track-switcher" style="margin-bottom:14px;">
        ${TRACKS.map((tr) => `<button type="button" class="topic-pill ${ui.track === tr.id ? 'active' : ''}" data-action="set-track" data-track="${tr.id}">${escapeHtml(tr.label)}</button>`).join('')}
      </div>` + visibleUnits.map((u) => {
      const unitCards = CARDS.filter((c) => c.unitId === u.id);
      const done = unitCards.filter((c) => state.mastered.includes(c.id)).length;
      const pct = unitCards.length ? Math.round((done / unitCards.length) * 100) : 0;
      return `
        <div class="unit-block">
          <div class="unit-header">
            <div>
              <h3 class="unit-title">${escapeHtml(u.label)} · ${escapeHtml(u.title)}</h3>
              <div class="unit-sub">${done} of ${unitCards.length} subtopics mastered (${pct}%)</div>
            </div>
            <span class="badge-inline">${unitCards.length} cards</span>
          </div>
          ${unitCards.map((c) => {
            const t = topicMap[c.topicId];
            const mastered = state.mastered.includes(c.id);
            return `
              <button type="button" class="syllabus-item-row" data-action="jump-card" data-card-id="${c.id}">
                <span class="card-avatar" style="width:32px; height:32px; font-size:15px; background:${t.tintBg}; color:${t.glow};">${escapeHtml(t.monogram)}</span>
                <div style="flex:1; min-width:0;">
                  <div class="rail-item-title">${escapeHtml(c.title)}</div>
                  <div class="rail-item-meta">${escapeHtml(c.code)} · ${escapeHtml(t.name)} · ${c.slides.length} slides · ${escapeHtml(c.difficulty)}</div>
                </div>
                ${mastered ? '<span class="badge-inline badge-mastered">✓ Mastered</span>' : '<span class="badge-inline">Study →</span>'}
              </button>`;
          }).join('')}
        </div>`;
    }).join('');
  } else if (ui.libraryTab === 'saved') {
    const savedCards = CARDS.filter((c) => state.saved.includes(c.id));
    body = savedCards.length
      ? savedCards.map((c) => renderLibraryCardRow(c)).join('')
      : `<div class="empty-state"><h3>No saved decks yet</h3><p>Tap the ★ bookmark icon on any card to keep it here for exam review.</p></div>`;
  } else if (ui.libraryTab === 'mastered') {
    const masteredCards = CARDS.filter((c) => state.mastered.includes(c.id));
    body = masteredCards.length
      ? masteredCards.map((c) => renderLibraryCardRow(c)).join('')
      : `<div class="empty-state"><h3>No mastered decks yet</h3><p>Click the checkmark on a card or finish its end slide to track mastery.</p></div>`;
  } else if (ui.libraryTab === 'notes') {
    body = allNotes.length
      ? allNotes.map((n) => `
          <div class="note-card-item">
            <div class="note-meta-top">
              <strong>${escapeHtml(n.card.title)}</strong>
              <button type="button" class="slide-anchor-pill" data-action="jump-card-slide" data-card-id="${n.cardId}" data-slide-index="${n.slide}">Slide ${n.slide + 1} ↗</button>
            </div>
            <p style="margin:0 0 6px; font-size:14px; color:var(--text);">${escapeHtml(n.text)}</p>
            <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(n.author)} · ${escapeHtml(n.createdAt)}</div>
          </div>`).join('')
      : `<div class="empty-state"><h3>No study notes yet</h3><p>Open the note icon on any card to anchor reminders to specific slides.</p></div>`;
  }

  mainEl.innerHTML = `
    <div class="page-container">
      <h1 class="page-title">Library</h1>
      <div class="subtabs">
        <button type="button" class="subtab ${ui.libraryTab === 'map' ? 'active' : ''}" data-action="lib-tab" data-tab="map">Syllabus Map</button>
        <button type="button" class="subtab ${ui.libraryTab === 'saved' ? 'active' : ''}" data-action="lib-tab" data-tab="saved">Saved (${state.saved.length})</button>
        <button type="button" class="subtab ${ui.libraryTab === 'mastered' ? 'active' : ''}" data-action="lib-tab" data-tab="mastered">Mastered (${state.mastered.length})</button>
        <button type="button" class="subtab ${ui.libraryTab === 'notes' ? 'active' : ''}" data-action="lib-tab" data-tab="notes">Notes (${allNotes.length})</button>
      </div>
      ${body}
    </div>`;
}

function renderLibraryCardRow(c) {
  const t = topicMap[c.topicId];
  return `
    <button type="button" class="syllabus-item-row unit-block" style="margin-bottom:10px;" data-action="jump-card" data-card-id="${c.id}">
      <span class="card-avatar" style="background:${t.tintBg}; color:${t.glow};">${escapeHtml(t.monogram)}</span>
      <div style="flex:1; min-width:0;">
        <div class="rail-item-title">${escapeHtml(c.title)}</div>
        <div class="rail-item-meta">${escapeHtml(c.unitLabel)} · ${c.slides.length} slides · ${escapeHtml(c.difficulty)}</div>
      </div>
      <span class="badge-inline">Open →</span>
    </button>`;
}

function renderSettingsView() {
  const totalNotes = Object.values(state.notes).reduce((sum, arr) => sum + arr.length, 0);

  mainEl.innerHTML = `
    <div class="page-container">
      <h1 class="page-title">Settings</h1>

      <div class="settings-section">
        <h3>Local Study Profile</h3>
        <p class="settings-desc">All progress, bookmarks, quiz scores, and notes stay in your browser's localStorage — zero login required.</p>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-num">${state.readCards.length}</div><div class="stat-label">Read</div></div>
          <div class="stat-box"><div class="stat-num">${state.mastered.length}</div><div class="stat-label">Mastered</div></div>
          <div class="stat-box"><div class="stat-num">${state.saved.length}</div><div class="stat-label">Saved</div></div>
          <div class="stat-box"><div class="stat-num">${totalNotes}</div><div class="stat-label">Notes</div></div>
        </div>
        <div class="settings-row">
          <div>
            <div style="font-weight:600; font-size:14px;">Study note handle</div>
            <div style="font-size:12.5px; color:var(--text-muted);">Shown on notes you create</div>
          </div>
          <input id="setting-handle" type="text" value="${escapeHtml(state.handle)}" class="search-input" style="width:190px; padding:8px 12px;" />
        </div>
      </div>

      <div class="settings-section">
        <h3>Topic Personalization</h3>
        <p class="settings-desc">Click once to prioritize (follow), twice to mute from your feed, and a third time to reset.</p>
        <div class="topic-pills-wrap">
          ${TOPICS.map((t) => {
            const pref = state.topicPrefs[t.id];
            const cls = pref === 'follow' ? 'active' : pref === 'mute' ? 'muted' : '';
            const suffix = pref === 'follow' ? ' ★' : pref === 'mute' ? ' (muted)' : '';
            return `
              <button type="button" class="topic-pill ${cls}" data-action="cycle-topic-pref" data-topic="${t.id}">
                <span class="topic-dot" style="background:${t.dot}"></span>
                ${escapeHtml(t.name)}${suffix}
              </button>`;
          }).join('')}
        </div>
      </div>

      <div class="settings-section">
        <h3>Feed & Appearance</h3>
        <div class="settings-row">
          <div>
            <div style="font-weight:600; font-size:14px;">Hide mastered decks</div>
            <div style="font-size:12.5px; color:var(--text-muted);">Focus your feed only on subtopics you haven't mastered yet</div>
          </div>
          <button type="button" class="toggle-switch ${state.hideMastered ? 'on' : ''}" data-action="toggle-hide-mastered" aria-label="Hide mastered decks"></button>
        </div>
        <div class="settings-row">
          <div>
            <div style="font-weight:600; font-size:14px;">Theme</div>
            <div style="font-size:12.5px; color:var(--text-muted);">Editorial dark mode, crisp light mode, or follow OS</div>
          </div>
          <div style="display:flex; gap:6px;">
            ${['dark', 'light', 'system'].map((th) => `
              <button type="button" class="topic-pill ${state.theme === th ? 'active' : ''}" data-action="set-theme" data-theme="${th}">${th[0].toUpperCase() + th.slice(1)}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="settings-section">
        <h3>Backup & Data</h3>
        <p class="settings-desc">Export your study progress JSON or reset local state.</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn-outline" data-action="export-progress">Export progress JSON</button>
          <button type="button" class="btn-outline btn-danger" data-action="reset-progress">Reset all progress</button>
        </div>
      </div>

      <div class="settings-section">
        <h3>Card Schema (Ready for Your Syllabus)</h3>
        <p class="settings-desc">Drop your syllabus in chat and we'll generate decks matching <code>data/syllabus.js</code>:</p>
        <pre class="code-preview">{
  id: 'sub-1-1',
  unitLabel: 'Unit 1 · Topic Name',
  topicId: 'deep-learning',
  difficulty: 'Core',
  title: 'Subtopic Title',
  slides: [
    { type: 'cover', hook, subtitle, metric },
    { type: 'concept', title, body, compare },
    { type: 'image', src: './assets/...', caption },
    { type: 'diagram', diagramId: '...', caption },
    { type: 'equation', latex, terms },
    { type: 'example', problem, steps, answer },
    { type: 'table', columns, rows },
    { type: 'pitfalls', items },
    { type: 'quiz', question, options, correctIndex, explanation },
    { type: 'takeaways', bullets }
  ]
}</pre>
      </div>
    </div>`;

  const handleInput = document.getElementById('setting-handle');
  if (handleInput) {
    handleInput.addEventListener('change', (e) => {
      state.handle = e.target.value.trim() || 'curious-learner';
      saveState();
      showToast('Study handle updated');
    });
  }
}

// ---------- Flow Vertical Snap Reader ----------
function renderFlowOverlay() {
  const ordered = ui.flowStartCardId && cardMap[ui.flowStartCardId]
    ? [cardMap[ui.flowStartCardId], ...CARDS.filter((c) => c.id !== ui.flowStartCardId)]
    : [...CARDS];

  flowRoot.innerHTML = `
    <div class="flow-topbar">
      <button type="button" class="icon-btn" style="background:rgba(255,255,255,0.12); color:#fff;" data-action="close-flow" aria-label="Back to Feed">${ICONS.arrowLeft}</button>
      <span style="font-family:var(--font-ui); font-weight:700; font-size:14px;">Flow Reader · Swipe vertically</span>
      <button type="button" class="badge-inline" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.2);" data-action="open-shortcuts">?</button>
    </div>
    <div class="flow-scroller" id="flow-scroller">
      ${ordered.map((c) => {
        const t = topicMap[c.topicId];
        const liked = state.liked.includes(c.id);
        const saved = state.saved.includes(c.id);
        const mastered = state.mastered.includes(c.id);
        const cur = ui.slides[c.id] || 0;
        const noteCount = (state.notes[c.id] || []).length;
        return `
          <section class="flow-item" data-flow-card="${c.id}" style="background: radial-gradient(circle at 50% 42%, ${t.accent}55 0%, #050507 68%);">
            <div class="flow-card-shell">
              ${renderCarousel(c, t, state, cur, 'flow')}
              <div class="flow-action-rail">
                <button type="button" class="flow-rail-btn ${liked ? 'liked' : ''}" data-action="toggle-like" data-card-id="${c.id}">
                  <span class="flow-rail-circle">${liked ? ICONS.heartFilled : ICONS.heart}</span>
                  <span>${c.baseLikes + (liked ? 1 : 0)}</span>
                </button>
                <button type="button" class="flow-rail-btn" data-action="open-notes" data-card-id="${c.id}">
                  <span class="flow-rail-circle">${ICONS.note}</span>
                  <span>${noteCount}</span>
                </button>
                <button type="button" class="flow-rail-btn ${mastered ? 'mastered' : ''}" data-action="toggle-mastered" data-card-id="${c.id}">
                  <span class="flow-rail-circle">${mastered ? ICONS.checkCircleFilled : ICONS.checkCircle}</span>
                  <span>${mastered ? 'Done' : 'Mark'}</span>
                </button>
                <button type="button" class="flow-rail-btn ${saved ? 'saved' : ''}" data-action="toggle-save" data-card-id="${c.id}">
                  <span class="flow-rail-circle">${saved ? ICONS.starFilled : ICONS.star}</span>
                  <span>Save</span>
                </button>
                <button type="button" class="flow-rail-btn" data-action="share-card" data-card-id="${c.id}">
                  <span class="flow-rail-circle">${ICONS.share}</span>
                  <span>Share</span>
                </button>
              </div>
            </div>
          </section>`;
      }).join('')}
    </div>`;

  // Track active card & lazily hydrate nearby simulators in Flow
  const scroller = document.getElementById('flow-scroller');
  if (scroller) {
    const firstItems = scroller.querySelectorAll('.flow-item');
    firstItems.forEach((item, idx) => { if (idx < 2) initAllSimulators(item); });
    const simObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          initAllSimulators(en.target);
          simObs.unobserve(en.target);
        }
      });
    }, { root: scroller, rootMargin: '100% 0px' });
    firstItems.forEach((item, idx) => { if (idx >= 2) simObs.observe(item); });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          ui.activeCardId = en.target.getAttribute('data-flow-card');
        }
      });
    }, { root: scroller, threshold: 0.6 });
    firstItems.forEach((item) => obs.observe(item));
  }
}

// ---------- Carousel Slide Transitions ----------
function goToSlide(cardId, nextIdx) {
  const card = cardMap[cardId];
  if (!card) return;
  const clamped = Math.max(0, Math.min(card.slides.length - 1, nextIdx));
  ui.slides[cardId] = clamped;
  ui.activeCardId = cardId;

  // Track "read" once user swipes past slide 2 (index >= 1)
  if (clamped >= 1 && !state.readCards.includes(cardId)) {
    state.readCards.push(cardId);
    saveState();
  }

  // Update every matching carousel DOM instance (feed or flow) smoothly without full re-render
  document.querySelectorAll(`[data-carousel="${cardId}"]`).forEach((vp) => {
    vp.setAttribute('data-slide', String(clamped));
    const slideObj = card.slides[clamped];
    const isLight = slideObj.type !== 'cover' && slideObj.type !== 'takeaways';
    vp.classList.toggle('is-light-slide', isLight);

    const track = vp.querySelector('.carousel-track');
    if (track) {
      track.classList.remove('is-dragging');
      track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;
    }

    vp.querySelectorAll('.story-seg').forEach((seg, i) => seg.classList.toggle('done', i <= clamped));

    const prevBtn = vp.querySelector('.carousel-arrow.prev');
    const nextBtn = vp.querySelector('.carousel-arrow.next');
    if (prevBtn) prevBtn.disabled = clamped === 0;
    if (nextBtn) nextBtn.disabled = clamped === card.slides.length - 1;
  });

  document.querySelectorAll(`[data-slide-counter="${cardId}"]`).forEach((el) => {
    el.textContent = `${clamped + 1} / ${card.slides.length}`;
  });
}

// ---------- Modals & Lightbox ----------
function openModal(html) {
  modalRoot.innerHTML = `<div class="modal-panel" role="dialog" aria-modal="true">${html}</div>`;
  modalRoot.classList.remove('hidden');
  modalRoot.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalRoot.classList.add('hidden');
  modalRoot.setAttribute('aria-hidden', 'true');
  modalRoot.innerHTML = '';
}

function openShortcutsModal() {
  const rows = [
    ['J / K', 'Next / previous study card'],
    ['L / H  or  → / ←', 'Next / previous slide'],
    ['Space', 'Zoom diagram or image on current slide'],
    ['M', 'Toggle mastered'],
    ['S', 'Save / bookmark card'],
    ['N', 'Open slide-anchored study notes'],
    ['T', 'Toggle dark / light theme'],
    ['?', 'Show keyboard shortcuts'],
    ['Esc', 'Close modal, zoom, or Flow']
  ];
  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">Keyboard Shortcuts</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close">${ICONS.close}</button>
    </div>
    ${rows.map(([k, desc]) => `
      <div class="shortcut-row">
        <span>${escapeHtml(desc)}</span>
        <kbd class="shortcut-key">${escapeHtml(k)}</kbd>
      </div>`).join('')}`);
}

function openFilterModal() {
  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">Sort & Filter</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close">${ICONS.close}</button>
    </div>
    <div style="margin-bottom:16px;">
      <div class="rail-heading">Order</div>
      <div class="topic-pills-wrap">
        ${[
          ['syllabus', 'Syllabus order'],
          ['shortest', 'Shortest first'],
          ['deepest', 'Deep dives first'],
          ['liked', 'Most liked']
        ].map(([val, lbl]) => `
          <button type="button" class="topic-pill ${ui.sortBy === val ? 'active' : ''}" data-action="set-sort" data-sort="${val}">${lbl}</button>`).join('')}
      </div>
    </div>
    <div style="margin-bottom:16px;">
      <div class="rail-heading">Difficulty</div>
      <div class="topic-pills-wrap">
        ${['all', 'Foundation', 'Core', 'Advanced'].map((d) => `
          <button type="button" class="topic-pill ${ui.difficultyFilter === d ? 'active' : ''}" data-action="set-difficulty" data-difficulty="${d}">${d === 'all' ? 'All levels' : d}</button>`).join('')}
      </div>
    </div>
    <div class="settings-row" style="border-top:1px solid var(--border-subtle); padding-top:12px;">
      <div>
        <div style="font-weight:600; font-size:14px;">Hide mastered decks</div>
        <div style="font-size:12.5px; color:var(--text-muted);">Only show subtopics still left to study</div>
      </div>
      <button type="button" class="toggle-switch ${state.hideMastered ? 'on' : ''}" data-action="toggle-hide-mastered"></button>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
      <button type="button" class="btn-outline" data-action="reset-filters">Reset</button>
      <button type="button" class="btn-primary" data-action="close-modal">Done</button>
    </div>`);
}

function openCardMenuModal(cardId) {
  const card = cardMap[cardId];
  if (!card) return;
  const topic = topicMap[card.topicId];
  const mastered = state.mastered.includes(cardId);
  const muted = state.topicPrefs[card.topicId] === 'mute';

  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">${escapeHtml(card.title)}</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close">${ICONS.close}</button>
    </div>
    <div class="option-menu-list">
      <button type="button" class="option-menu-item" data-action="toggle-mastered" data-card-id="${cardId}" data-close="1">${mastered ? 'Unmark mastered' : '✓ Mark as mastered'}</button>
      <button type="button" class="option-menu-item" data-action="open-tile-flow" data-card-id="${cardId}" data-close="1">Open in Flow reader</button>
      <button type="button" class="option-menu-item" data-action="download-pdf" data-card-id="${cardId}" data-close="1">Download PDF study sheet</button>
      <button type="button" class="option-menu-item" data-action="print-pdf" data-card-id="${cardId}" data-close="1">Open visual printable PDF</button>
      <button type="button" class="option-menu-item" data-action="copy-note" data-card-id="${cardId}" data-close="1">Copy Markdown study note</button>
      <button type="button" class="option-menu-item" data-action="share-card" data-card-id="${cardId}" data-close="1">Copy link to deck</button>
      <button type="button" class="option-menu-item" data-action="reset-quiz" data-card-id="${cardId}" data-close="1">Reset quick-check answer</button>
      <button type="button" class="option-menu-item danger" data-action="toggle-mute-topic" data-topic="${topic.id}" data-close="1">${muted ? `Unmute ${topic.name}` : `Mute ${topic.name} topic`}</button>
    </div>`);
}

function openNotesModal(cardId) {
  const card = cardMap[cardId];
  if (!card) return;
  const curSlide = ui.slides[cardId] || 0;
  const notes = state.notes[cardId] || [];

  openModal(`
    <div class="modal-header">
      <h2 class="modal-title">Study Notes · ${escapeHtml(card.code)}</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close">${ICONS.close}</button>
    </div>
    <div style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">
      Notes anchor to the slide you're viewing so you can jump straight back during revision.
    </div>
    <form id="note-form" data-card-id="${cardId}">
      <label style="font-family:var(--font-mono); font-size:11.5px; color:var(--text-secondary);">
        <input type="checkbox" id="anchor-slide-chk" checked /> Anchor to <strong>Slide ${curSlide + 1}</strong> (${escapeHtml(card.slides[curSlide]?.title || card.slides[curSlide]?.kicker || 'cover')})
      </label>
      <textarea class="note-textarea" id="note-textarea" placeholder="Write a mnemonic, question, or exam tip…" required></textarea>
      <div style="display:flex; justify-content:flex-end;">
        <button type="submit" class="btn-primary">Save note</button>
      </div>
    </form>
    <div style="margin-top:16px; display:flex; flex-direction:column; gap:10px;">
      ${notes.length ? notes.slice().reverse().map((n) => `
        <div class="note-card-item" style="margin-bottom:0;">
          <div class="note-meta-top">
            <strong>${escapeHtml(n.author)} · ${escapeHtml(n.createdAt)}</strong>
            <div style="display:flex; gap:6px; align-items:center;">
              <button type="button" class="slide-anchor-pill" data-action="jump-note-slide" data-card-id="${cardId}" data-slide-index="${n.slide}">Slide ${n.slide + 1}</button>
              <button type="button" class="badge-inline" style="color:var(--danger);" data-action="delete-note" data-card-id="${cardId}" data-note-id="${n.id}">×</button>
            </div>
          </div>
          <p style="margin:0; font-size:13.5px; color:var(--text);">${escapeHtml(n.text)}</p>
        </div>`).join('') : `<p style="font-size:13px; color:var(--text-muted); margin:6px 0 0;">No notes on this deck yet.</p>`}
    </div>`);

  const form = document.getElementById('note-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('note-textarea').value.trim();
      if (!text) return;
      const anchor = document.getElementById('anchor-slide-chk').checked;
      if (!state.notes[cardId]) state.notes[cardId] = [];
      state.notes[cardId].push({
        id: `n-${Date.now()}`,
        slide: anchor ? curSlide : 0,
        author: state.handle,
        text,
        createdAt: new Date().toISOString().slice(0, 10)
      });
      saveState();
      rerenderActive();
      openNotesModal(cardId);
      showToast('Note saved to slide ' + ((anchor ? curSlide : 0) + 1));
    });
  }
}

function openZoomLightbox(cardId, slideIdx) {
  const card = cardMap[cardId];
  if (!card) return;
  const slide = card.slides[slideIdx];
  if (!slide || (slide.type !== 'image' && slide.type !== 'diagram')) return;

  // Grab rendered markup from active carousel so SVG IDs/images display identically
  const activeSlideEl = document.querySelector(`[data-carousel="${cardId}"] .carousel-slide:nth-child(${slideIdx + 1}) .figure-frame`);
  if (!activeSlideEl) return;
  const clone = activeSlideEl.cloneNode(true);
  const zbtn = clone.querySelector('.zoom-btn');
  if (zbtn) zbtn.remove();

  lightboxRoot.innerHTML = `
    <button type="button" class="lightbox-close" data-action="close-lightbox" aria-label="Close zoom">×</button>
    <div class="lightbox-content" role="dialog" aria-modal="true" aria-label="Zoomed figure">
      ${clone.innerHTML}
      <p style="margin:0; font-size:13.5px; color:#555046; text-align:center;">${escapeHtml(slide.caption || slide.title || '')}</p>
    </div>`;
  lightboxRoot.classList.remove('hidden');
  lightboxRoot.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightboxRoot.classList.add('hidden');
  lightboxRoot.setAttribute('aria-hidden', 'true');
  lightboxRoot.innerHTML = '';
}

function rerenderActive() {
  if (ui.route === 'flow') {
    renderFlowOverlay();
  } else {
    renderMainView();
  }
  renderRightRail();
  updateMobileProgress();
}

// ---------- Event Delegation ----------
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) {
    if (e.target === modalRoot) closeModal();
    if (e.target === lightboxRoot) closeLightbox();
    return;
  }

  const action = target.getAttribute('data-action');
  const cardId = target.getAttribute('data-card-id');
  if (target.getAttribute('data-close') === '1') closeModal();

  switch (action) {
    case 'prev-slide':
      goToSlide(cardId, (ui.slides[cardId] || 0) - 1);
      break;
    case 'next-slide':
      goToSlide(cardId, (ui.slides[cardId] || 0) + 1);
      break;
    case 'toggle-like': {
      const idx = state.liked.indexOf(cardId);
      if (idx >= 0) state.liked.splice(idx, 1);
      else state.liked.push(cardId);
      saveState();
      rerenderActive();
      break;
    }
    case 'toggle-save': {
      const idx = state.saved.indexOf(cardId);
      if (idx >= 0) {
        state.saved.splice(idx, 1);
        showToast('Removed from Saved');
      } else {
        state.saved.push(cardId);
        showToast('Saved to Library ★');
      }
      saveState();
      rerenderActive();
      break;
    }
    case 'toggle-mastered': {
      const idx = state.mastered.indexOf(cardId);
      if (idx >= 0) {
        state.mastered.splice(idx, 1);
        showToast('Unmarked mastered');
      } else {
        state.mastered.push(cardId);
        showToast('Marked as mastered ✓');
      }
      saveState();
      rerenderActive();
      break;
    }
    case 'toggle-expand':
      ui.expanded[cardId] = !ui.expanded[cardId];
      renderFeedView();
      break;
    case 'open-notes':
      openNotesModal(cardId);
      break;
    case 'delete-note': {
      const noteId = target.getAttribute('data-note-id');
      state.notes[cardId] = (state.notes[cardId] || []).filter((n) => n.id !== noteId);
      saveState();
      rerenderActive();
      openNotesModal(cardId);
      break;
    }
    case 'jump-note-slide': {
      const slideIdx = Number(target.getAttribute('data-slide-index')) || 0;
      closeModal();
      goToSlide(cardId, slideIdx);
      break;
    }
    case 'open-card-menu':
      openCardMenuModal(cardId);
      break;
    case 'open-filter':
      openFilterModal();
      break;
    case 'open-shortcuts':
      openShortcutsModal();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'close-lightbox':
      closeLightbox();
      break;
    case 'zoom-slide':
      openZoomLightbox(cardId, Number(target.getAttribute('data-slide-index')) || 0);
      break;
    case 'answer-quiz': {
      const oi = Number(target.getAttribute('data-option-index'));
      const card = cardMap[cardId];
      const qSlide = card?.slides.find((s) => s.type === 'quiz');
      state.quizAnswers[cardId] = oi;
      saveState();
      rerenderActive();
      if (qSlide && oi === qSlide.correctIndex) {
        showToast('Correct answer! Nice work.');
      }
      break;
    }
    case 'reset-quiz':
      delete state.quizAnswers[cardId];
      saveState();
      rerenderActive();
      showToast('Quiz reset');
      break;
    case 'download-pdf': {
      const card = cardMap[cardId];
      if (card) {
        downloadCardPdf(card, topicMap[card.topicId]);
        showToast(`Downloaded ${card.code}.pdf`);
      }
      break;
    }
    case 'print-pdf': {
      const card = cardMap[cardId];
      if (card) {
        openPrintableStudySheet(card, topicMap[card.topicId], DIAGRAM_BUILDERS);
      }
      break;
    }
    case 'set-track':
      ui.track = target.getAttribute('data-track');
      ui.feedTopic = 'all';
      ui.exploreTopic = 'all';
      rerenderActive();
      break;
    case 'copy-note': {
      const card = cardMap[cardId];
      if (!card) break;
      const md = buildStudyNoteMarkdown(card);
      navigator.clipboard?.writeText(md).then(() => showToast('Markdown study note copied!'))
        .catch(() => showToast('Ready to copy (clipboard unavailable)'));
      break;
    }
    case 'share-card': {
      const url = `${location.origin}${location.pathname}#/feed?card=${cardId}`;
      navigator.clipboard?.writeText(url).then(() => showToast('Link copied to clipboard'))
        .catch(() => showToast(url));
      break;
    }
    case 'next-card': {
      const idx = CARDS.findIndex((c) => c.id === cardId);
      const next = CARDS[(idx + 1) % CARDS.length];
      if (ui.route === 'flow') {
        const nextEl = flowRoot.querySelector(`[data-flow-card="${next.id}"]`);
        if (nextEl) nextEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        const nextEl = document.getElementById(`card-${next.id}`);
        if (nextEl) nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      break;
    }
    case 'feed-tab':
      ui.feedTab = target.getAttribute('data-tab');
      renderFeedView();
      break;
    case 'feed-topic':
      ui.feedTopic = target.getAttribute('data-topic');
      renderFeedView();
      break;
    case 'explore-topic':
      ui.exploreTopic = target.getAttribute('data-topic');
      renderExploreView();
      break;
    case 'lib-tab':
      ui.libraryTab = target.getAttribute('data-tab');
      renderLibraryView();
      break;
    case 'open-tile-flow':
      ui.flowStartCardId = cardId;
      navigate(`#/flow?card=${cardId}`);
      break;
    case 'launch-flow':
      ui.flowStartCardId = ui.activeCardId || CARDS[0].id;
      navigate('#/flow');
      break;
    case 'close-flow':
      navigate('#/feed');
      break;
    case 'jump-card':
      navigate(`#/feed?card=${cardId}`);
      break;
    case 'jump-card-slide': {
      const si = Number(target.getAttribute('data-slide-index')) || 0;
      navigate(`#/feed?card=${cardId}&slide=${si}`);
      break;
    }
    case 'set-sort':
      ui.sortBy = target.getAttribute('data-sort');
      openFilterModal();
      renderFeedView();
      break;
    case 'set-difficulty':
      ui.difficultyFilter = target.getAttribute('data-difficulty');
      openFilterModal();
      renderFeedView();
      break;
    case 'reset-filters':
      ui.sortBy = 'syllabus';
      ui.difficultyFilter = 'all';
      state.hideMastered = false;
      ui.feedTab = 'all';
      ui.feedTopic = 'all';
      saveState();
      closeModal();
      renderFeedView();
      break;
    case 'toggle-hide-mastered':
      state.hideMastered = !state.hideMastered;
      saveState();
      if (!modalRoot.classList.contains('hidden')) openFilterModal();
      rerenderActive();
      break;
    case 'cycle-topic-pref': {
      const tid = target.getAttribute('data-topic');
      const cur = state.topicPrefs[tid];
      if (!cur) state.topicPrefs[tid] = 'follow';
      else if (cur === 'follow') state.topicPrefs[tid] = 'mute';
      else delete state.topicPrefs[tid];
      saveState();
      renderSettingsView();
      break;
    }
    case 'toggle-mute-topic': {
      const tid = target.getAttribute('data-topic');
      if (state.topicPrefs[tid] === 'mute') {
        delete state.topicPrefs[tid];
        showToast(`Unmuted ${topicMap[tid].name}`);
      } else {
        state.topicPrefs[tid] = 'mute';
        showToast(`Muted ${topicMap[tid].name}`);
      }
      saveState();
      rerenderActive();
      break;
    }
    case 'set-theme':
      state.theme = target.getAttribute('data-theme');
      saveState();
      applyTheme();
      renderSettingsView();
      break;
    case 'export-progress': {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'instastudy-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported instastudy-progress.json');
      break;
    }
    case 'reset-progress':
      if (confirm('Reset all local study progress, likes, bookmarks, quiz answers, and notes?')) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        applyTheme();
        rerenderActive();
        showToast('Progress reset');
      }
      break;
  }
});

// Theme & utility buttons
document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
  state.theme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
  if (ui.route === 'settings') renderSettingsView();
});
document.getElementById('mobile-theme-btn')?.addEventListener('click', () => {
  state.theme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
  if (ui.route === 'settings') renderSettingsView();
});
document.getElementById('btn-shortcuts')?.addEventListener('click', openShortcutsModal);
document.getElementById('mobile-progress-pill')?.addEventListener('click', () => navigate('#/library'));

// Live 1:1 touch / pointer swipe inside carousels (safe around interactive sliders/simulators)
let swipe = null;
document.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const vp = e.target.closest('.carousel-viewport');
  if (!vp || e.target.closest('button, input, select, textarea, label, .sim-card')) return;
  const track = vp.querySelector('.carousel-track');
  if (!track) return;
  const cardId = vp.getAttribute('data-carousel');
  swipe = {
    pointerId: e.pointerId,
    vp,
    track,
    cardId,
    startX: e.clientX,
    startY: e.clientY,
    lastX: e.clientX,
    startTime: performance.now(),
    width: vp.clientWidth || 1,
    cur: ui.slides[cardId] || 0,
    total: Number(vp.getAttribute('data-total')) || 1,
    axis: null,
    dx: 0
  };
});

document.addEventListener('pointermove', (e) => {
  if (!swipe || e.pointerId !== swipe.pointerId) return;
  const dx = e.clientX - swipe.startX;
  const dy = e.clientY - swipe.startY;
  if (!swipe.axis) {
    if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx) * 1.15) {
      swipe = null;
      return;
    }
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      swipe.axis = 'x';
      swipe.track.classList.add('is-dragging');
      try { swipe.vp.setPointerCapture(e.pointerId); } catch {}
    } else {
      return;
    }
  }
  swipe.dx = dx;
  swipe.lastX = e.clientX;
  const atStart = swipe.cur === 0 && dx > 0;
  const atEnd = swipe.cur === swipe.total - 1 && dx < 0;
  const resisted = (atStart || atEnd) ? dx * 0.28 : dx;
  const pct = (resisted / swipe.width) * 100;
  swipe.track.style.transform = `translate3d(calc(-${swipe.cur * 100}% + ${pct.toFixed(2)}%), 0, 0)`;
});

function finishSwipe(e) {
  if (!swipe || (e && e.pointerId !== swipe.pointerId)) return;
  const st = swipe;
  swipe = null;
  if (st.axis !== 'x') return;
  st.track.classList.remove('is-dragging');
  const elapsed = Math.max(16, performance.now() - st.startTime);
  const velocity = st.dx / elapsed; // px per ms
  const passedDist = Math.abs(st.dx) > st.width * 0.18;
  const fastFlick = Math.abs(velocity) > 0.35 && Math.abs(st.dx) > 24;
  let nextIdx = st.cur;
  if (passedDist || fastFlick) {
    nextIdx = st.dx < 0 ? st.cur + 1 : st.cur - 1;
  }
  goToSlide(st.cardId, nextIdx);
}

document.addEventListener('pointerup', finishSwipe);
document.addEventListener('pointercancel', finishSwipe);

// Live interactive simulator bindings
document.addEventListener('input', (e) => {
  const sim = e.target.closest('[data-sim-id]');
  if (sim) updateSimulator(sim);
});
document.addEventListener('change', (e) => {
  const sim = e.target.closest('[data-sim-id]');
  if (sim) updateSimulator(sim);
});
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-sim-btn]');
  if (!btn) return;
  const sim = btn.closest('[data-sim-id]');
  if (sim) handleSimClick(sim, btn.getAttribute('data-sim-btn'));
});

// Keyboard Shortcuts (matching InstaXiv Vim-style UX)
document.addEventListener('keydown', (e) => {
  const tag = e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.key === 'Escape') {
    if (!lightboxRoot.classList.contains('hidden')) closeLightbox();
    else if (!modalRoot.classList.contains('hidden')) closeModal();
    else if (ui.route === 'flow') navigate('#/feed');
    return;
  }

  if (e.key === '?') {
    e.preventDefault();
    openShortcutsModal();
    return;
  }

  const cardId = ui.activeCardId || CARDS[0]?.id;
  if (!cardId) return;
  const curSlide = ui.slides[cardId] || 0;

  if (e.key === 'l' || e.key === 'L' || e.key === 'ArrowRight') {
    e.preventDefault();
    goToSlide(cardId, curSlide + 1);
  } else if (e.key === 'h' || e.key === 'H' || e.key === 'ArrowLeft') {
    e.preventDefault();
    goToSlide(cardId, curSlide - 1);
  } else if (e.key === 'j' || e.key === 'J') {
    e.preventDefault();
    const list = ui.route === 'feed' ? getFilteredFeedCards() : CARDS;
    const idx = Math.max(0, list.findIndex((c) => c.id === cardId));
    const next = list[Math.min(list.length - 1, idx + 1)];
    if (next) {
      ui.activeCardId = next.id;
      const el = ui.route === 'flow'
        ? flowRoot.querySelector(`[data-flow-card="${next.id}"]`)
        : document.getElementById(`card-${next.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else if (e.key === 'k' || e.key === 'K') {
    e.preventDefault();
    const list = ui.route === 'feed' ? getFilteredFeedCards() : CARDS;
    const idx = Math.max(0, list.findIndex((c) => c.id === cardId));
    const prev = list[Math.max(0, idx - 1)];
    if (prev) {
      ui.activeCardId = prev.id;
      const el = ui.route === 'flow'
        ? flowRoot.querySelector(`[data-flow-card="${prev.id}"]`)
        : document.getElementById(`card-${prev.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else if (e.key === 's' || e.key === 'S') {
    const i = state.saved.indexOf(cardId);
    if (i >= 0) state.saved.splice(i, 1); else state.saved.push(cardId);
    saveState();
    rerenderActive();
    showToast(i >= 0 ? 'Removed from Saved' : 'Saved ★');
  } else if (e.key === 'm' || e.key === 'M') {
    const i = state.mastered.indexOf(cardId);
    if (i >= 0) state.mastered.splice(i, 1); else state.mastered.push(cardId);
    saveState();
    rerenderActive();
    showToast(i >= 0 ? 'Unmarked mastered' : 'Marked mastered ✓');
  } else if (e.key === 'n' || e.key === 'N') {
    openNotesModal(cardId);
  } else if (e.key === 't' || e.key === 'T') {
    state.theme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    if (ui.route === 'settings') renderSettingsView();
  } else if (e.key === ' ') {
    const s = cardMap[cardId]?.slides[curSlide];
    if (s && (s.type === 'image' || s.type === 'diagram')) {
      e.preventDefault();
      openZoomLightbox(cardId, curSlide);
    }
  }
});

// Re-render equations once deferred KaTeX finishes loading
window.addEventListener('load', () => {
  if (window.katex) rerenderActive();
});

window.addEventListener('hashchange', handleRouteChange);

// Boot
hydrateStaticIcons();
applyTheme();
handleRouteChange();
