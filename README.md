# InstaStudy — Engineering, AI Inference & Prompt Engineering

An InstaXiv-style visual carousel study app covering **3 complete tracks** (**64 subtopic decks**):

1. **Backend & Systems Concepts for Prompt Engineers** (`23 decks` · 6 Modules)
   - Boundaries & HTTP Contracts · AuthN/AuthZ, IDOR & Prompt Security · Databases, RLS & Migrations · Async Queues, Idempotency & Observability · Applied DSA & Chunking · Deterministic vs. LLM, Structured Outputs, Testing & Evals
2. **P2P AI Inference Engine (From Scratch)** (`16 decks` · 5 Phases + 4-Milestone RTX 5060 Roadmap)
   - Single-Node Execution (GQA, RoPE, Prefill vs. Decode, KV Cache, Quantization) · Hardware Hierarchy & Rust/Tokio · Pipeline vs. Tensor Parallelism & Scheduling · DHT/Gossip, NAT Traversal & Failover · Spot-Check Verification, Metering & Local Build Plan
3. **Prompt Engineering — Beginner to Advanced (2026 Edition)** (`25 decks` · 8 Modules + 3 Practice Projects)
   - How LLMs Read Prompts & Anatomy · Zero/Few-Shot, Role Framing & Iterative Debugging · CoT vs. Reasoning Models, Chaining & Uncertainty · System vs. User, Prefilling, Strict JSON & Multimodal · Context Engineering, Versioning & Prompt Caching · Tool Calling, Agentic Loops & Coding-Agent Steering · Golden Evals, Graders, Split Metrics & CI A/B Gates · Prompt Injection Defense, Cost Routing & Practice Projects

## Highlights
- **66 annotated inline SVG diagrams** + **7 custom editorial illustrations** (`assets/`) with full-screen zoom lightbox (`Space`)
- **Spec / Code contract slides** showing bad vs. safe prompts, APIs, SQL RLS, schemas, and binary headers
- **Interactive quick-check quizzes** with instant explanations inside every card
- **Built-in PDF Study Sheet Export** — instant downloadable `.pdf` (`js/pdf.js`) plus print-ready Visual PDF Sheets (embedding SVG diagrams & illustrations)
- **5 views:** `Feed`, `Explore` (live search + 3-col cover grid), `Flow` (vertical snap reader), `Library` (Syllabus Map, Saved, Mastered, Notes), and `Settings` (theme, topic personalization, JSON backup)
- **Zero-build static site** — deploys straight to Vercel from GitHub (`vercel.json` pre-configured)

## Deploy on Vercel
Import **`badguyOP/instastudy`** at [vercel.com/new](https://vercel.com/new):
- **Framework Preset:** `Other`
- **Build Command:** *(empty)*
- **Output Directory:** `.`
