# APB Phase 1 — presentation and implementation

Implemented 30 November 2026 in the original `apb-league` project. This is a connected, fictional tournament demonstration using the existing static Next.js/Render architecture. Phase 1 ends here for client review; detailed production modules require a later approved phase.

## Open the three portals

| Portal | Route | Purpose |
| --- | --- | --- |
| Organizer | `/admin/` | Settings, players, franchises, physical auction, draw, courts, fixtures, standings and qualification |
| Referee | `/referee/` | Court assignments, point scoring, undo, game review and final-result confirmation |
| Public | `/tournament/` | Overview, squads, auction ledger, fixtures, scores, tables, brackets and champion |
| Original homepage | `/` | Preserved campaign page and looping hero video; a small gateway links the new portals |

Open portals on the same browser profile and origin. Local storage shares the event between those pages and sends updates to other open tabs. Different browsers, private windows, origins and devices have separate events. Concurrent edits use the last saved browser snapshot; this is not a multi-user system.

## A quick presentation

1. Open the organizer dashboard. “Reset demo” restores 48 fictional players, 44 preloaded allocations and four available Women category players. “Start full auction” instead opens all 48 players and empties the squads. Both require confirmation and replace local progress.
2. In Tournament settings, save the name, venue, IST start time, courts, encounter duration, win points, sample purse and allocation mode. The initial settings must be saved to activate allocation.
3. In Players, register a fictional sample or search the existing pool. This can add reserve players beyond the 48 roster places. In Teams, edit franchise names and representing companies before roster lock.
4. In Auction, choose an eligible franchise and record a sample bid. The roster does **not** change yet. “Confirm sale” allocates that player and deducts the sample price. Higher bids must meet the increment and reserve enough purse for remaining places. Unsold, skip and re-offer controls demonstrate physical auction operations.
5. To move quickly, use “Fill remaining squads.” This presentation shortcut fills category vacancies using sample base prices, clears a pending bid and may re-offer unsold/skipped players. Then “Close auction & lock rosters” validates eight squads of six, with three Men and three Women on each team. It locks settings, registration and franchise details.
6. In Groups, edit and **save** the group selections. Balance groups if needed, then lock two groups of four. A draw with any other distribution is rejected.
7. In Fixtures, generate the 12 group encounters. Courts and referees are assigned automatically; Courts shows the resulting schedule. The schedule is locked rather than silently regenerated.
8. Open a fixture’s “Open scorer” link. The referee can switch the demo court and assigned encounter. Start a match, tap a large team button to add a rally point, and undo the last unconfirmed point. Confirm a completed category game before moving to the next.
9. “Fill remaining games” is a clearly labelled simulated-play shortcut. It completes unconfirmed games but leaves the encounter **awaiting result confirmation**. Review the five scores, then confirm the final result. Only this full confirmation updates standings and knockout progression. Confirmed games/results cannot be changed in this phase.
10. In Live scoring, “Simulate remaining group results” completes and confirms all unfinished group encounters for presentation. Alternatively score each manually. Standings display played, won, lost, game difference, rally-point difference and points.
11. In Knockout brackets, generate semifinals once all 12 group encounters are confirmed: A1–B2 and B1–A2. Use each semifinal’s scorer link and the same scoring/review process. Confirming both semifinals automatically schedules the grand final.
12. Score and confirm the grand final. Public Results announces the champion, final score and confirmed match history. Reload to demonstrate persistence. Reset from the organizer dashboard for the next presentation.

For a non-auction presentation, choose **Direct allocation** in settings. Allocate an available player to an eligible team or fill the squads automatically. Prices become zero, bids are disabled, and the same roster/category rules apply.

## Bounded demo rules

