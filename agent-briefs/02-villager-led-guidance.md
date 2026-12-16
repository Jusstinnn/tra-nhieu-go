# Agent 2 | Make cultural guidance resident-led

You are revising the learning section of Tra Nhieu GO. Read `AGENTS.md`, `PROJECT_BRIEF.md`, `BUILD_SPEC.md`, the fieldwork presentation and any available transcripts before editing. Use the current role table in `AGENTS.md`. Coordinate mission and content changes with the gameplay owner.

## Goal

The current `Look closely` section presents three illustrated production steps for each stop. The intended experience puts guidance from village people at the centre. Restructure this section so visitors encounter the resident perspective first, then use diagrams and on-screen tasks to explore what they learned. Do not write invented dialogue or present team-written text as a resident's statement.

## Current starting points

- `src/views/mission/Mission.tsx` renders the heading, diagrams, context, safety note, activity, quiz, and check-in.
- `src/components/learning/Steps.tsx` renders the three static diagrams.
- `src/data/missions/index.ts` contains bilingual stories, context, steps, challenges, and safety text.
- `src/state/types.ts` defines the shared mission contract. Coordinate any schema change before making it.

## Evidence and permission boundary

Use existing fieldwork as research. Approved resident recordings, transcripts, quotations, names, and publication consent have **not** been supplied for this task. Leave media and quotation slots pending. Do not publish an interview excerpt, voice clone, identifiable portrait, or attribution until the team confirms the exact source, translation, and usage permission. Existing summarized findings may appear as plainly labelled research summaries where the source supports them.

## Implementation brief

1. Replace the step-first hierarchy with a clear resident-led content area. Until approved media exists, use a labelled placeholder such as `Village voices coming after local review` rather than a fake quote or play control. The placeholder must not block the activity.
2. Place any supported fieldwork summary near the pending media area. Keep observation, reported information, interpretation, and proposed visitor activity distinct.
3. Move production diagrams into a secondary expandable `Explore the craft` or equivalent section. Preserve the useful diagrams and their accessible text. The diagrams should help visitors understand a resident's explanation rather than claim to be the resident's instructions.
4. Keep activity, safety, permission phrases, knowledge check, station code, and reward flow intact. Physical participation must remain optional and conditional on invitation and supervision.
5. Provide an on-screen learning route for every stop and both personas. Include English and Vietnamese interface copy. Mark Vietnamese draft text for local review in the handoff.
6. Design a small, explicit content slot for future approved media. Specify the needed transcript, translation, caption, credit, consent record, and fallback text. Do not add a media dependency that makes the page unusable offline.

## Done when

- Each mission visibly leads with the resident perspective or an honest pending state.
- No invented resident quotation, name, voice, photo consent, or unverified fact appears.
- The current eight persona-specific activities still work in both languages.
- The page remains usable with no media, no camera permission, and keyboard-only navigation.
- Existing knowledge-check and verified check-in rules remain unchanged.
- Build and relevant mission checks pass.

## Handoff

Report which fieldwork source supports each published summary, which media slots are still pending, what consent is needed, changed files, and tested mission and language combinations. Do not change the server answer indexes or shared data fields without coordinating with the integration lead.
