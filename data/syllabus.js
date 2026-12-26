// ============================================================
// Master Syllabus Index — Engineering, AI Inference & Prompting
// Track 1: Backend & Systems for Prompt Engineers (6 Modules, 23 Cards)
// Track 2: P2P AI Inference Engine From Scratch (5 Phases, 16 Cards)
// Track 3: Prompt Engineering — Beginner to Advanced (8 Modules, 25 Cards)
// ============================================================
import { BACKEND_CARDS } from './backend-cards.js';
import { P2P_CARDS } from './p2p-cards.js';
import { PROMPT_CARDS } from './prompt-cards.js';
import { FMVA_CARDS } from './fmva-cards.js';
import { SIZING_CARDS } from './sizing-cards.js';
import { LIFE_CARDS } from './life-cards.js';
import { INNER_CARDS } from './inner-cards.js';
import { SQL_CARDS } from './sql-cards.js';
import { MONEY_CARDS } from './money-cards.js';
import { MARKETING_CARDS } from './marketing-cards.js';
import { DEEP_BACKEND } from './deep-backend.js';
import { DEEP_P2P } from './deep-p2p.js';
import { DEEP_PROMPT } from './deep-prompt.js';
import { CARD_SIMS, SIM_PDF_SUMMARY } from '../js/simulators.js';

const DEEP_NOTES = { ...DEEP_BACKEND, ...DEEP_P2P, ...DEEP_PROMPT };

function enrichCard(card) {
  const extra = DEEP_NOTES[card.id];
  const slides = [...card.slides];

  if (extra) {
    // Insert plain-English brief right after cover (index 1)
    if (extra.brief && !slides.some((s) => s.type === 'brief')) {
      const briefSlide = {
        ...extra.brief,
        terms: extra.brief.terms || card.keyTerms || []
      };
      slides.splice(1, 0, briefSlide);
    }

    // Insert real-world worked example before pitfalls / quiz / takeaways if card doesn't already have one
    if (extra.example && !slides.some((s) => s.type === 'example')) {
      const insertAt = slides.findIndex((s) => s.type === 'pitfalls' || s.type === 'quiz' || s.type === 'takeaways');
      if (insertAt >= 0) slides.splice(insertAt, 0, extra.example);
      else slides.push(extra.example);
    }
  }

  // Insert interactive simulator right after diagram / equation / brief if mapped (ALL tracks!)
  const simMeta = CARD_SIMS[card.id];
  if (simMeta && !slides.some((s) => s.type === 'sim')) {
    const diagIdx = slides.findIndex((s) => s.type === 'diagram');
    const insertSimAt = diagIdx >= 0 ? diagIdx + 1 : Math.min(2, slides.length);
    slides.splice(insertSimAt, 0, {
      type: 'sim',
      kicker: 'Interactive lab',
      title: simMeta.title,
      simId: simMeta.simId,
      caption: SIM_PDF_SUMMARY[simMeta.simId] || ''
    });
  }

  return {
    ...card,
    readTimeMin: Math.max(card.readTimeMin || 3, Math.ceil(slides.length / 2.2)),
    slides
  };
}

export const SYLLABUS_META = {
  title: 'InstaStudy — 10-Track Visual Learning Library',
  subtitle: '278 visual carousel decks across 10 complete tracks with briefs, diagrams, illustrations, 78 interactive labs, quizzes & PDF export',
  isMock: false
};

export const TRACKS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'p2p', label: 'P2P AI Inference (ELI5)' },
  { id: 'prompt', label: 'Prompt Engineering' },
  { id: 'fmva', label: 'CFI FMVA Playbook' },
  { id: 'sizing', label: 'Sizing Lab' },
  { id: 'life', label: 'Life & Mental Models' },
  { id: 'inner', label: 'Razors & Inner Game' },
  { id: 'sql', label: 'Big-Co SQL' },
  { id: 'money', label: 'Money' },
  { id: 'marketing', label: 'Marketing' }
];

