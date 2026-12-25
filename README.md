# InstaStudy — Engineering & AI Inference Syllabi

An InstaXiv-style visual carousel study app covering **39 subtopic decks** across two tracks:

1. **Backend & Systems Concepts for Prompt Engineers** (`23 decks` · 6 Modules)
   - Boundaries, Networking & Contracts · AuthN/AuthZ & Prompt Security · Databases, RLS & Migrations · Async Queues, Idempotency & Observability · Applied DSA & Chunking · Deterministic vs. LLM, Structured Outputs, Testing & Evals
2. **P2P AI Inference Engine (From Scratch)** (`16 decks` · 5 Phases + 4-Milestone RTX 5060 Roadmap)
   - Single-Node Execution (GQA, RoPE, Prefill vs. Decode, KV Cache, Quantization) · Hardware Hierarchy & Rust/Tokio · Pipeline vs. Tensor Parallelism & Scheduling · DHT/Gossip, NAT Traversal & Failover · Spot-Check Verification, Metering & Local Build Plan

## Highlights
- **40 annotated inline SVG diagrams** + **5 custom editorial illustrations** (`assets/`) with full-screen zoom lightbox (`Space`)
- **Spec / Code contract slides** showing exact bad vs. safe JSON, SQL RLS, Pydantic/Zod, binary packet headers, and prompt specs
- **Interactive quick-check quizzes** with instant feedback inside every card
- **Built-in PDF Study Sheet Export** — instant downloadable `.pdf` (`js/pdf.js`) plus a print-ready Visual PDF Sheet (embedding diagrams & illustrations)
- **5 views:** `Feed`, `Explore` (live search + 3-col cover grid), `Flow` (full-screen vertical snap reader), `Library` (Syllabus Map, Saved, Mastered, slide-anchored Notes), and `Settings` (theme, topic personalization, JSON backup)
- **Zero-build static site** — works directly in any browser and deploys cleanly to Vercel via GitHub (`vercel.json` pre-configured)

## Project Structure
```
├── index.html
├── styles.css
├── manifest.webmanifest
├── vercel.json
├── assets/                 # 5 editorial illustrations
├── data/
│   ├── syllabus.js         # Master index: tracks, 11 modules/phases, 39 cards
│   ├── backend-cards.js    # 23 Backend & Systems decks
│   └── p2p-cards.js        # 16 P2P AI Inference decks
└── js/
    ├── app.js              # Routing, state, Flow reader, modals, shortcuts
    ├── renderers.js        # Card chrome & all 11 slide archetypes
    ├── diagrams.js         # Cover patterns + merged SVG diagram registry
    ├── diagrams-backend.js # 23 Backend & Systems SVG diagrams
    ├── diagrams-p2p.js     # 17 P2P AI Inference SVG diagrams
    └── pdf.js              # Pure-JS PDF generator + Visual Print Sheet
```

## Deploy to Vercel
Push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new):
- **Framework Preset:** `Other`
- **Build Command:** *(empty)*
- **Output Directory:** `.`
