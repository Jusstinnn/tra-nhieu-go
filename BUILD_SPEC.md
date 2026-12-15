# Integrated checkpoint build

The checkpoint addendum supersedes the original static tour. Use React, TypeScript, Vite, hash links, one ProgressProvider and the Vercel function in api/tour.js. See src/state/types.ts for the shared contract and src/data/missions/index.ts for eight bilingual activities. The answer indexes are checked in server/logic.js.

## Journey

The public landing page leads to /start and /explore. OrbitControls and a 2D schematic share the itinerary and active destination. The bicycle start is illustrative and earns no stamp. /mission/:id includes diagrams, supervision guidance, a knowledge check and a scanner with typed fallback. /passport and /finish derive collectibles and XP from the verified set. /crafts introduces local products.

## Persistence

The client stores preferences and legacy simulated stamps only. The API accepts same-origin JSON POST requests with X-Tour set to 1. HttpOnly cookies keep an anonymous journey for up to a year, coordinator authorization for eight hours and a renewable display scope for thirty days. Separate visitors may use the same daily code. Server time in Asia/Ho_Chi_Minh sets the day. PostgreSQL row locks serialize activity, scan, reset and redemption changes. A claimed reward record survives starting over. A fresh browser can begin another journey.

The coordinator manages availability, suggested order and paired translations at /admin. Each /display/:id device receives one private scope. Revoke and replace a scope if a link leaks. Never put active codes, admin keys, private interview records or unapproved photos in screenshots, the repository or presentation.

## Build quality
Responsive at 360px, 390px, tablet and desktop. No horizontal scroll. Header/nav and map list are keyboard accessible. Images have meaningful alternatives; map markers have accessible names. Use visible status text, not colour alone. Ensure all text is readable and manually review Vietnamese copy.

## Share and discovery
Include title/description and a public destination route. Share via native share where available; fallback to copying a meaningful itinerary and public URL when publicly deployed. If not deployed, copy text without claiming a working public link. Display success only after the action succeeds; handle cancellation gracefully.
