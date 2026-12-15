# AGENTS.md | Tra Nhieu GO Shared Project Guardrails

Applies to all three team members and their Codex sessions, on separate devices.
Two people build **one integrated prototype**; one person creates the presentation.
This file is the shared project authority. Read it before planning or editing.

## 1. Start every session with the project context

- Read PROJECT_BRIEF.md, EXPERIENCE_DESIGN.md, BUILD_SPEC.md, DEMO_QA.md and CODEX_PROMPTS.md, when available.
- Use the current role table in section 7. The earlier team-of-three files are historical.
- Inspect the existing files before scaffolding, replacing or restructuring anything.
- Treat the shared build specification as the technical contract. If a required file is missing or instructions conflict, flag this and coordinate before making an incompatible change.
- Do not claim work has been merged, tested, deployed or approved unless verified.

## 2. Core objective and problem statement

Develop Tra Nhieu as a distinctive community-based tourism destination, attracting visitors from the Hoi An area without replicating Hoi An's identity.

Local artisans already possess valuable skills, but struggle to turn them into sustainable tourism opportunities because of language barriers, limited online visibility, limited access to tourism boards and promotional networks, and limited tourism development experience. Ageing artisans and craft succession concerns also threaten cultural continuity.

**The community has the skills. Our role is to help create the opportunities.**

Do not redefine the problem as lack of craftsmanship or assume all residents resist technology.

## 3. Agreed solution

Tra Nhieu GO is a multilingual, mobile-first cultural tourism website inspired by the location-based exploration mechanic of Pokémon GO, with completely original artwork, branding, rewards and content.

Provide one coherent experience:
- Public destination discovery before onboarding.
- English/Vietnamese language selection.
- Tourist persona selection.
- Interactive 3D village with independent rerouting, a 2D fallback and an accessible list.
- Persona-specific cultural missions.
- Server-verified daily check-ins, digital collectibles, XP and cultural passport.
- Local craft and product discovery.
- Completion and itinerary sharing.

Do not recreate Pokémon GO's proprietary interface, characters, artwork or branding.

## 4. Self-guided tour and tourist personas

Fieldwork identified two reported behaviours: taking photographs and trying a small part of a craft. The two playable roles are proposed design responses. No market segments were validated. Keep this distinction in the presentation.

Use these names and taglines in English and provide Vietnamese translations.

| Persona | Tagline | Focus |
| --- | --- | --- |
| The Sightseer | Discover and capture. | Photography, scenic locations and visual discovery |
| Craft Explorer | Learn and create. | Hands-on craftsmanship and learning from local artisans |

Provide two visually distinct illustrated cards with gameplay descriptions, clear selection states and a confirmation button. Allow switching and show the active persona in the passport. All four locations remain available to everyone.

Implement all eight mission variations in both languages. Adapt the activity and learning prompt to the selected persona.

| Location | Sightseer | Craft Explorer |
| --- | --- | --- |
| Fishnet making | Identify mesh openings | Trace a knot repair |
| Sedge weaving | Find a stripe | Follow fibre preparation and interlacing |
| Basket boats | Observe the round fishing boat | Follow weaving and rim construction |
| Nipa palm forest | Find habitat for young fish | Discover leaf uses |

Visitors must be able to follow the tour independently. Treat hands-on activities as proposals requiring artisan consent and supervision. Offer an independent observation or learning alternative at every stop. Ask permission before photographing people.

## 5. Community-first and cultural accuracy

- Artisans should not need to operate a new platform, manage accounts or use digital tools to receive visitors.
- Acknowledge existing government QR codes. Complement rather than replace them; do not imply an established integration or partnership.
- Respect consent, cultural authenticity, community capacity, private property and environmental limits.
- Never pressure people to photograph artisans or perform unsafe activities.
- Focus on fishnet making, sedge weaving, bamboo basket boats and nipa palm forests.
- Woven fans and coasters are observed product examples, not verified sale listings.
- Never fabricate quotes, names, prices, businesses, historical facts, partnerships, visitor counts, economic figures or outcomes. Validate uncertain transcript details locally.
- Distinguish observed/reported findings, inferred design opportunities, proposed features and measured outcomes.
- Use real field photos where appropriate and permitted; label illustrative imagery. Draft Vietnamese content requires local language review.

## 6. Technical scope and integration contract

Build a demo-ready MVP, not a production tourism platform.

