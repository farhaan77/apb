# Phase 1 implementation plan and reference decisions

Reference review on 30 November 2026: `APB_Pickleball_PRD_v0.1.docx`, both identical copies of `APB_Interactive_Wireframes.html`, the original `apb-league` source, assets, brand components, hero video and static Render configuration. Source documents remain untouched outside this repository.

## Implementation order

1. Build a deterministic, branding-independent tournament engine with separate configuration, auction, group/fixture, court, scoring, standings and knockout modules. Add integrity and complete-lifecycle tests.
2. Add an APB organizer CMS at `/admin/`, referee portal at `/referee/` and public hub at `/tournament/`. Share one versioned browser-local store and reuse the existing wordmark, crests, fonts, palette and controls.
3. Connect every stage and add presentation shortcuts that use the same validated engine. Preserve the original homepage, video and interactions; add a small entry point into the functional demo.
4. Rehearse auction and direct-allocation flows through champion announcement, check reload persistence/reset and desktop/mobile behavior, then document results and stop Phase 1 feature development.

## Priority and assumptions

- The current Phase 1 brief narrows the PRD. Keep the existing Next/React/TypeScript static export and Render Static Site. Do not add NestJS, PostgreSQL, authentication, real payments, real-time remote bidding, service workers, durable offline queues, multi-device sync or SaaS infrastructure.
- CMS/referee/public views are demo interfaces, not security boundaries. Only fictional player data is stored. Shared state persists in this browser; different devices do not synchronize.
- Preserve APB as the public brand. The draft PRD's expanded property name is unapproved; no new official full form is introduced.
- Use the website's navy/lime identity rather than the wireframes' green visual theme. The wireframes control the workflow, not the branding.
- Operational sample: 8 franchises, 48 players, 6 places per team, 3 Men and 3 Women category places, 2 groups of 4, up to 4 courts, INR 400,000 sample purse, INR 10,000 base price and INR 5,000 increments. All figures are editable within this bounded format or identified as fixed demo rules.
- Follow five category games per team encounter: men's singles, women's singles, men's doubles, women's doubles and mixed doubles. Each is one rally-scored game to 11 (or the selected built-in 15-point profile), win by 2, no cap. All five are played; majority game wins decides the tie. Confirmed tie wins earn 3 standings points, losses 0. Rank by points, game differential, point differential, then stable demo seed order. The final tie-break is illustrative, not an approved APB qualification rule.
- Default sample has 44 allocated players so a presentation can finish the auction quickly. Distribute the four open places across four teams so bidding is useful, instead of leaving every open place in one team as the wireframe does. A full-auction reset starts with empty squads.
- Generate 12 unique group encounters with court/official/team conflict checks. Use all configured courts, improving on the wireframe's illustrative two-court sequential assignment. Seed A1–B2 and B1–A2; confirmed semifinal winners create the final automatically. Knockouts use the same scoring and result confirmation logic as group ties.
- Keep the original campaign homepage's illustrative 64-player/24-match figures and pre-season content intact. The clearly labelled functional tournament hub uses the PRD/wireframe operational 48-player/12-group-tie configuration.
- Confirmed results and locked rosters cannot be edited or silently regenerated. Production correction/reopening, fixture changes and unresolved-tie adjudication are deferred rather than simulated as secure capabilities.

## Explicit backlog

Manual court reassignment and match swapping; editable fixture schedules; advanced format builder; online real-time bidding; advanced referee PWA/offline synchronization; multi-device live synchronization; multi-sport/esports modules; multi-tenant architecture; platform super-admin; subscription/licensing; advanced analytics/broadcasting. PRD production requirements also remain deferred: real authentication/authorization, server-side transactions and audit integrity, real registration/consent/contacts, CSV import/export, operational corrections and overrides, production security/load/accessibility testing and event-ready infrastructure.
