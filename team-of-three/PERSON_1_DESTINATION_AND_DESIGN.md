> Historical scaffold instructions. Use [AGENTS.md](../AGENTS.md) for current responsibilities, the two playable personas and eight activities. The original workflow and two-style examples below are retained for reference only.

# Person 1 — Destination marketing, UI identity and onboarding
**Tra Nhieu GO | Prototype workstream 1 of 3**

## Your mission
Build the public-facing portion of a premium, mobile-first cultural tourism website that makes Tra Nhieu discoverable and desirable before tourists arrive. Establish a consistent visual system and an easy entry into the game. You own the destination story and first impression.

This is a university prototype, not a live tourism service. The project draws inspiration from location-based games such as Pokémon GO, but the interface, map, artwork, names and collectibles must be original. The community already has government QR codes and skilled artisans. The problems are limited tourism promotion, language barriers, access to markets, differing visitor engagement and possible technology adoption barriers. The audience is tourists; artisans do not need to operate the website.

## Read before starting
Use the shared AGENTS.md, PROJECT_BRIEF.md, EXPERIENCE_DESIGN.md, BUILD_SPEC.md and DEMO_QA.md. The three-person division supersedes the older five-agent task assignments. Follow the working repository's existing stack and file conventions. Person 3 is integration lead. Do not build a separate application.

## Deliverable A — Public destination landing page (/)
- Create an immersive hero with an authentic, cleared field photo or clearly illustrative imagery. Introduce Tra Nhieu in one short, meaningful sentence.
- Frame the village as an attractive cultural excursion from the Hoi An area, with its own identity. Do not promise popularity or claim tourism growth.
- Explain the three identifiable crafts: fishing net making, sedge weaving and basket boat making; introduce the nipa palm forest as a nature experience.
- Use genuine user-supplied images when appropriate; do not imply stock images document actual households.
- Clear calls to action: "Choose your journey" and "Discover the crafts".
- Show why the village is worth discovering before asking users to play. Show concise potential experiences and local community value.
- Include sensible title, description, page hierarchy and share preview metadata where hosting supports it. No invented reviews, opening hours, distances, business names, booking claims or partnerships.
- Make content reachable without login or game onboarding.

## Deliverable B — Persona selection (/start)
The two fieldwork-informed behaviour types must be equal choices, not a personality assessment:
1. Sightseer: photography, scenic discoveries, brief cultural stories.
2. Hands-on Explorer: optional short craft activities, learning and artisan interaction.
- Explain what changes after selection: recommended activity text and route emphasis; not access to places.
- Provide original persona artwork or simple visual tiles; no Pokémon artwork.
- On selection call the shared setStyle handler and navigate to Explore.
- Allow users to change style later without losing progress (Person 3 owns persistence).
- Include accessible EN/VI selector on entrance and ensure it remains usable through shared chrome.

## Deliverable C — Visual identity and component design
- Brand: Tra Nhieu GO; Discover. Collect. Connect. Working palette forest #193E32, palm #819B71, woven gold #D8B878, clay #B96543, ivory #F5F0E5; adapt contrast if needed.
- Use travel editorial photography and original adventure elements. The UI should feel culturally grounded, not a reskin of a commercial game.
- Define shared CSS variables: palette, spacing, font scale, corners, focus, shadows and motion. Export reusable buttons, cards, chips, headings and language selector styles.
- Mobile-first at 360/390 px; design desktop layouts without excessive empty space. Ensure tap areas, focus indicators, text contrast, alternate image descriptions, reduced motion and no decorative filler.
- Own design tokens and common presentational components; Person 3 owns layout shell/navigation behavior. Coordinate before altering shared files.

## Deliverable D — Destination content and localization
- Write short EN/VI landing and onboarding copy; provide a common label glossary for Person 2 and 3.
- Work from supplied fieldwork; uncertainties must remain labeled. Do not present the complete seven-craft list or unverified historical accounts as facts.
- Centralize translations consistently with the shared content contract. Person 2 authors mission strings, Person 3 authors passport/directory/shell strings. Vietnamese requires native speaker review before public launch.
- Do not add external assets that the critical demo depends on loading live.

## Interface agreement
- Shared routes: /, /start, /explore, /mission/:id, /passport, /crafts, /finish (hash router is acceptable).
- Locale = 'en' | 'vi'; Style = 'sightseer' | 'hands_on'. Stable mission IDs: nets, mats, boats, palms.
- Person 3 provides state and navigation. Use one shared state; never create another localStorage store or XP counter.
- Use common tokens and strings. Person 2 owns Explore and Mission; Person 3 owns Passport, Crafts, Finish, app shell and integration.
- Agree actual file paths and component props at kickoff, e.g. views/landing, views/start, styles/tokens and components/ui. Exact names can differ by stack.

## Acceptance checklist
[ ] Public landing works before selecting a profile and explains value to tourists and artisans.
[ ] Both personas selectable; styles are meaningfully distinguished.
[ ] EN/VI complete for all screens owned, no untranslated controls.
[ ] Navigation routes reach their intended destinations without broken controls.
[ ] Verified 360/390 px/mobile and desktop layout, keyboard navigation and focus.
[ ] Hero/assets are available for offline demo and permissions/illustrations correctly identified.
[ ] Shared design tokens documented in code; Person 2 and 3 can reuse them.

## Handoff to team
Commit only your assigned files. Report implemented screens, file paths, localization keys, visual tokens, dependencies, tested widths and unresolved issues. Supply a clean destination/selection view for presentation screenshots after integration. Do not claim untested features work.