export const TOPICS = [
  // ---- Syllabus 1: Backend & Systems ----
  {
    id: 'be-boundaries', track: 'backend', name: 'Boundaries & HTTP', monogram: 'B',
    accent: '#4338ca', glow: '#a5b4fc', dot: '#6366f1', tintBg: 'rgba(99, 102, 241, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 74% 24%, #3730a3 0%, #1e1b4b 50%, #0f0d29 100%)'
  },
  {
    id: 'be-auth', track: 'backend', name: 'Auth & Security', monogram: 'S',
    accent: '#6d28d9', glow: '#c084fc', dot: '#a855f7', tintBg: 'rgba(168, 85, 247, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 75% 24%, #581c87 0%, #2e1065 48%, #14072b 100%)'
  },
  {
    id: 'be-db', track: 'backend', name: 'Databases & State', monogram: 'D',
    accent: '#0f766e', glow: '#5eead4', dot: '#14b8a6', tintBg: 'rgba(20, 184, 166, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 22%, #115e59 0%, #063b38 50%, #041c1b 100%)'
  },
  {
    id: 'be-async', track: 'backend', name: 'Async & Failures', monogram: 'Q',
    accent: '#b45309', glow: '#fbbf24', dot: '#f59e0b', tintBg: 'rgba(245, 158, 11, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1e0c04 100%)'
  },
  {
    id: 'be-dsa', track: 'backend', name: 'Applied DSA', monogram: 'O',
    accent: '#be123c', glow: '#fda4af', dot: '#f43f5e', tintBg: 'rgba(244, 63, 94, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 22%, #9f1239 0%, #4c0519 52%, #200610 100%)'
  },
  {
    id: 'be-evals', track: 'backend', name: 'Testing & Evals', monogram: 'E',
    accent: '#047857', glow: '#6ee7b7', dot: '#10b981', tintBg: 'rgba(16, 185, 129, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 70% 24%, #065f46 0%, #064e3b 50%, #02241c 100%)'
  },

  // ---- Syllabus 2: P2P AI Inference ----
  {
    id: 'p2p-exec', track: 'p2p', name: 'LLM Execution', monogram: 'T',
    accent: '#7c3aed', glow: '#d8b4fe', dot: '#8b5cf6', tintBg: 'rgba(139, 92, 246, 0.22)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 75% 24%, #6d28d9 0%, #3b0764 50%, #190529 100%)'
  },
  {
    id: 'p2p-systems', track: 'p2p', name: 'Hardware & Rust', monogram: 'M',
    accent: '#0369a1', glow: '#7dd3fc', dot: '#0ea5e9', tintBg: 'rgba(14, 165, 233, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 70% 22%, #075985 0%, #0c4a6e 48%, #042235 100%)'
  },
  {
    id: 'p2p-dist', track: 'p2p', name: 'Distributed Split', monogram: 'P',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 32% 24%, #0f766e 0%, #134e4a 52%, #042422 100%)'
  },
  {
    id: 'p2p-net', track: 'p2p', name: 'P2P & Fault Tol.', monogram: 'N',
    accent: '#c2410c', glow: '#fdba74', dot: '#f97316', tintBg: 'rgba(249, 115, 22, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #9a3412 0%, #431407 52%, #1d0903 100%)'
  },
  {
    id: 'p2p-verify', track: 'p2p', name: 'Trust & Verify', monogram: 'V',
    accent: '#9f1239', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 74% 24%, #881337 0%, #4c0519 52%, #1e050d 100%)'
  },

  // ---- Syllabus 3: Prompt Engineering (2026 Edition) ----
  {
    id: 'pe-foundations', track: 'prompt', name: 'Prompt Basics', monogram: '1',
    accent: '#be123c', glow: '#fda4af', dot: '#f43f5e', tintBg: 'rgba(244, 63, 94, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 72% 24%, #9f1239 0%, #4c0519 52%, #1f0610 100%)'
  },
  {
    id: 'pe-techniques', track: 'prompt', name: 'Core Techniques', monogram: '2',
    accent: '#c2410c', glow: '#fdba74', dot: '#fb923c', tintBg: 'rgba(251, 146, 60, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 74% 22%, #9a3412 0%, #431407 52%, #1c0903 100%)'
  },
  {
    id: 'pe-reasoning', track: 'prompt', name: 'Reasoning & Chains', monogram: '3',
    accent: '#6d28d9', glow: '#d8b4fe', dot: '#a855f7', tintBg: 'rgba(168, 85, 247, 0.22)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #5b21b6 0%, #2e1065 50%, #14072b 100%)'
  },
  {
    id: 'pe-structured', track: 'prompt', name: 'Structured & Multi', monogram: '4',
    accent: '#0369a1', glow: '#7dd3fc', dot: '#38bdf8', tintBg: 'rgba(56, 189, 248, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 70% 24%, #075985 0%, #0c4a6e 50%, #042235 100%)'
  },
  {
    id: 'pe-context', track: 'prompt', name: 'Context & Caching', monogram: '5',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 30% 24%, #115e59 0%, #063b38 52%, #041c1b 100%)'
  },
  {
    id: 'pe-agentic', track: 'prompt', name: 'Tools & Agents', monogram: '6',
    accent: '#4338ca', glow: '#a5b4fc', dot: '#818cf8', tintBg: 'rgba(129, 140, 248, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 72% 24%, #3730a3 0%, #1e1b4b 50%, #0d0c24 100%)'
  },
  {
    id: 'pe-evals', track: 'prompt', name: 'Prompt Evals', monogram: '7',
    accent: '#047857', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 72% 22%, #065f46 0%, #064e3b 52%, #02241c 100%)'
  },
  {
    id: 'pe-security', track: 'prompt', name: 'Security & Cost', monogram: '8',
    accent: '#b45309', glow: '#fde68a', dot: '#facc15', tintBg: 'rgba(250, 204, 21, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1d0c04 100%)'
  },

  // ---- Track 4: Selective CFI FMVA Playbook (2026) ----
  {
    id: 'fmva-strategy', track: 'fmva', name: 'FMVA Strategy', monogram: '$',
    accent: '#065f46', glow: '#6ee7b7', dot: '#10b981', tintBg: 'rgba(16, 185, 129, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 72% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'fmva-core', track: 'fmva', name: 'Core Modeling', monogram: 'Σ',
    accent: '#b45309', glow: '#fde68a', dot: '#f59e0b', tintBg: 'rgba(245, 158, 11, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1e0c04 100%)'
  },
  {
    id: 'fmva-decision', track: 'fmva', name: 'Scenarios & Viz', monogram: 'Δ',
    accent: '#1d4ed8', glow: '#93c5fd', dot: '#3b82f6', tintBg: 'rgba(59, 130, 246, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #1e40af 0%, #172554 52%, #0b1330 100%)'
  },
  {
    id: 'fmva-electives', track: 'fmva', name: 'Cash & Launch', monogram: '↗',
    accent: '#0f766e', glow: '#5eead4', dot: '#14b8a6', tintBg: 'rgba(20, 184, 166, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 22%, #115e59 0%, #063b38 52%, #041d1c 100%)'
  },

  // ---- Track 5: Sizing Lab (6 Levels · 42 Lessons) ----
  {
    id: 'sz-foundations', track: 'sizing', name: 'Sizing Foundations', monogram: 'F',
    accent: '#4338ca', glow: '#a5b4fc', dot: '#818cf8', tintBg: 'rgba(129, 140, 248, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 74% 22%, #3730a3 0%, #1e1b4b 52%, #0d0c26 100%)'
  },
  {
    id: 'sz-guesstimates', track: 'sizing', name: 'Guesstimates', monogram: 'G',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #0f766e 0%, #063b38 52%, #041c1b 100%)'
  },
  {
    id: 'sz-market', track: 'sizing', name: 'Market Sizing', monogram: 'M',
    accent: '#0369a1', glow: '#7dd3fc', dot: '#38bdf8', tintBg: 'rgba(56, 189, 248, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 72% 24%, #075985 0%, #0c4a6e 50%, #042235 100%)'
  },
  {
    id: 'sz-unitecon', track: 'sizing', name: 'Unit Economics', monogram: 'U',
    accent: '#047857', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'sz-advanced', track: 'sizing', name: 'Adv. & GTM', monogram: 'A',
    accent: '#b45309', glow: '#fde68a', dot: '#fbbf24', tintBg: 'rgba(251, 191, 36, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1d0c04 100%)'
  },
  {
    id: 'sz-expert', track: 'sizing', name: 'Expert & Capstone', monogram: 'X',
    accent: '#be123c', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #9f1239 0%, #4c0519 52%, #1f0610 100%)'
  },

  // ---- Track 6: Things Worth Learning in Life (72 Decks) ----
  {
    id: 'life-thinking', track: 'life', name: 'Thinking & Decisions', monogram: 'Φ',
    accent: '#4338ca', glow: '#a5b4fc', dot: '#818cf8', tintBg: 'rgba(129, 140, 248, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 22%, #3730a3 0%, #1e1b4b 52%, #0d0c26 100%)'
  },
  {
    id: 'life-humans', track: 'life', name: 'Humans & Mind', monogram: 'Ψ',
    accent: '#be123c', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #9f1239 0%, #4c0519 52%, #1e050d 100%)'
  },
  {
    id: 'life-science', track: 'life', name: 'Math & Science', monogram: '∑',
    accent: '#0369a1', glow: '#7dd3fc', dot: '#38bdf8', tintBg: 'rgba(56, 189, 248, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 72% 24%, #075985 0%, #0c4a6e 50%, #042235 100%)'
  },
  {
    id: 'life-wealth', track: 'life', name: 'Money & Risk', monogram: '∞',
    accent: '#047857', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'life-history', track: 'life', name: 'History & Power', monogram: 'Ω',
    accent: '#b45309', glow: '#fde68a', dot: '#fbbf24', tintBg: 'rgba(251, 191, 36, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1d0c04 100%)'
  },
  {
    id: 'life-philosophy', track: 'life', name: 'Philosophy & Lang', monogram: 'λ',
    accent: '#6d28d9', glow: '#d8b4fe', dot: '#a855f7', tintBg: 'rgba(168, 85, 247, 0.22)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 75% 24%, #5b21b6 0%, #2e1065 50%, #14072b 100%)'
  },
  {
    id: 'life-character', track: 'life', name: 'Learning & Character', monogram: '★',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 32% 24%, #0f766e 0%, #134e4a 52%, #042422 100%)'
  },

  // ---- Track 7: Craft, Razors & Inner Game (36 Decks) ----
  {
    id: 'ig-razors', track: 'inner', name: 'Razors & Truth', monogram: 'R',
    accent: '#b45309', glow: '#fde68a', dot: '#fbbf24', tintBg: 'rgba(251, 191, 36, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 74% 24%, #92400e 0%, #451a03 52%, #1d0c04 100%)'
  },
  {
    id: 'ig-power', track: 'inner', name: 'Power & Dynamics', monogram: 'W',
    accent: '#9f1239', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 22%, #881337 0%, #4c0519 52%, #1e050d 100%)'
  },
  {
    id: 'ig-inner', track: 'inner', name: 'Mind & Inner Work', monogram: 'I',
    accent: '#6d28d9', glow: '#d8b4fe', dot: '#a855f7', tintBg: 'rgba(168, 85, 247, 0.22)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #5b21b6 0%, #2e1065 52%, #14072b 100%)'
  },
  {
    id: 'ig-craft', track: 'inner', name: 'Craft & High Agency', monogram: 'C',
    accent: '#047857', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 30% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },

  // ---- Track 8: Big-Company SQL & Filtering Logic (18 Decks) ----
  {
    id: 'sql-found', track: 'sql', name: 'SQL Foundations', monogram: 'Q',
    accent: '#0369a1', glow: '#7dd3fc', dot: '#38bdf8', tintBg: 'rgba(56, 189, 248, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 74% 22%, #075985 0%, #0c4a6e 52%, #042235 100%)'
  },
  {
    id: 'sql-joins', track: 'sql', name: 'Joins & Sets', monogram: '⋈',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #115e59 0%, #063b38 52%, #041c1b 100%)'
  },
  {
    id: 'sql-cte', track: 'sql', name: 'CTEs & Writes', monogram: 'W',
    accent: '#4338ca', glow: '#a5b4fc', dot: '#818cf8', tintBg: 'rgba(129, 140, 248, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #3730a3 0%, #1e1b4b 52%, #0d0c26 100%)'
  },
  {
    id: 'sql-window', track: 'sql', name: 'Window Analytics', monogram: '▤',
    accent: '#047857', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'sql-perf', track: 'sql', name: 'Plans & Big-Co', monogram: '⚡',
    accent: '#6d28d9', glow: '#d8b4fe', dot: '#a855f7', tintBg: 'rgba(168, 85, 247, 0.22)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 24%, #5b21b6 0%, #2e1065 52%, #14072b 100%)'
  },

  // ---- Track 9: Money — Wealth, Investing & Psychology (25 Decks) ----
  {
    id: 'mn-foundations', track: 'money', name: 'Wealth Foundations', monogram: '₹',
    accent: '#047857', glow: '#6ee7b7', dot: '#10b981', tintBg: 'rgba(16, 185, 129, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 74% 22%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'mn-value', track: 'money', name: 'Value Masters', monogram: 'M',
    accent: '#1d4ed8', glow: '#93c5fd', dot: '#3b82f6', tintBg: 'rgba(59, 130, 246, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #1e40af 0%, #172554 52%, #0b1330 100%)'
  },
  {
    id: 'mn-risk', track: 'money', name: 'Risk & Cycles', monogram: 'Δ',
    accent: '#b45309', glow: '#fde68a', dot: '#f59e0b', tintBg: 'rgba(245, 158, 11, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #92400e 0%, #451a03 52%, #1e0c04 100%)'
  },
  {
    id: 'mn-econ', track: 'money', name: 'Trade-Offs & Mind', monogram: '⇄',
    accent: '#0f766e', glow: '#5eead4', dot: '#2dd4bf', tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'contours', gradient: 'radial-gradient(circle at 72% 24%, #115e59 0%, #063b38 52%, #041c1b 100%)'
  },
  {
    id: 'mn-biases', track: 'money', name: 'Market Biases', monogram: 'ψ',
    accent: '#9f1239', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'dots', gradient: 'radial-gradient(circle at 72% 24%, #881337 0%, #4c0519 52%, #1e050d 100%)'
  },

  // ---- Track 10: Marketing — Retention, Brand, Offers & Copy (9 Decks) ----
  {
    id: 'mkt-growth', track: 'marketing', name: 'Retention & Virality', monogram: '↻',
    accent: '#059669', glow: '#6ee7b7', dot: '#34d399', tintBg: 'rgba(52, 211, 153, 0.2)',
    pattern: 'waves', gradient: 'radial-gradient(circle at 30% 24%, #065f46 0%, #022c22 52%, #021a14 100%)'
  },
  {
    id: 'mkt-brand', track: 'marketing', name: 'Brand & Positioning', monogram: '★',
    accent: '#be123c', glow: '#fda4af', dot: '#fb7185', tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'orbits', gradient: 'radial-gradient(circle at 74% 24%, #9f1239 0%, #4c0519 52%, #1f0610 100%)'
  },
  {
    id: 'mkt-copy', track: 'marketing', name: 'Offers & Copy', monogram: '✎',
    accent: '#b45309', glow: '#fde68a', dot: '#fbbf24', tintBg: 'rgba(251, 191, 36, 0.2)',
    pattern: 'grid', gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1d0c04 100%)'
  }
];

