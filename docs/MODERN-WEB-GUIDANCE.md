# Modern Web Guidance integration

## Hero video update — 28 November 2026

Searched `autoplay background video` using the current official CLI, then retrieved and read `lazy-load-video-and-audio` and `accessibility` before implementation.

- **`lazy-load-video-and-audio`**: I omit native lazy loading on the hero, give the video integer width/height dimensions, and retain the prioritized image as the initial visual. The guide says, “Omit the loading attribute on above-the-fold media”. Playback respects reduced motion, Data Saver and viewport visibility; the file is not requested for reduced-motion users until they explicitly play it.
- **`accessibility`**: I use a real keyboard-operable button with its visible text as its accessible name, keep decorative media out of the accessibility tree and preserve focus styling. The guide says, “Prefer HTML elements and attributes to ARIA”. A pause mechanism remains available whenever motion is playing.

Asset preparation, behavior and targeted Chrome checks are documented in `HERO-VIDEO.md`. The remaining notes below describe the original homepage implementation.

Installed with `npx.cmd --yes modern-web-guidance@latest install` on 24 November 2026. The official installer detected Codex and installed `.agents/skills/modern-web-guidance/`. Searched for accessible modal dialogs, responsive page layouts and optimized image loading, then retrieved the applicable guides before implementation.

References: [official repository](https://github.com/GoogleChrome/modern-web-guidance), [Chrome documentation](https://developer.chrome.com/docs/modern-web-guidance/).

- **`dialog`**: I used the native dialog and `showModal()` so the browser supplies focus containment and Escape dismissal. I included visible close controls and dialog/backdrop overscroll containment. The guide says, “DON'T open it with show() or the open attribute.”
- **`responsive-design`**: I reserved media space with aspect ratios and constrained fluid type with rem-based minimums and maximums. The guide says, “Use aspect-ratio for media elements”.
- **`optimize-image-priority`**: I prioritized the hero image while leaving off-screen imagery lazy-loaded at its normal priority. The guide says, “Never use loading=lazy on the LCP image.”
- **`css`**: I centralized colours and shared values as root custom properties and used cascade layers. The guide says, “Use cascade layers”.
- **`accessibility`**: I used semantic landmarks, real headings, scoped table headers, descriptive form errors and native buttons. The guide says, “Prefer native naming mechanisms”.
- **`forms`**: I kept errors connected to their inputs and moved focus to the first invalid control after submission. The guide says, “DO move focus to the first invalid field”. The forms intentionally have no server submission because this prototype must not transmit information.
- **`performance`**: I used pre-rendered server components, small interaction islands, locally hosted fonts and optimized WebP assets to reduce initial work. The guide says, “DO use dynamic imports” for heavy optional modules; this site has no heavy optional runtime library needing one. Performance targets still require a measured browser audit.
- **`html`**: I used anchors for section navigation and buttons for actions, along with explicit language and meaningful landmarks. The guide says, “DO use semantic landmarks”.

Browser strategy: rely on widely supported native HTML, Grid/Flexbox, native dialog, CSS custom properties and scroll snapping. The scroll reveal is guarded by `@supports (animation-timeline: view())` and reduced-motion preferences; unsupported browsers keep static visible content. Dialog scroll containment is progressive enhancement and no body positioning/scrollbar removal is used. No experimental invoker-command or popover dependency is required.

This document records implementation choices, not a claim that browser accessibility or performance testing passed.
