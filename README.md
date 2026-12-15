# Tra Nhieu GO

[Public tour](https://tra-nhieu-go.vercel.app/) | [Coordinator](https://tra-nhieu-go.vercel.app/#/admin)

Select English or Vietnamese and choose Sightseer or Craft Explorer. A visitor can read and follow all eight illustrated activities independently. Real check-ins require internet, the same browser and a current station code. One stamp per unique station gives up to 400 XP. The village map, bicycle and return locations are illustrative. The keychain remains a proposal. Local language and activity review is pending.

## Run locally

Use Node 24. Run npm ci, npm run build and node src/state/progress.test.mjs. For a separate loopback demo set TOUR_ADMIN_KEY to a random test value of at least 24 characters and TOUR_DEMO_DB to an absolute SQLite file path outside Git. Run node scripts/demo.mjs and open http://127.0.0.1:4187. This serves the built site with a labelled local test database. Vite alone runs only the frontend.

## Production

Deploy the project root to SIP Hobby through Vercel CLI. Vercel builds Vite and serves /api/tour with PostgreSQL. Required production environment variables are DATABASE_URL or POSTGRES_URL and a private high-entropy TOUR_ADMIN_KEY. Use the existing Neon integration. Keep all environment files local. Static dist uploads omit the backend.

## Set up a station

Sign in at /#/admin on a coordinator device. Select Pair display for a station and privately open the generated link in a separate station browser. Leave the display open and connected. Visitors can scan in the app, use a camera link in their tour browser or enter the code manually. The coordinator scans the visitor reward, verifies eligibility and confirms redemption once within 24 hours of the fourth check-in. Never share a live reward or pairing link publicly.

[Build specification](BUILD_SPEC.md) and [test procedures](DEMO_QA.md) describe the shared contracts and release checks.