- Use one shared repository, frontend application, design system and state store. Person 1 establishes the React + TypeScript + Vite scaffold (or coordinates an agreed existing stack).
- Follow BUILD_SPEC.md for routes, schema, translations and shared state.
- Stable mission IDs: nets, mats, boats, palms. Locale: en or vi. Shared type: `type Persona = "sightseer" | "craft_explorer"`. Coordinate this contract between Persons 1 and 2 before implementation.
- Store locale, persona and route preferences under tra-nhieu-go:v1. Migrate hands_on and craft_apprentice to craft_explorer. Keep old simulated stamps separate. Verified progress lives in PostgreSQL.
- XP = 100 times the count of unique completed missions; maximum 400 XP. Derive collectibles from completed IDs. Award once per location, even after switching personas or repeating a check-in.
- Completion requires activity confirmation, a correct answer and a valid daily code for the active station.
- Language/persona switching preserves progress; reset requires confirmation.
- Map geography is illustrative, not real navigation. Label the bicycle start, return point and keychain as proposals. Issue one 24-hour code after four distinct visits. Require atomic redemption by an authenticated coordinator.
- No live GPS, government QR integration, bookings, payments, mandatory accounts, tourist tracking or unapproved external integrations.
- Bundle critical assets; verified stamps require network access.
- Shared palette: forest #193E32, palm #819B71, gold #D8B878, clay #B96543, ivory #F5F0E5. Preserve accessible contrast.
- Prioritise responsive layouts, readable typography, accessible controls, keyboard navigation and reduced-motion support.

## 7. Team ownership (three separate devices)

| Person | Role | Ownership |
| --- | --- | --- |
| 1 | Platform and design | Shell, map, rerouting, state and backend, admin, displays, final QA and deployment |
| 2 | Gameplay and passport | Activities, learning visuals, scanner, passport, redemption and sharing |
| 3 | Presentation | Interview synthesis, presentation, evidence, actual screenshots, pitch and final slides/PDF |

### Cross-device coordination

- Persons 1 and 2 use a single shared Git repository and distinct feature branches, starting from the same agreed baseline. Person 1 leads integration.
- Person 1 shares the working scaffold and agreed interfaces before Person 2 integrates gameplay. Person 2 must not create an independent competing website or state store.
- Keep changes inside your assigned files. Announce shared interface, dependency or file ownership changes before making them.
- Commit changes clearly; share commit/branch details and handoff notes. Never overwrite another person's work or force-push shared history.
- If a common repository is not available, agree a source-code ZIP handoff and exact file ownership before parallel development. Do not assume Codex sessions can see one another's local files.
- Person 3 starts research and slide work immediately, then receives real screenshots and verified feature status from the integrated application.
- Use the same project name, terminology, problem statement, brand and mission names on all devices.

## 8. Presentation guardrails

Follow the seven FPT sections and the slide-role Markdown outline (suggested 15 slides). Use the fieldwork notes, transcripts and photos as primary evidence.

- Explain the community context, refined problem, interview findings, two visitor behaviours, solution, demo, expected impact, achievements, lessons and reflection.
- Do not represent a proposed demo as a working feature. Use actual screenshots after integration.
- Do not invent team names, contributions, testimonials, partnerships or measured impact.
- Present expected benefits as hypotheses and proposed pilot measures.
- Use minimal readable text, clear diagrams and relevant imagery.
- Deliver a polished PDF; retain the editable slide source when the presentation workflow supports it.
- Verify all slides visually, fix overlaps/clipping, and check the final file opens.

## 9. Definition of done

Before handing off, test the integrated website:
- Build succeeds and the documented start command works.
- Public discovery, language/persona selection, map/list, all four missions, passport and craft showcase are usable.
- Test both personas and all eight mission variations in English and Vietnamese. Verify that switching preserves XP and collectibles and that refresh restores the active persona.
- One completed mission awards 100 XP; repeating it adds nothing; all four award 400 XP.
- Refresh, invalid mission IDs, switching language/persona, reset and share fallback behave correctly.
- Mobile and desktop layouts remain readable and keyboard-accessible; primary flow does not rely on GPS or a camera.
- Clearly communicate known limitations and incomplete features.
- Provide actual verified mobile and desktop screenshots to the presentation lead. The presentation must match the final implementation and accurately label research limitations.

Final deliverables: **one demo-able website and one presentation (PDF)**. No additional reports or applications unless explicitly requested.

## 10. Decision discipline

Prioritise a polished, reliable core demonstration over scope creep. Make reversible implementation decisions within your assigned role; record any material deviations. Ask the team before changing the shared problem statement, architecture, data contract or agreed deliverables.

Never silently expand scope, remove required features, overwrite another teammate's work, or misrepresent the prototype as a validated real-world solution.
