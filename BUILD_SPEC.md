# Build specification — frontend MVP

## Architecture
Use the existing project's frontend stack if available; otherwise prefer simple HTML/CSS/JS or a small React frontend. Bundled assets and translations, no external runtime dependencies required for the critical demo. A single-page experience can use path or hash navigation. Public pages must be reachable before onboarding. No backend required.

## Routes / views
- / — destination and discoverable public craft cards
- /start — language and persona selection (language also always accessible)
- /explore — illustrative map and mission list
- /mission/:id — mission detail, learning action, demo check-in
- /passport — XP, collectibles, progress
- /crafts — craft/product showcase
- /finish — completion, share and reset

Use routable navigation or equivalent deep links; refresh/back behavior must preserve state. If host routing is limited, use hashes. Invalid mission IDs return a friendly not-found view and link to Explore.

## Shared data contract
Use stable IDs and a single localized content store. All labels, stories and validation feedback use EN/VI strings. Example schema:

```ts
type Locale = "en" | "vi";
type Style = "sightseer" | "hands_on";
type MissionId = "nets" | "mats" | "boats" | "palms";
type Localized = Record<Locale, string>;
type Mission = {
  id: MissionId;
  title: Localized;
  story: Localized;
  instructions: Record<Style, Localized>;
  safety: Localized;
  rewardName: Localized;
  xp: 100;
  mapPosition: { x: number; y: number }; // schematic, not GPS
  demo: true;
};
type Progress = {
  version: 1;
  locale: Locale;
  style: Style | null;
  completed: MissionId[];
};
```

- Validate persisted state from localStorage key "tra-nhieu-go:v1"; fall back to defaults if corrupted or storage unavailable.
- XP = 100 × unique, valid completed mission IDs. Collectibles derive from completed IDs. No independently mutable XP or inventory.
- Complete only after explicit demo check-in and learning confirmation. Repeating a mission does not add XP.
- Language or style switching must not clear progress. Reset requires confirmation and clears journey progress; keep language. Handle storage failures with functional in-memory fallback.
- No personal information or location history collected.
- Keep mission content, translation and design tokens in dedicated modules. Product catalogue may show woven fans and coasters, labeled examples, without unverified commercial details.

## Build quality
Responsive at 360px, 390px, tablet and desktop. No horizontal scroll. Header/nav and map list are keyboard accessible. Images have meaningful alternatives; map markers have accessible names. Use visible status text, not colour alone. Ensure all text is readable and manually review Vietnamese copy.

## Share and discovery
Include title/description and a public destination route. Share via native share where available; fallback to copying a meaningful itinerary and public URL when publicly deployed. If not deployed, copy text without claiming a working public link. Display success only after the action succeeds; handle cancellation gracefully.

## Explicit simulation boundary
The map is illustrative. QR and GPS verification are not integrated. Any demo check-in simulates arriving at a site. Artefacts are digital-only. No real artisan purchase, booking or tourist analytics. A production phase requires local consent, content verification, permissions and a maintenance plan.
