# Tra Nhieu GO — agent operating instructions

## Mission
Build a polished, mobile-first, demo-able tourism website for Tra Nhieu Village. The university submission needs a presentation and a prototype; this directory defines only the prototype. The concept draws on location-based exploration games (including Pokémon GO) but must use original branding, artwork, interface and collectibles.

## Read in order
1. [PROJECT_BRIEF.md](PROJECT_BRIEF.md) — why we are building this, evidence and scope.
2. [EXPERIENCE_DESIGN.md](EXPERIENCE_DESIGN.md) — visitor journey, visual direction and gameplay.
3. [BUILD_SPEC.md](BUILD_SPEC.md) — routes, data, state and behavior.
4. [CODEX_PROMPTS.md](CODEX_PROMPTS.md) and the three files in team-of-three/ — work division, dependencies and handoffs.
5. [DEMO_QA.md](DEMO_QA.md) — definition of done and live demo.

## Non-negotiable rules
- Digitise the tourist experience, not the artisan's livelihood. No resident app, obligation to scan codes, or complex merchant dashboard.
- Start with the two fieldwork-informed visitor types: Sightseer and Hands-on Explorer. Do not add unrelated classes merely to look like a game.
- Support two separate outcomes: pre-trip discovery/online visibility, and on-site cultural participation.
- Use government QR infrastructure only as a potential integration; its actual destination, languages and access permissions are unverified.
- Do not fabricate businesses, precise locations, artisan names, historical facts, prices, partnerships, metrics, quotes or bookings.
- Use clearly labeled examples and illustrative geography. Use authentic fieldwork photos only with appropriate permission, and never invent consent.
- English and Vietnamese must work end-to-end, including mission instructions and accessible controls. Vietnamese copy is draft pending local review.
- Keep a fully usable demo without network, GPS, camera, login, external APIs or backend. All simulated actions must be identified honestly.
- Respect private homes, artisan availability, resident consent, environmental limits and accessibility.
- Every clickable element must work or be clearly unavailable with an explanation.

## Execution
Inspect the existing project before changing it. Prefer an existing stack; for a blank project choose a lightweight frontend. Follow the ownership boundaries in CODEX_PROMPTS.md and team-of-three/. The lead owns integration and shared contracts. Agents must not overwrite each other's files or add dependencies without coordination. All changes must be verified by the QA checklist. Keep the deliverables lean: working prototype, these instruction files, and the presentation (handled separately).
