# Agent 3 | Add meaningful visitor interactions

You are improving engagement in the existing Tra Nhieu GO visitor flow. Read `AGENTS.md`, `EXPERIENCE_DESIGN.md`, `BUILD_SPEC.md`, and `DEMO_QA.md` first. Inspect the map, mission, passport, and state code before editing. Use the current role table in `AGENTS.md`. Coordinate shared-file changes with the integration lead and the other agents.

## Goal

Make exploration feel responsive and playful without turning cultural work into a points grind. Visitors should make small choices, receive immediate feedback, and see their journey change. Preserve the current four verified stamps and maximum 400 XP.

## Current starting points

- `src/views/explore/Explore.tsx` has map selection, route reordering, and stop previews.
- `src/views/mission/Mission.tsx` has activity acknowledgement, one question, server learning, and station verification.
- `src/components/learning/Steps.tsx` has static illustrations that can support on-screen observation.
- `src/views/passport/Passport.tsx` displays stamps and XP.
- `src/state/ProgressContext.tsx`, `src/state/api.ts`, and `server/logic.js` own progress and verified check-ins. Avoid a second score or completion store.

## Interaction candidates

Implement a small set that improves the actual visitor journey. Start with one map interaction and one mission interaction, then assess whether a third adds value.

1. **Map discovery:** selecting a landmark highlights it in the 3D or 2D map and opens a short preview with a clear action. Route changes should animate or update visibly and announce the new next stop in text.
2. **Observe and reveal:** let visitors tap or focus a meaningful part of an illustration to reveal a short cultural observation. Provide an equivalent labelled button or list so the interaction works without precise pointing.
3. **Persona-specific microactivity:** for Sightseer, identify a visible pattern or feature. For Craft Explorer, arrange or trace a simplified sequence on screen. Keep a non-drag alternative and avoid pretending that tapping a screen replaces supervised craft work.
4. **Progress feedback:** after a correct learning answer, show a brief, dismissible acknowledgement. After a verified code, show the existing stamp and 100 XP once. Make repeat visits clearly show already-earned status.

## Rules

- Do not add extra XP, streaks, timers, leaderboards, randomized prizes, or counterfeit physical rewards.
- Do not weaken the server rule requiring activity confirmation, correct answer, and a valid station code for a verified stamp.
- Do not collect personal data or location history.
- Use original bundled artwork. Keep all visible strings and feedback in English and Vietnamese.
- Provide keyboard operation, visible focus, readable status, and reduced-motion behavior.
- Keep interaction optional where accessibility or physical participation would otherwise become a barrier.
- Any additional persistent state needs an explicit reason and approval from the integration lead. Prefer transient UI state.

## Done when

- At least one map interaction and one mission interaction make a visible, understandable difference.
- A visitor can complete the on-screen activity using keyboard only.
- All eight persona and location combinations remain usable, including incorrect-answer retry.
- A verified mission still awards exactly one stamp and 100 XP. Repeat check-in awards nothing.
- The 2D fallback and route list still work at mobile and desktop widths.
- Build and relevant regression checks pass. Report what was tested on the live or local app.

## Handoff

Report changed files, a short before-and-after walkthrough, all new translation strings, accessibility checks, and any effect on the existing API. Do not commit, push, or deploy without the project's agreed approval.
