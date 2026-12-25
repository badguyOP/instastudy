// ============================================================
// Reusable SVG icons, slide renderers, and card chrome
// ============================================================
import { renderCoverPattern, DIAGRAM_BUILDERS } from './diagrams.js';
import { renderSimulatorMarkup } from './simulators.js';

export const ICONS = {
  feed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/></svg>`,
  explore: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>`,
  flow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9.5 10.5L12 8l2.5 2.5"/><path d="M9.5 13.5L12 16l2.5-2.5"/></svg>`,
  library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5v13"/><path d="M9 4.5v14"/><path d="M14 5.5l4 13"/><path d="M18.5 5l2.5 13"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  keyboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2.2" fill="var(--bg)"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2.2" fill="var(--bg)"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="10" cy="17" r="2.2" fill="var(--bg)"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="21" height="21"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFilled: `<svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="21" height="21"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starFilled: `<svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8"/></svg>`,
  checkCircleFilled: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.3l-3.6-3.6 1.4-1.4 2.2 2.2 4.8-4.8 1.4 1.4z"/></svg>`,
  zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
  pdf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="19" height="19"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="12" y1="12" x2="12" y2="18"/></svg>`,
  chevLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polyline points="9 18 15 12 9 6"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`
};

export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderLatex(latex, fallbackText) {
  if (typeof window !== 'undefined' && window.katex && latex) {
    try {
      return window.katex.renderToString(latex, { displayMode: true, throwOnError: false });
    } catch {
      // fall through
    }
  }
  return `<span class="equation-fallback">${escapeHtml(fallbackText || latex)}</span>`;
}