- Eight franchises, six roster places each, two playing categories with three places each, two groups, one to four courts. Extra registered players can remain unallocated reserves.
- Each team encounter contains five category games: Men’s singles, Women’s singles, Men’s doubles, Women’s doubles and Mixed doubles. All five are played; majority game wins determines the encounter winner.
- The built-in rally profiles are first to 11 or 15, win by two, with no cap. Default standings award three points for an encounter win and zero for a loss.
- Ranking: standings points, game difference, rally-point difference, then stable sample seed order. This last step is an explicit demo assumption, **not an approved APB qualification regulation**. There is no head-to-head or adjudication interface in this phase.
- Court assignment reserves a full encounter slot and avoids overlapping courts, teams and assigned officials. Since rosters are unique and locked, scheduling team overlap also prevents player overlap. Officials are illustrative identities, one per court.
- Scoring is rally scoring; service order, server rotation, side switching, penalties and player lineup editing are not modelled. The referee displays a deterministic sample lineup from each locked squad.
- All displayed event and fixture times use India Standard Time. The viewer’s device timezone does not change the schedule.
- The original campaign’s illustrative 64-player/24-match copy remains intact. Operational screens explicitly use this Phase 1 48-place/12-group-encounter format.

## Architecture

`src/lib/tournament/` is independent of APB branding and UI:

| Module | Responsibility |
| --- | --- |
| `types.ts` | Domain data and read helpers |
| `configuration.ts` | Bounded format validation and roster integrity |
| `auction.ts` | Bids, purse reserve, quotas, sales and direct allocation |
| `fixtures.ts` | Group lock, circle-method round robin and fixture creation |
| `courts.ts` | Deterministic court/official allocation and conflict detection |
| `scoring.ts` | Start, rally points, undo, game and encounter confirmation |
| `standings.ts` | Confirmed group results and deterministic rankings |
| `progression.ts` | Semifinal qualification, automatic final and champion |
| `engine.ts` | Immutable, validated transitions with idempotent result confirmation |
| `persistence.ts` | Versioned snapshot validation and corrupt-save fallback |
| `store.ts` | React external store, browser persistence and same-origin tab updates |

Branding and fictional seeds are in `src/data/demo-event.ts`; presentation is in `src/components/platform/`. Shared tokens, wordmark and franchise crests come from the existing site. `platform.css` scopes styles to the new surfaces. No new package dependencies were added.

State is saved under `apb-phase1-demo:v1`. Invalid/unreadable snapshots restore starter data with a visible message. When storage cannot be written, the active page continues in memory and explicitly warns that progress can be lost on reload/navigation. Reset affects only this demo’s storage key; it does not clear unrelated site data. No personal contact fields, registration API, real money, authentication or backend are present. Browser-local “locks” and activity entries illustrate workflow and are not security or audit boundaries.

## Verification

- `npm run test:tournament`: 10 independent domain tests covering bids/reserve, quotas, duplicate sales, direct allocation, group validation, unique pairs, all four court-count options, win-by-two/undo, confirmed-only tables, idempotency, qualification, automatic final, champion and invalid-save handling.
- `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check`: static code, complete export and existing homepage checks.
- `node scripts/qa-tournament.mjs` against the production preview: 14 browser workflow checks, including the complete lifecycle, registration/team edit, result confirmation, same-browser tab updates, reload, reset, direct allocation and malformed/unavailable storage. 36 route layouts across 1920, 1440, 1280, 768, 390 and 320 CSS pixels showed no page overflow. 11 axe WCAG-tagged scans found no automated violations in the tested operational views. Reset Cancel/Escape/focus return and validation-error focus were exercised.
- `node scripts/check-hero-video.mjs`: existing homepage hero regression, autoplay, loop, pause, keyboard, reduced-motion/Data Saver behavior, error/no-JavaScript fallback and byte-range delivery across the same six widths.
- Visual review used desktop organizer and mobile referee/public screenshots. Reproducible browser artifacts are written outside the repository in `../artifacts/phase-one/`; they are not deployed.

These checks are desktop Chrome automation with responsive viewport sizes. They do not establish physical iOS/Android behavior, full screen-reader conformance, production accessibility certification, field Core Web Vitals or operational load/security readiness. No production live URL verification is implied by local tests.

## Deferred development

Manual court reassignment and match swapping; editable schedules; advanced format builder; online real-time bidding; advanced referee PWA/offline synchronization; multi-device live synchronization; multi-sport/esports; multi-tenancy; platform super-admin; subscription/licensing; advanced analytics/broadcasting.

Production work also needs authenticated roles, authoritative server storage and transactions, real registration/consent/contact handling, agreed regulations and tie adjudication, result correction/auditing, operational overrides, import/export, monitoring and event-ready security, accessibility, browser and load testing. The current demo deliberately does not claim those capabilities. Reference conflicts and scope decisions are in `PHASE-1-PLAN.md`.
