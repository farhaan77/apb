# APB — Where Design Meets the Game

A complete, responsive homepage prototype for APB, the interior industry's pickleball league by iignite. No official expansion of APB is invented. All franchises, players, companies, sponsors, results, venues and tournament figures are demonstration content.

## Run locally

Requires Node.js 22.13+ (Node.js 24 recommended).

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:3000. For the portable production version:

```powershell
npm.cmd run build
npm.cmd start
```

Stop the development server before starting the production preview on the same port. `npm start` serves `out/` using the included small static server. Deploy `out/` to any static hosting provider. The Sites manifest is `.openai/hosting.json`; preserve its existing project identity.

## Checks

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run check
```

`check` verifies countdown edge cases, enquiry validation, exported local assets, section targets, unique IDs, responsive image variants, social imagery and important metadata. It is a source/export check, not a browser or screen-reader audit.

**Verification performed:** production build, ESLint, TypeScript, countdown and validation checks, export integrity checks, and targeted Chrome hero-video checks at six screen sizes. The hero checks cover autoplay, looping, pause/play, reduced motion, fallback behavior, byte-range delivery, page overflow and automated accessibility within the hero.

**Verification limit:** the video update was tested in desktop Chrome at responsive widths; it does not constitute a full-site interaction audit, screen-reader test, physical mobile-device test or WCAG certification. No new Lighthouse or field Core Web Vitals measurements are claimed. Detailed hero results and asset preparation are in [HERO-VIDEO.md](docs/HERO-VIDEO.md).

## Architecture

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, native CSS and Lucide.
- `src/app/page.tsx` composes the homepage in the required 15-section order.
- `src/components/sections.tsx` supplies static server-rendered editorial sections.
- `header`, `match-ticker`, `countdown`, `fixtures`, `modal`, and `hero-video` are bounded client components for interactions.
- Native `<dialog>.showModal()` supplies focus containment, background inertness, Escape dismissal and focus return. Visible close buttons work across supported browsers.
- Fixture tabs use ARIA tab semantics with Left/Right/Home/End keyboard navigation.
- `src/lib/countdown.ts` and `src/lib/enquiry.ts` hold independently checkable logic.
- `src/styles/tokens.css` centralizes the APB palette, spacing and surface tokens.
- `src/data/` holds tournament configuration, teams, fixtures, standings, players, news/videos, sponsors and navigation separately for future CMS integration.
- Local WOFF2 fonts use `next/font/local`; licenses are in `public/fonts/`.

## Content and asset replacement

1. Replace temporary team data in `src/data/teams.ts`. Crests are vector components in `src/components/brand.tsx`; replace them with approved assets without altering the data contracts.
2. Replace the six source images in `public/images/`, preserving the filenames or updating the matching data records. See [asset provenance and generation prompts](docs/ASSETS.md).
3. `npm run build` creates the social preview and three responsive WebP sizes using Sharp. `next/image` uses a custom static loader so image optimization works without a Next.js image server. Source PNGs are never used as the image URL by that loader.
4. Update `src/data/tournament.ts` with the confirmed opening date, venue and figures. The demonstration countdown uses `2027-02-06T09:00:00+05:30` (03:30 UTC). Display times use `Asia/Kolkata` explicitly and never depend on the viewer's timezone.
5. Replace fixtures/results and standings together after integrating a real match data source. Current standings are a fictional pre-season snapshot; selected result cards are illustrative rather than a complete match history.
6. Replace news and media previews with approved editorial content. The video modal deliberately contains a clearly labelled placeholder; it does not play unrelated footage.
7. Replace fictional sponsor marks only after sponsorship agreements are confirmed. Replace reserved contact addresses and social preview modals with verified destinations.
8. Set the real domain in `src/app/layout.tsx`, add the production canonical URL, and review Open Graph metadata. Remove `robots: noindex`, `public/robots.txt` disallow rules, and the static server's `X-Robots-Tag` only after official content is approved. No fictional sports event structured data is emitted.

## Hero video

The original homepage now uses an 18-second, 1.88 MB silent MP4 loop behind the existing hero text, with a navy overlay and pause/play control. The full uploaded source is not in this repository or the Render build. The original image remains the loading, reduced-motion, Data Saver and error fallback. See [video source and encoding notes](docs/HERO-VIDEO.md). Run `node scripts/check-hero-video.mjs` against the local production preview for targeted Chrome playback and accessibility checks.

## Enquiry behavior

Registration and partnership CTAs open validated demo forms. They do not call fetch, write localStorage, send email or contact an external service. A successful submission clears inputs and explains that nothing was registered or transmitted. This is intentionally not an actual registration system.

## Design and accessibility

The navy/lime identity combines oversized condensed display typography, court geometry, geometric franchise crests and original campaign imagery. Static content remains available without JavaScript, with a no-script explanation for interactive features. Layouts use Grid/Flexbox, a fixture container query, bounded fluid typography, scroll snapping, a scrollable semantic standings table, image aspect ratios, visible focus rings and reduced-motion rules.

Google's Modern Web Guidance was installed project-locally through its official installer. Implementation notes are in [Modern Web Guidance](docs/MODERN-WEB-GUIDANCE.md). Reference research used [IPL](https://www.iplt20.com/), [Big Bash](https://www.bigbash.com.au/) and [ILT20](https://www.ilt20.ae/) for match/editorial hierarchy and team/standings prominence; no source code, brand assets or photography was copied.

## Deploy the first demo on Render

This repository contains the original navy-and-lime APB homepage. The other demo options are separate projects. The first demo's design and interactions are unchanged by the Render preparation.

Repository: https://github.com/farhaan77/apb

Use **New → Blueprint** in Render and connect this repository. The root `render.yaml` configures a Static Site. Alternatively, use **New → Static Site** with these settings:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root directory | Leave blank |
| Build command | `npm ci --include=dev && npm run build && npm run check` |
| Publish directory | `out` |
| Start command | Not required for a Static Site |

`.node-version` pins Node.js 24.18.0, the version used for local validation. Build dependencies are explicitly included because Sharp, Tailwind and TypeScript are needed to create the export. The lockfile includes Linux native packages for Render's build environment. No database, backend or API credentials are needed.

Render supplies `RENDER_EXTERNAL_URL` during the build. Social image URLs use it automatically. For a custom domain, set the optional build environment variable `SITE_URL` to the full HTTPS origin and rebuild. Without either variable, local builds retain the existing demo origin. The original Sites project identity in `.openai/hosting.json` is retained and is not used by Render.

The Blueprint adds noindex and content-type headers, plus immutable caching for hashed Next.js assets. The fictional prototype remains excluded from search indexing. Render deployment is a separate step after pushing this repository; no Render service is created by a Git push alone.

References: [Render Next.js static export guide](https://render.com/docs/deploy-nextjs-app), [Blueprint specification](https://render.com/docs/blueprint-spec), [default environment variables](https://render.com/docs/environment-variables).
