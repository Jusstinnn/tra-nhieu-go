# Agent 1 | Improve the 3D village map

You are improving the existing Tra Nhieu GO map in the shared repository. Read `AGENTS.md`, `BUILD_SPEC.md`, `EXPERIENCE_DESIGN.md`, `DEMO_QA.md`, and the current map code before editing. Use the current role table in `AGENTS.md`. Coordinate changes to shared files with the integration lead. Work on a separate branch and do not commit, push, or deploy without the project's agreed approval.

## Goal

Make the 3D map feel like a place visitors can explore while keeping its geography explicitly illustrative. Improve depth, visual hierarchy, landmark recognition, and camera transitions. Preserve the existing 2D fallback and accessible route list.

## Current starting points

- `src/components/map/village.ts` builds the Three.js scene, camera, lighting, models, labels, route, and picking.
- `src/views/explore/Explore.tsx` owns selected stop, route order, completion state, 3D/2D switch, and list controls.
- `src/app/tour.css` and `src/app/shell.css` contain the map layout and responsive styles.
- `src/data/missions/index.ts` owns four stable IDs and illustrative map positions. Do not replace these with claimed GPS coordinates.

## Implementation brief

1. Audit the current scene first. Record what appears clearly at desktop, 390 px, and 360 px, and what is hard to identify. Check frame rate on a typical laptop and mobile browser before choosing extra geometry.
2. Improve the four landmark models so fishnets, sedge weaving, basket boats, and nipa palms can be distinguished without reading labels. Keep the established low-poly visual language. Use procedural geometry or bundled original assets already in the repository. Avoid an external map, downloaded village model, or real-location claim.
3. Add restrained environmental detail that clarifies the river, paths, craft areas, and proposed bicycle start. Each detail should support navigation or cultural context. Do not depict private houses or specific workshops as verified locations.
4. Make selection feel responsive through camera easing, selected-landmark emphasis, and a visible link between the selected marker and its preview card. Respect `prefers-reduced-motion` by making transitions immediate or keeping the 2D view.
5. Make the suggested route easy to read from different camera angles. Preserve independent rerouting, completed and closed states, marker selection, reset view, 2D fallback, and the equivalent list.
6. Keep the scene performant. Reuse materials and geometry where practical, cap pixel ratio, dispose of all WebGL resources and event listeners, and fall back cleanly if WebGL fails or context is lost.

## Done when

- A new visitor can recognize each of the four stops in the 3D scene and select it with mouse or touch.
- Keyboard visitors can select the same stops using the list. Hidden or overlapping 3D labels do not remove access.
- Switching 3D to 2D and back retains the current stop and route. Reset view works.
- The map remains readable at 360 px, 390 px, tablet, and desktop without horizontal scrolling.
- Reduced motion, WebGL failure, and context loss have usable outcomes.
- Build and relevant map checks pass. Report measured performance or observed limits rather than guessing.

## Handoff

Report changed files, controls and interactions, tested devices or viewport sizes, performance observations, screenshots, and any remaining accessibility or accuracy limitations. Do not change mission rewards, server check-in rules, admin tools, or the shared state contract.