export const UNITS = [
  // Track 1
  { id: 'be-m1', track: 'backend', label: 'Module 1', title: 'Boundaries, Networking & Contracts' },
  { id: 'be-m2', track: 'backend', label: 'Module 2', title: 'Authentication, Authorization & Abuse Protection' },
  { id: 'be-m3', track: 'backend', label: 'Module 3', title: 'Databases, State & Migrations' },
  { id: 'be-m4', track: 'backend', label: 'Module 4', title: 'Async Execution, Time & Failure Handling' },
  { id: 'be-m5', track: 'backend', label: 'Module 5', title: 'Applied DSA — Prompt-Engineer Edition' },
  { id: 'be-m6', track: 'backend', label: 'Module 6', title: 'Testing, Structured Outputs & AI Evals' },
  // Track 2
  { id: 'p2p-p1', track: 'p2p', label: 'Phase 1', title: 'Single-Node LLM Execution Foundations' },
  { id: 'p2p-p2', track: 'p2p', label: 'Phase 2', title: 'Systems Programming & Hardware Reality' },
  { id: 'p2p-p3', track: 'p2p', label: 'Phase 3', title: 'Model Partitioning & Distributed Inference' },
  { id: 'p2p-p4', track: 'p2p', label: 'Phase 4', title: 'P2P Networking & Fault Tolerance' },
  { id: 'p2p-p5', track: 'p2p', label: 'Phase 5', title: 'Verification, Security, Incentives & Milestones' },
  // Track 3
  { id: 'pe-m1', track: 'prompt', label: 'Level 1 · M1', title: 'How LLMs Read Prompts' },
  { id: 'pe-m2', track: 'prompt', label: 'Level 1 · M2', title: 'Core Prompting Techniques' },
  { id: 'pe-m3', track: 'prompt', label: 'Level 2 · M3', title: 'Reasoning & Task Decomposition' },
  { id: 'pe-m4', track: 'prompt', label: 'Level 2 · M4', title: 'System Prompts & Structured Outputs' },
  { id: 'pe-m5', track: 'prompt', label: 'Level 2 · M5', title: 'Prompt Management & Context Engineering' },
  { id: 'pe-m6', track: 'prompt', label: 'Level 3 · M6', title: 'Tool Use & Agentic Systems' },
  { id: 'pe-m7', track: 'prompt', label: 'Level 3 · M7', title: 'Prompt Evaluation & Regression Testing' },
  { id: 'pe-m8', track: 'prompt', label: 'Level 3 · M8', title: 'Security, Injection, Cost & Practice Projects' },
  // Track 4
  { id: 'fmva-m1', track: 'fmva', label: 'FMVA · M1', title: 'Strategy & Institutional Standards' },
  { id: 'fmva-m2', track: 'fmva', label: 'FMVA · M2', title: 'Core Modeling Engine (~18.5h)' },
  { id: 'fmva-m3', track: 'fmva', label: 'FMVA · M3', title: 'Scenarios & Executive Dashboard (~4.5h)' },
  { id: 'fmva-m4', track: 'fmva', label: 'FMVA · M4', title: '2026 Electives, Unit Econ & Launch' },
  // Track 5: Sizing Lab
  { id: 'sz-l1', track: 'sizing', label: 'Sizing · Lv 1', title: 'Foundations (4 lessons · Gate 1: 8/10)' },
  { id: 'sz-l2', track: 'sizing', label: 'Sizing · Lv 2', title: 'Guesstimates (6 lessons · Gate 2: 3 within 2×)' },
  { id: 'sz-l3', track: 'sizing', label: 'Sizing · Lv 3', title: 'Market Sizing (7 lessons · Gate 3: 3 within 1.5×)' },
  { id: 'sz-l4', track: 'sizing', label: 'Sizing · Lv 4', title: 'Unit Economics & Leafline Tea (11 lessons · Gate 4: 3%)' },
  { id: 'sz-l5', track: 'sizing', label: 'Sizing · Lv 5', title: 'Advanced, GTM & Calibration (10 lessons · Gate 5: 16/20)' },
  { id: 'sz-l6', track: 'sizing', label: 'Sizing · Lv 6', title: 'Expert, Critique & Capstone (4 lessons · Final Exam)' },
  // Track 6: Things Worth Learning in Life
  { id: 'life-m1', track: 'life', label: 'Life · M1', title: 'Thinking & Decision Toolkit (13 decks)' },
  { id: 'life-m2', track: 'life', label: 'Life · M2', title: 'Humans, Behavior & Mind (11 decks)' },
  { id: 'life-m3', track: 'life', label: 'Life · M3', title: 'Math, Science & Computation (12 decks)' },
  { id: 'life-m4', track: 'life', label: 'Life · M4', title: 'Money, Risk & Long-Term Wealth (7 decks)' },
  { id: 'life-m5', track: 'life', label: 'Life · M5', title: 'History, Power & Society (11 decks)' },
  { id: 'life-m6', track: 'life', label: 'Life · M6', title: 'Philosophy, Meaning & Language (9 decks)' },
  { id: 'life-m7', track: 'life', label: 'Life · M7', title: 'Meta-Learning & Character (9 decks)' },
  // Track 7: Craft, Razors & Inner Game
  { id: 'ig-m1', track: 'inner', label: 'Inner · M1', title: 'Razors, Strategy & Truth Tools (10 decks)' },
  { id: 'ig-m2', track: 'inner', label: 'Inner · M2', title: 'Power, Status & Social Reality (8 decks)' },
  { id: 'ig-m3', track: 'inner', label: 'Inner · M3', title: 'Mind, Nervous System & Inner Work (9 decks)' },
  { id: 'ig-m4', track: 'inner', label: 'Inner · M4', title: 'Craft, Focus & Deep Execution (9 decks)' },
  // Track 8: Big-Company SQL & Filtering Logic
  { id: 'sql-s1', track: 'sql', label: 'SQL · Stage 1', title: 'Foundations & Filtering Mechanics (4 decks)' },
  { id: 'sql-s2', track: 'sql', label: 'SQL · Stage 2', title: 'Relational Joins & Set Logic (3 decks)' },
  { id: 'sql-s3', track: 'sql', label: 'SQL · Stage 3', title: 'Structuring Multi-Step Queries & DML (3 decks)' },
  { id: 'sql-s4', track: 'sql', label: 'SQL · Stage 4', title: 'Analytical & Time-Series SQL (4 decks)' },
  { id: 'sql-s5', track: 'sql', label: 'SQL · Stage 5', title: 'Warehouse Performance & Big-Co Logic (4 decks)' },
  // Track 9: Money — Wealth, Investing & Psychology
  { id: 'mn-m1', track: 'money', label: 'Money · M1', title: 'Wealth Foundations (5 decks)' },
  { id: 'mn-m2', track: 'money', label: 'Money · M2', title: 'Value Investing Masters (5 decks)' },
  { id: 'mn-m3', track: 'money', label: 'Money · M3', title: 'Risk, Probability & Cycles (5 decks)' },
  { id: 'mn-m4', track: 'money', label: 'Money · M4', title: 'Economic Trade-Offs & Psychology (5 decks)' },
  { id: 'mn-m5', track: 'money', label: 'Money · M5', title: 'Behavioral Biases in Markets (5 decks)' },
  // Track 10: Marketing — Retention, Brand, Offers & Copy
  { id: 'mkt-m1', track: 'marketing', label: 'Mkt · M1', title: 'Retention, Packaging & Virality (3 decks)' },
  { id: 'mkt-m2', track: 'marketing', label: 'Mkt · M2', title: 'Brand, Positioning & Media (4 decks)' },
  { id: 'mkt-m3', track: 'marketing', label: 'Mkt · M3', title: 'Offers & Direct Response Copy (2 decks)' }
];

export const CARDS = [...BACKEND_CARDS, ...P2P_CARDS, ...PROMPT_CARDS, ...FMVA_CARDS, ...SIZING_CARDS, ...LIFE_CARDS, ...INNER_CARDS, ...SQL_CARDS, ...MONEY_CARDS, ...MARKETING_CARDS].map(enrichCard);
