# Demo script and acceptance checklist

## 2–3 minute demo script
1. Open the destination landing page as a tourist planning an excursion from Hoi An. Explain that the website is the digital marketing channel.
2. Switch EN to VI and back. Explain multilingual access.
3. Compare Sightseer and Hands-on Explorer; choose Hands-on Explorer. Explain these are based on reported visitor behaviours.
4. Open the schematic map and select the net-making mission. Read a short story and an appropriately bounded activity.
5. Press the clearly labeled simulated check-in and complete the learning step. See one collectible and 100 XP.
6. Open the passport. Refresh; verify progress remains.
7. Show woven products and the optional route to support artisans. Explain we promote existing skills rather than expecting artisans to operate the platform.
8. Share a destination/itinerary summary. If needed, explain this is a prototype: no live QR/GPS, booking, or verified impact. Finish with the vision of local livelihoods and heritage preservation.

## Acceptance tests
Mark each PASS / FAIL / NOT TESTED after testing, with evidence or reproduction steps for failures.
- Public landing screen works without selecting a persona.
- Locale switch updates all visible labels, instructions, navigation, reward text and error states.
- Both styles selectable, with meaningfully different mission instructions; switching retains progress.
- Interactive schematic map and equivalent list open correct mission; back navigation works.
- Check-in is visibly simulated; no requirement for camera, GPS or government API.
- First completion earns exactly 100 XP and one unique token; repeat earns no additional XP.
- All four missions can be completed; full passport shows four tokens and 400 XP.
- Progress survives refresh; corrupt storage and blocked storage do not crash app.
- Reset asks for confirmation, then clears only journey state; language stays.
- Invalid routes recover gracefully; no dead clickable controls or false success messages.
- Craft showcase has no fictitious verified businesses, prices, bookings or promises.
- Sharing works with supported browser action or honest text copy fallback; cancel/error handled.
- At 360/390px and desktop, no clipping, overlapping content or horizontal scroll.
- Keyboard reaches all critical actions; focus visible; status changes have accessible text.
- Reduced-motion preference respected; content usable without animation.
- Critical demo works offline after initial load or from a locally served build with network disabled.
- No personal information collected; no misleading tracking, working GPS or QR claims.
- Presentation screenshots match the actual prototype and distinguish research from hypothetical impact.

## Release rule
Block delivery for broken navigation, fabricated factual claims, missing language functionality, broken mission or persistence flows, or failure of the planned demo. Document remaining cosmetic issues honestly. Do not claim production readiness.

## Pilot questions for later
Where do visitors discover the village? Do visitors move from photography to participation? Does the experience create direct opportunities for artisans without adding burdens? Are residents comfortable with content and visitor volume? These are hypotheses, not demonstrated outcomes.
