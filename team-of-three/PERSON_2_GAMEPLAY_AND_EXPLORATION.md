> Historical scaffold instructions. Use [AGENTS.md](../AGENTS.md) for current responsibilities, the two playable personas and eight activities. The original workflow and two-style examples below are retained for reference only.

# Person 2 — Interactive map, cultural missions and gameplay
**Tra Nhieu GO | Prototype workstream 2 of 3**

## Your mission
Build the core interactive experience: a small original location-based cultural adventure that encourages tourists to explore Tra Nhieu, discover artisans and learn about traditions. Game mechanics should create reasons to engage in the real world, not competing with artisans or forcing all visitors to participate.

This is a university demo. Actual GPS or government QR integration is out of scope. The map is illustrative, routes are suggestions rather than navigation, and activities are proposals until local residents approve them.

## Read before starting
Use AGENTS.md, PROJECT_BRIEF.md, EXPERIENCE_DESIGN.md, BUILD_SPEC.md and DEMO_QA.md. Three-person division supersedes the old work allocation. Person 1 owns landing/onboarding/design tokens; Person 3 owns app shell, state, passport, directory and final integration. Use their shared contracts and the existing frontend stack.

## Deliverable A — Interactive village exploration (/explore)
- Create an original, polished schematic map depicting a river, greenery and four cultural/nature stops. Include a concise "Illustrative map · Demo" label.
- Use four stable selectable locations: nets, mats, boats and palms. Illustrative marker coordinates are percentages or normalized x/y, never presented as real GPS.
- Each marker includes an accessible name, distinguishable states (available/completed) and an equivalent list card. Selecting opens a brief preview with a clear View mission action.
- Show current persona, completed status and recommended activities adapted to that persona. Do not arbitrarily lock missions or hide them from the other persona.
- Include navigation back and onward to passport.
- Keep critical map assets bundled and support touch and keyboard. Zoom/pan optional only if usable and stable; no map dependency or external API required.

## Deliverable B — Four distinct cultural mission experiences (/mission/:id)
Use this initial content, with draft Vietnamese translation. No invented artisan names, claims of consent or exact places.
| ID | Sightseer mission | Hands-on mission | Reward |
|---|---|---|---|
| nets | Observe colourful fishing nets and learn their practical purpose | Learn/try a simple safe knot with permission | Net Pattern |
| mats | Identify a woven product or pattern | Try a small weaving step under supervision | Woven Fan |
| boats | Discover the bamboo structure and its significance | Observe a demonstration or try a safe prepared sample when invited | Basket Boat |
| palms | Learn about the forest's connection with aquatic habitats and livelihoods | Complete a simple observation/knowledge activity on an approved trail | Palm Leaf |

Each mission detail needs:
1. Mission title, image/illustration and concise cultural story.
2. Persona-specific challenge explained in plain language.
3. A meaningful learning interaction: short question, observation choice or confirmation based on the story. Avoid assessment that blocks people with disabilities; allow an alternative observation/learning option.
4. Consent or safety instruction. Photos of people require permission; do not encourage trespassing, touching machinery, entering water or disrupting work.
5. Explicit "Simulate check-in" button, with clear status, then complete-learning action. There is no live GPS, camera scan or connection to government QR codes in this demo.
6. Reward preview and successful completion feedback. Reward art should be original. Show 100 XP and the newly earned digital token only when the shared state confirms a first completion.
7. Links to next mission, map and passport.

## Deliverable C — Gamification behavior
- One mission = one collectible and 100 XP, once per unique mission.
- XP and progress derive from Person 3's state. Do not store separate XP, inventory, mission-complete flags or locale.
- Use shared completeMission(id) callback after explicit simulation + learning completion. It should be idempotent. Revisit shows a completed state and does not promise additional points.
- Sightseer and Hands-on are legitimate parallel ways to experience the same craft. Switching must not remove completed missions.
- Add a lightweight reward animation with reduced-motion support; avoid copying commercial game effects, reward gambling, rankings or timers.
- Include safe error/invalid-id view, returning to Explore.
- Support accessibility: focus after modal/reward, readable contrast, status text not only color, meaningful visuals, keyboard controls.

## Deliverable D — Content contract
Coordinate the single mission dataset with Person 3 (Person 2 owns mission-specific content). Use fields:
id: 'nets' | 'mats' | 'boats' | 'palms'
title, story, safety, rewardName: {en,vi}
instructions: {sightseer:{en,vi},hands_on:{en,vi}}
xp: 100
mapPosition: {x,y} (schematic)
demo: true
Learning prompt/options may be added by mutual agreement. Include translations for every state, action and feedback. Build in local strings, no runtime translation service. Avoid unverified historical or ecological details; use reported fieldwork with appropriate framing.

## Interface agreement
- Shared routes: /, /start, /explore, /mission/:id, /passport, /crafts, /finish; hash navigation acceptable.
- Locale = 'en' | 'vi'; Style = 'sightseer' | 'hands_on'. IDs above never translated.
- Person 3 exposes state {version:1,locale,style,completed:MissionId[]} with setters and completeMission; Person 3 derives XP and persistence.
- Person 1 supplies typography, spacing, buttons and color tokens. Use shared chrome instead of rebuilding navigation.
- Own e.g. views/explore, views/mission, components/map, data/missions. Agree actual paths before building; avoid edits to other owners' modules.

## Acceptance checklist
[ ] Map and list open all four correct mission details.
[ ] Both personas see meaningfully different activity instructions.
[ ] EN/VI all map, mission and feedback strings.
[ ] Every mission has a learning action + explicit simulated check-in.
[ ] Each mission completion triggers shared progress once; repeat cannot award twice.
[ ] Completed markers and status update immediately from shared state.
[ ] Map is usable without GPS, camera, internet or external maps.
[ ] No misleading real location, QR or booking claims.
[ ] Keyboard/mobile/reduced-motion checks complete.

## Handoff to team
Commit your assigned features. Report dataset/module paths, check-in/completion flow, any props/callbacks, translation keys and tested behaviors. Provide a map and net-making mission suitable for the live demo. Tell Person 3 any edge cases before integration.