export function renderSlide(slide, index, total, card, topic, state) {
  const accent = topic.accent;
  const counter = `${index + 1} / ${total}`;

  if (slide.type === 'cover') {
    return `
      <div class="slide-cover" style="background: ${topic.gradient};">
        ${renderCoverPattern(topic.pattern, topic.glow)}
        <div class="cover-top">
          <span class="cover-pill">
            <span class="cover-pill-dot" style="background:${topic.glow}"></span>
            ${escapeHtml(topic.name)}
          </span>
          <span class="slide-counter-chip">${counter}</span>
        </div>
        <div class="cover-body">
          <h2 class="cover-hook">${escapeHtml(slide.hook)}</h2>
          ${slide.metric ? `
            <div class="cover-metric-strip">
              <span class="cover-metric-val">${escapeHtml(slide.metric.value)}</span>
              <span class="cover-metric-label">${escapeHtml(slide.metric.label)}</span>
            </div>` : ''}
          <hr class="cover-divider" />
          <p class="cover-subtitle">${escapeHtml(slide.subtitle)}</p>
          <div class="cover-meta-row">
            <span>${escapeHtml(card.unitLabel)} · ${escapeHtml(card.difficulty)}</span>
            <span>${total} slides, ${card.readTimeMin} min</span>
          </div>
          <div class="cover-footer">
            <span class="cover-brand">InstaStudy</span>
            <span class="cover-code">${escapeHtml(card.code)}</span>
          </div>
        </div>
      </div>`;
  }

  if (slide.type === 'takeaways') {
    const isMastered = state.mastered.includes(card.id);
    return `
      <div class="slide-takeaways" style="background: ${topic.gradient};">
        ${renderCoverPattern(topic.pattern, topic.glow)}
        <div class="cover-top">
          <span class="cover-pill">
            <span class="cover-pill-dot" style="background:${topic.glow}"></span>
            Why it matters
          </span>
          <span class="slide-counter-chip">${counter}</span>
        </div>
        <div style="position:relative; z-index:2; margin-top:26px;">
          <h2 class="cover-hook" style="font-size:clamp(26px,5.4vw,33px); margin-bottom:10px;">${escapeHtml(slide.title || 'Key Takeaways')}</h2>
          <ul class="takeaways-list">
            ${(slide.bullets || []).map((b) => `<li><span class="takeaway-check">✓</span><span>${escapeHtml(b)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="end-actions">
          <button type="button" class="end-btn ${isMastered ? 'mastered-active' : 'primary'}" data-action="toggle-mastered" data-card-id="${card.id}">
            ${isMastered ? '✓ Mastered' : 'Mark mastered'}
          </button>
          <button type="button" class="end-btn" data-action="download-pdf" data-card-id="${card.id}">Download PDF</button>
          <button type="button" class="end-btn" data-action="print-pdf" data-card-id="${card.id}">Visual PDF sheet</button>
          <button type="button" class="end-btn" data-action="next-card" data-card-id="${card.id}">Next subtopic →</button>
        </div>
      </div>`;
  }

  // Interior light editorial paper slides
  let inner = '';
  const kickerColor = `color: ${accent};`;

  switch (slide.type) {
    case 'sim':
      inner = `
        <h3 class="slide-heading" style="font-size:20px; margin-bottom:8px;">${escapeHtml(slide.title)}</h3>
        ${renderSimulatorMarkup(slide.simId, card.id)}`;
      break;

    case 'brief':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        ${(slide.paragraphs || []).map((p) => `<p class="brief-para">${escapeHtml(p)}</p>`).join('')}
        ${slide.analogy ? `
          <div class="analogy-box">
            <div class="analogy-label">Analogy / Mental Model</div>
            <p class="analogy-text">${escapeHtml(slide.analogy)}</p>
          </div>` : ''}
        ${slide.terms?.length ? `
          <div class="term-chips">
            ${slide.terms.map((t) => `<span class="term-chip">${escapeHtml(t)}</span>`).join('')}
          </div>` : ''}
        ${slide.remember ? `<p class="brief-takeaway"><strong>Core idea:</strong> ${escapeHtml(slide.remember)}</p>` : ''}`;
      break;

    case 'concept':
    case 'compare':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <p class="slide-body-text">${escapeHtml(slide.body)}</p>
        ${slide.compare ? `
          <div class="compare-stack">
            <div class="callout-box alt">
              <div class="callout-label">${escapeHtml(slide.compare.beforeLabel)}</div>
              <p class="callout-text">${escapeHtml(slide.compare.beforeText)}</p>
            </div>
            <div class="callout-box">
              <div class="callout-label">${escapeHtml(slide.compare.afterLabel)}</div>
              <p class="callout-text">${escapeHtml(slide.compare.afterText)}</p>
            </div>
          </div>` : ''}
        ${slide.bullets ? `<ul class="slide-bullets">${slide.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}`;
      break;

    case 'image':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <div class="figure-frame">
          <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.alt || slide.title)}" loading="lazy" />
          <button type="button" class="zoom-btn" data-action="zoom-slide" data-card-id="${card.id}" data-slide-index="${index}" aria-label="Zoom image">${ICONS.zoom}</button>
        </div>
        <p class="figure-caption">${escapeHtml(slide.caption)}</p>`;
      break;

    case 'diagram': {
      const builder = DIAGRAM_BUILDERS[slide.diagramId];
      const svgMarkup = builder ? builder() : '<p>Diagram unavailable</p>';
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <div class="figure-frame">
          ${svgMarkup}
          <button type="button" class="zoom-btn" data-action="zoom-slide" data-card-id="${card.id}" data-slide-index="${index}" aria-label="Zoom diagram">${ICONS.zoom}</button>
        </div>
        <p class="figure-caption">${escapeHtml(slide.caption)}</p>`;
      break;
    }

    case 'spec':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        ${slide.intro ? `<p class="slide-body-text">${escapeHtml(slide.intro)}</p>` : ''}
        <pre class="spec-code-block">${escapeHtml(slide.code)}</pre>
        ${slide.promptTip ? `
          <div class="prompt-tip-box">
            <strong>What to demand in your spec / prompt</strong>
            ${escapeHtml(slide.promptTip)}
          </div>` : ''}`;
      break;

    case 'equation':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <p class="slide-body-text">${escapeHtml(slide.intro || '')}</p>
        <div class="equation-card">${renderLatex(slide.latex, slide.fallback)}</div>
        <div class="term-list">
          ${(slide.terms || []).map((t) => `
            <div class="term-row">
              <span class="term-symbol">${escapeHtml(t.symbol)}</span>
              <span class="term-desc">${escapeHtml(t.meaning)}</span>
            </div>`).join('')}
        </div>`;
      break;

    case 'example':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <div class="example-problem"><strong>Problem:</strong> ${escapeHtml(slide.problem)}</div>
        <div class="steps-list">
          ${(slide.steps || []).map((s, i) => `
            <div class="step-item">
              <span class="step-num">${i + 1}</span>
              <div class="step-content"><strong>${escapeHtml(s.label)}</strong>${escapeHtml(s.detail)}</div>
            </div>`).join('')}
        </div>
        ${slide.answer ? `<div class="example-answer">Answer: ${escapeHtml(slide.answer)}</div>` : ''}`;
      break;

    case 'table':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        ${slide.intro ? `<p class="slide-body-text">${escapeHtml(slide.intro)}</p>` : ''}
        <div class="paper-table-wrap">
          <table class="paper-table">
            <thead>
              <tr>${(slide.columns || []).map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${(slide.rows || []).map((row) => `
                <tr class="${row.highlight ? 'row-highlight' : ''}">
                  ${row.cells.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${slide.note ? `<p class="figure-caption">${escapeHtml(slide.note)}</p>` : ''}`;
      break;

    case 'pitfalls':
      inner = `
        <h3 class="slide-heading">${escapeHtml(slide.title)}</h3>
        <div class="pitfall-list">
          ${(slide.items || []).map((p) => `
            <div class="pitfall-card">
              <p class="pitfall-title">⚠ ${escapeHtml(p.title)}</p>
              <p class="pitfall-desc">${escapeHtml(p.detail)}</p>
            </div>`).join('')}
        </div>`;
      break;

    case 'quiz': {
      const answered = state.quizAnswers[card.id];
      const hasAnswered = answered !== undefined && answered !== null;
      const letters = ['A', 'B', 'C', 'D'];
      inner = `
        <h3 class="slide-heading" style="font-size:21px;">Quick Check</h3>
        <p class="quiz-question">${escapeHtml(slide.question)}</p>
        <div class="quiz-options">
          ${(slide.options || []).map((opt, oi) => {
            let cls = 'quiz-opt';
            if (hasAnswered) {
              if (oi === slide.correctIndex) cls += ' is-correct';
              else if (oi === answered) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" ${hasAnswered ? 'disabled' : ''} data-action="answer-quiz" data-card-id="${card.id}" data-option-index="${oi}">
                <span class="quiz-opt-key">${letters[oi] || oi + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`;
          }).join('')}
        </div>
        ${hasAnswered ? `
          <div class="quiz-feedback ${answered === slide.correctIndex ? '' : 'wrong'}">
            <strong>${answered === slide.correctIndex ? 'Spot on! ' : 'Not quite. '}</strong>${escapeHtml(slide.explanation)}
          </div>` : ''}`;
      break;
    }

    default:
      inner = `<h3 class="slide-heading">${escapeHtml(slide.title || '')}</h3><p class="slide-body-text">${escapeHtml(slide.body || '')}</p>`;
  }

  return `
    <div class="slide-paper" style="--slide-accent:${accent};">
      <div class="slide-paper-header">
        <span class="slide-kicker" style="${kickerColor}">● ${escapeHtml(slide.kicker || slide.type)}</span>
        <span class="slide-paper-counter">${index + 1} / ${total}</span>
      </div>
      ${inner}
    </div>`;
}

export function renderCarousel(card, topic, state, currentSlide, context = 'feed') {
  const total = card.slides.length;
  const activeSlide = card.slides[currentSlide] || card.slides[0];
  const isLight = activeSlide.type !== 'cover' && activeSlide.type !== 'takeaways';

  return `
    <div class="carousel-viewport ${isLight ? 'is-light-slide' : ''}" data-carousel="${card.id}" data-context="${context}" data-slide="${currentSlide}" data-total="${total}">
      <div class="story-progress">
        ${card.slides.map((_, i) => `<span class="story-seg ${i <= currentSlide ? 'done' : ''}"></span>`).join('')}
      </div>
      <div class="carousel-track" style="transform: translateX(-${currentSlide * 100}%);">
        ${card.slides.map((s, i) => `<div class="carousel-slide">${renderSlide(s, i, total, card, topic, state)}</div>`).join('')}
      </div>
      <button type="button" class="carousel-arrow prev" data-action="prev-slide" data-card-id="${card.id}" aria-label="Previous slide" ${currentSlide === 0 ? 'disabled' : ''}>${ICONS.chevLeft}</button>
      <button type="button" class="carousel-arrow next" data-action="next-slide" data-card-id="${card.id}" aria-label="Next slide" ${currentSlide === total - 1 ? 'disabled' : ''}>${ICONS.chevRight}</button>
    </div>`;
}

export function renderStudyCard(card, topic, state, currentSlide, isExpanded) {
  const liked = state.liked.includes(card.id);
  const saved = state.saved.includes(card.id);
  const mastered = state.mastered.includes(card.id);
  const noteCount = (state.notes[card.id] || []).length;
  const likeTotal = card.baseLikes + (liked ? 1 : 0);

  return `
    <article class="study-card focused-card" id="card-${card.id}" data-card-id="${card.id}">
      <header class="card-header">
        <span class="card-avatar" style="background:${topic.tintBg}; color:${topic.glow};">${escapeHtml(topic.monogram)}</span>
        <div class="card-header-meta">
          <div class="card-title-row">
            <span class="card-author-title">${escapeHtml(card.title)}</span>
            <span class="badge-inline">${escapeHtml(card.difficulty)}</span>
            ${mastered ? '<span class="badge-inline badge-mastered">Mastered</span>' : ''}
          </div>
          <div class="card-subline">${escapeHtml(card.unitLabel)} in ${escapeHtml(topic.name)} · ${escapeHtml(card.code)}</div>
        </div>
        <button type="button" class="card-more-btn" data-action="open-card-menu" data-card-id="${card.id}" aria-label="More options">${ICONS.more}</button>
      </header>

      ${renderCarousel(card, topic, state, currentSlide, 'feed')}

      <div class="card-actions">
        <div class="card-actions-left">
          <button type="button" class="action-btn ${liked ? 'liked' : ''}" data-action="toggle-like" data-card-id="${card.id}" aria-label="Like card">
            ${liked ? ICONS.heartFilled : ICONS.heart}
          </button>
          <button type="button" class="action-btn" data-action="open-notes" data-card-id="${card.id}" aria-label="Study notes">
            ${ICONS.note}
          </button>
          <button type="button" class="action-btn" data-action="share-card" data-card-id="${card.id}" aria-label="Share card">
            ${ICONS.share}
          </button>
          <button type="button" class="action-btn" data-action="download-pdf" data-card-id="${card.id}" aria-label="Download PDF study sheet" title="Download PDF study sheet">
            ${ICONS.pdf}
          </button>
          <span class="action-slide-count" data-slide-counter="${card.id}">${currentSlide + 1} / ${card.slides.length}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <button type="button" class="action-btn ${mastered ? 'mastered' : ''}" data-action="toggle-mastered" data-card-id="${card.id}" aria-label="Mark mastered" title="${mastered ? 'Mastered' : 'Mark mastered'}">
            ${mastered ? ICONS.checkCircleFilled : ICONS.checkCircle}
          </button>
          <button type="button" class="action-btn ${saved ? 'saved' : ''}" data-action="toggle-save" data-card-id="${card.id}" aria-label="Save card">
            ${saved ? ICONS.starFilled : ICONS.star}
          </button>
        </div>
      </div>

      <div class="card-meta-row">
        <span class="card-likes-bold">${likeTotal} likes</span>
        <span class="card-meta-muted">· ${card.slides.length} slides, ${card.readTimeMin} min read</span>
      </div>

      <div class="card-caption">
        <strong>${escapeHtml(card.title)}</strong> ${escapeHtml(isExpanded ? card.summary : card.summary.slice(0, 118) + (card.summary.length > 118 ? '…' : ''))}
        <button type="button" class="more-link" data-action="toggle-expand" data-card-id="${card.id}">${isExpanded ? 'less' : 'more'}</button>
      </div>

      ${isExpanded ? `
        <div class="expanded-details">
          <div>
            <h4>Learning objectives</h4>
            <ul style="margin:0; padding-left:18px;">
              ${card.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>Prerequisites</h4>
            <span>${escapeHtml(card.prerequisites.join(' · '))}</span>
          </div>
          <div>
            <h4>Key terms</h4>
            <span>${escapeHtml(card.keyTerms.join(', '))}</span>
          </div>
        </div>` : ''}

      <button type="button" class="card-comments-link" data-action="open-notes" data-card-id="${card.id}">
        ${noteCount === 0 ? 'Add a slide-anchored study note…' : `View ${noteCount} study note${noteCount === 1 ? '' : 's'}`}
      </button>
      <div class="card-unit-stamp">${escapeHtml(card.unitLabel)} · ${escapeHtml(card.topicTag)}</div>
    </article>`;
}
