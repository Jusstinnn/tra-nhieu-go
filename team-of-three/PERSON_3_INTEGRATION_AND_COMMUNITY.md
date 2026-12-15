> Historical scaffold instructions. Use [AGENTS.md](../AGENTS.md) for current responsibilities, the two playable personas and eight activities. The original workflow and two-style examples below are retained for reference only.

# Person 3 — Integration lead, passport, community showcase and QA
**Tra Nhieu GO | Prototype workstream 3 of 3**

## Your mission
Deliver a cohesive, reliable demo, connect game engagement to community opportunity, and make all three workstreams function as one site. Own shared state and navigation, digital passport, artisan/product showcase, sharing, final build and quality assurance. No production backend, accounts, payments, real bookings or resident dashboard.

## Read before starting
Use AGENTS.md, PROJECT_BRIEF.md, EXPERIENCE_DESIGN.md, BUILD_SPEC.md and DEMO_QA.md. This three-person division replaces old agent allocation. Person 1 owns public landing, personas and shared styling; Person 2 owns interactive map, mission pages and mission content. Make ownership explicit before anyone edits.

## Deliverable A — Kickoff and shared scaffold
- Inspect repository. Use its existing frontend stack; if blank, select lightweight HTML/CSS/JS or React, with only essential dependencies. Agree locally runnable build/dev instructions.
- Freeze route names, state contract, design token imports, localized content convention, file ownership and shared props. Send the contract to both teammates immediately. Build a minimal shell/stubs to let them work in parallel.
- Public / landing and /crafts must work before onboarding. Routes: /, /start, /explore, /mission/:id, /passport, /crafts, /finish (hash URLs acceptable). Include friendly invalid route recovery.
- Provide responsive navigation with Explore, Passport and Crafts, global language selector, style switching and accessible status.
- Do not replace Person 1's design system, or edit their/Person 2's owned files without communicating.

## Deliverable B — Single state and persistence
Use one shared source of truth:
```ts
type Locale = 'en' | 'vi';
type Style = 'sightseer' | 'hands_on';
type MissionId = 'nets' | 'mats' | 'boats' | 'palms';
type Progress = {version:1; locale:Locale; style:Style|null; completed:MissionId[]};
```
Provide equivalent APIs setLocale(locale), setStyle(style), completeMission(id), resetJourney(). Keep translated labels separate from stable IDs.
- Persist to localStorage 'tra-nhieu-go:v1'. Validate version, locale/style and valid unique mission IDs; sanitize corrupt/unknown data or use defaults.
- Storage access failures use functional in-memory fallback.
- CompleteMission is idempotent; reject invalid mission IDs. XP derives from unique valid completions × 100; tokens derive from same IDs. No independently mutable XP or inventory.
- Preserve progress through refresh, locale/style switches and navigation. Confirm reset; clear mission/style progress while retaining language. Inform users of simulated status; no identity/location/analytics data.

## Deliverable C — Digital cultural passport (/passport)
- Show selected visitor type, completed count (out of four), XP and four original collectible slots; completed cards reveal name, cultural story, art and related mission.
- Locked items are clearly labeled and offer a direct next-mission route. Do not imply real merchandise/redemption.
- Show updated XP and achievements immediately on return from a mission. Full progress = 4 unique collectibles, 400 XP.
- Link to Explore, Crafts and Finish. Provide empty, partial and complete states, including accessibility and language.

## Deliverable D — Artisan and product showcase (/crafts)
- Public, discoverable craft content for fishing nets, sedge weaving and basket boats; link to relevant missions.
- Feature the fieldwork-observed woven fan and coasters as illustrative possible souvenirs; use user-owned field photography with permission or explicitly label generic images. Other products are optional and must be clearly illustrative.
- Explain potential ways to support artisans: paid craft participation or direct purchase where available and consented. No invented shop names, exact addresses, prices, stock, fake contacts or reservation/payment flow.
- Translate craft/product descriptions EN/VI and retain original terms where helpful.
- Make this screen prove the economic value of the project: expand market visibility while keeping artisans' workload and technology burden low. A future consenting coordinator could maintain content, but no admin dashboard is needed.

## Deliverable E — Completion and sharing (/finish)
- Present journey summary and earned cultural souvenirs. If incomplete, accurately show current progress rather than claiming completion.
- Share a plain-language destination or itinerary summary through native share where supported; fallback to copying usable text. Include a public link only if genuinely deployed. Handle cancellation and failed clipboard actions without false success.
- Offer explicit reset demo action with confirmation and a return-to-landing route. No live marketing, real bookings, points redemption or claimed measurable tourism impact.

## Deliverable F — Integration and final QA
- Merge teammates' independently owned sections using agreed contracts; fix cross-view navigation and translation gaps.
- Run prototype end-to-end in EN and VI with both personas. At 360/390 px, tablet and desktop, verify visual hierarchy, readable labels, no layout clipping or horizontal overflow; inspect screenshots.
- Keyboard navigation, accessible names and focus, reduced motion, error states and consent/privacy text.
- Test duplicate check-in, all four missions (400 XP), switching style/language, refresh, invalid routes, corrupt/blocked storage, reset and sharing.
- Test offline critical flow using a local or previously loaded build; no external camera/GPS/QR dependency. If static hosting needs hash routing, account for refresh/deep links.
- Build/serve exact final version and verify it opens. Follow the shared DEMO_QA.md; report PASS / FAIL / NOT TESTED with evidence; fix blockers or disclose them. Capture real final screenshots for slide team only after verifying the build.

## 3-minute demonstration
1. Person 1 opens destination landing and explains online visibility; switch language and show two visitor styles.
2. Person 2 selects Hands-on, opens map and net mission; demonstrates explicit simulated check-in and cultural discovery.
3. You open passport and show 100 XP + token, refresh to show persistence, then show crafts/products and share itinerary. Explain digital tools reduce marketing burden for artisans. Distinguish prototype from real QR/GPS or business integration.

## Acceptance checklist
[ ] Shared shell and routes function and labels are localized.
[ ] Exactly one persistence store and one mission dataset; duplicate completions prevented.
[ ] Passport and rewards update automatically; all four yield 400 XP.
[ ] Public craft directory is accurate, respectful and avoids fake commerce.
[ ] Sharing and reset work or show honest fallback.
[ ] All key flows checked for mobile, desktop, keyboard and poor/no internet.
[ ] Final demo tested and remaining limitations disclosed.
[ ] Actual prototype source is coherent and can be run using concise setup instructions.

## Team schedule
Phase 1: Short joint kickoff; freeze scope, state, route and token contracts. Scaffold immediately.
Phase 2: All three work concurrently in exclusive areas; use stub routes/data while waiting. Ask each other before changing contracts.
Phase 3: Merge and integrate; cross-review each path. Person 1 verifies visual harmony, Person 2 verifies game flows, you verify complete state and sharing.
Phase 4: Fix blockers, rehearse demo and capture screenshots. No new features after scope freeze unless needed for functionality.

## Handoff
Deliver final prototype, exact run/deployment instructions, concise QA results and demo-ready screenshots. Record known limitations in the project README. This is a functional prototype, not a production tourism service. Never claim measured economic outcomes or government partnership.
