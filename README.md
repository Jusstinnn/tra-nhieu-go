# Tra Nhieu GO

Prompt 0 scaffold only. Views are placeholders, not the finished demo. Vietnamese text is draft. No GPS, QR, booking or real location data is supplied.

## Run

Install Node.js 20.19+ or 22.12+ (Node 24 recommended), then run npm ci, npm run dev, and open the URL Vite prints. Use npm run build and npm run preview to build and serve the production version. Hash URLs allow refresh on static hosts.

## Ownership and contracts

Branch from the same verified main commit. Coordinate changes to dependencies, routes and shared contracts with Person 3.

| Owner | Files |
| --- | --- |
| Person 1, Justin | src/views/landing/, src/views/start/, src/components/ui/, src/styles/tokens.css, src/content/landing/ |
| Person 2, Irfan | src/views/explore/, src/views/mission/, src/components/map/, src/data/missions/, src/content/missions/ |
| Person 3, Louis | src/app/, src/state/, src/views/passport/, src/views/crafts/, src/views/finish/, remaining translations and integration |

Routes are /, /start, /explore, /mission/:id, /passport, /crafts and /finish. Person 3 owns routing. Views use named exports as shown; Mission receives { id: MissionId }. Unknown routes and IDs link back to Explore.

Use useProgress() from src/state/ProgressContext for { progress, setLocale, setStyle, completeMission, resetJourney }. Types and the mission schema are in src/state/types.ts. Completion is idempotent; derive XP and rewards from unique completed IDs. Reset retains locale. The initial provider is in-memory only. Person 3 must implement validated tra-nhieu-go:v1 localStorage persistence and storage-failure fallback in Prompt 3. Confirm reset in the UI. Do not complete a mission without explicit simulated check-in and learning confirmation.

Translations are local EN/VI strings, organized by owner in src/content/ and src/app/translations.ts; mission records use Localized. Tokens are imported in src/main.tsx. Do not add external runtime services.

Read AGENTS.md, the specifications and your role file before starting Prompts 1 to 3. Full DEMO_QA.md acceptance is not yet applicable: missions, persistence, sharing and final accessibility and offline checks remain unfinished.
