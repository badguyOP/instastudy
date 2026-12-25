// ============================================================
// Master Syllabus Index — Engineering & AI Inference Syllabi
// Track 1: Backend & Systems for Prompt Engineers (6 Modules, 23 Cards)
// Track 2: P2P AI Inference Engine From Scratch (5 Phases, 16 Cards)
// ============================================================
import { BACKEND_CARDS } from './backend-cards.js';
import { P2P_CARDS } from './p2p-cards.js';

export const SYLLABUS_META = {
  title: 'Engineering & AI Inference Syllabi',
  subtitle: '39 visual carousel decks across Backend Systems (prompt-engineering focus) & P2P AI Inference (RTX 5060 8GB local build path)',
  isMock: false
};

export const TRACKS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'p2p', label: 'P2P AI Inference' }
];

export const TOPICS = [
  // ---- Syllabus 1: Backend & Systems ----
  {
    id: 'be-boundaries',
    track: 'backend',
    name: 'Boundaries & HTTP',
    monogram: 'B',
    accent: '#4338ca',
    glow: '#a5b4fc',
    dot: '#6366f1',
    tintBg: 'rgba(99, 102, 241, 0.2)',
    pattern: 'grid',
    gradient: 'radial-gradient(circle at 74% 24%, #3730a3 0%, #1e1b4b 50%, #0f0d29 100%)'
  },
  {
    id: 'be-auth',
    track: 'backend',
    name: 'Auth & Security',
    monogram: 'S',
    accent: '#6d28d9',
    glow: '#c084fc',
    dot: '#a855f7',
    tintBg: 'rgba(168, 85, 247, 0.2)',
    pattern: 'orbits',
    gradient: 'radial-gradient(circle at 75% 24%, #581c87 0%, #2e1065 48%, #14072b 100%)'
  },
  {
    id: 'be-db',
    track: 'backend',
    name: 'Databases & State',
    monogram: 'D',
    accent: '#0f766e',
    glow: '#5eead4',
    dot: '#14b8a6',
    tintBg: 'rgba(20, 184, 166, 0.2)',
    pattern: 'waves',
    gradient: 'radial-gradient(circle at 30% 22%, #115e59 0%, #063b38 50%, #041c1b 100%)'
  },
  {
    id: 'be-async',
    track: 'backend',
    name: 'Async & Failures',
    monogram: 'Q',
    accent: '#b45309',
    glow: '#fbbf24',
    dot: '#f59e0b',
    tintBg: 'rgba(245, 158, 11, 0.2)',
    pattern: 'contours',
    gradient: 'radial-gradient(circle at 72% 24%, #92400e 0%, #451a03 52%, #1e0c04 100%)'
  },
  {
    id: 'be-dsa',
    track: 'backend',
    name: 'Applied DSA',
    monogram: 'O',
    accent: '#be123c',
    glow: '#fda4af',
    dot: '#f43f5e',
    tintBg: 'rgba(244, 63, 94, 0.2)',
    pattern: 'dots',
    gradient: 'radial-gradient(circle at 72% 22%, #9f1239 0%, #4c0519 52%, #200610 100%)'
  },
  {
    id: 'be-evals',
    track: 'backend',
    name: 'Testing & Evals',
    monogram: 'E',
    accent: '#047857',
    glow: '#6ee7b7',
    dot: '#10b981',
    tintBg: 'rgba(16, 185, 129, 0.2)',
    pattern: 'grid',
    gradient: 'radial-gradient(circle at 70% 24%, #065f46 0%, #064e3b 50%, #02241c 100%)'
  },

  // ---- Syllabus 2: P2P AI Inference ----
  {
    id: 'p2p-exec',
    track: 'p2p',
    name: 'LLM Execution',
    monogram: 'T',
    accent: '#7c3aed',
    glow: '#d8b4fe',
    dot: '#8b5cf6',
    tintBg: 'rgba(139, 92, 246, 0.22)',
    pattern: 'orbits',
    gradient: 'radial-gradient(circle at 75% 24%, #6d28d9 0%, #3b0764 50%, #190529 100%)'
  },
  {
    id: 'p2p-systems',
    track: 'p2p',
    name: 'Hardware & Rust',
    monogram: 'M',
    accent: '#0369a1',
    glow: '#7dd3fc',
    dot: '#0ea5e9',
    tintBg: 'rgba(14, 165, 233, 0.2)',
    pattern: 'grid',
    gradient: 'radial-gradient(circle at 70% 22%, #075985 0%, #0c4a6e 48%, #042235 100%)'
  },
  {
    id: 'p2p-dist',
    track: 'p2p',
    name: 'Distributed Split',
    monogram: 'P',
    accent: '#0f766e',
    glow: '#5eead4',
    dot: '#2dd4bf',
    tintBg: 'rgba(45, 212, 191, 0.2)',
    pattern: 'waves',
    gradient: 'radial-gradient(circle at 32% 24%, #0f766e 0%, #134e4a 52%, #042422 100%)'
  },
  {
    id: 'p2p-net',
    track: 'p2p',
    name: 'P2P & Fault Tol.',
    monogram: 'N',
    accent: '#c2410c',
    glow: '#fdba74',
    dot: '#f97316',
    tintBg: 'rgba(249, 115, 22, 0.2)',
    pattern: 'contours',
    gradient: 'radial-gradient(circle at 72% 24%, #9a3412 0%, #431407 52%, #1d0903 100%)'
  },
  {
    id: 'p2p-verify',
    track: 'p2p',
    name: 'Trust & Verify',
    monogram: 'V',
    accent: '#9f1239',
    glow: '#fda4af',
    dot: '#fb7185',
    tintBg: 'rgba(251, 113, 133, 0.2)',
    pattern: 'dots',
    gradient: 'radial-gradient(circle at 74% 24%, #881337 0%, #4c0519 52%, #1e050d 100%)'
  }
];

export const UNITS = [
  { id: 'be-m1', track: 'backend', label: 'Module 1', title: 'Boundaries, Networking & Contracts' },
  { id: 'be-m2', track: 'backend', label: 'Module 2', title: 'Authentication, Authorization & Abuse Protection' },
  { id: 'be-m3', track: 'backend', label: 'Module 3', title: 'Databases, State & Migrations' },
  { id: 'be-m4', track: 'backend', label: 'Module 4', title: 'Async Execution, Time & Failure Handling' },
  { id: 'be-m5', track: 'backend', label: 'Module 5', title: 'Applied DSA — Prompt-Engineer Edition' },
  { id: 'be-m6', track: 'backend', label: 'Module 6', title: 'Testing, Structured Outputs & AI Evals' },
  { id: 'p2p-p1', track: 'p2p', label: 'Phase 1', title: 'Single-Node LLM Execution Foundations' },
  { id: 'p2p-p2', track: 'p2p', label: 'Phase 2', title: 'Systems Programming & Hardware Reality' },
  { id: 'p2p-p3', track: 'p2p', label: 'Phase 3', title: 'Model Partitioning & Distributed Inference' },
  { id: 'p2p-p4', track: 'p2p', label: 'Phase 4', title: 'P2P Networking & Fault Tolerance' },
  { id: 'p2p-p5', track: 'p2p', label: 'Phase 5', title: 'Verification, Security, Incentives & Milestones' }
];

export const CARDS = [...BACKEND_CARDS, ...P2P_CARDS];
