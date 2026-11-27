# First demo hero video

The user supplied `vidssave.com Top 10 Pickleball Points of the Month - May 2023 720P.mp4` in the parent workspace folder. Its duration is 8:39.89 and source resolution is 1280×720. The 44,679,951-byte original stays outside this Git repository and is not deployed.

Selected continuous blue-court rally: **03:36–03:54**, 18 seconds. Published asset: `public/videos/apb-hero-rally.mp4`, **1,884,539 bytes** (1.88 MB decimal). H.264, yuv420p, 1280×720, 24fps, no audio track, MP4 fast-start metadata. This is third-party match footage supplied for demonstration; it is not footage of an APB event. A visible hero label and the footer distinguish it from APB campaign art.

The clip was prepared with FFmpeg supplied by the workspace-local `imageio-ffmpeg` tool. This is a preparation tool only; Render builds need no FFmpeg or Python installation. Equivalent encoding arguments:

```text
ffmpeg -ss 216 -i <user-source.mp4> -t 18 -map 0:v:0 -an -vf fps=24,scale=1280:720 -c:v libx264 -preset slow -crf 27 -maxrate 1400k -bufsize 2800k -pix_fmt yuv420p -movflags +faststart -map_metadata -1 public/videos/apb-hero-rally.mp4
```

`HeroVideo` uses a native video and keyboard-accessible pause/play button. Playback starts muted when the hero is visible, pauses outside the viewport or in a hidden tab, and preserves a user's manual pause. Reduced-motion and Data Saver preferences keep the original image and prevent the MP4 request until explicit play. A rejected play request or failed media load keeps the image fallback. No JavaScript leaves the original image and headline usable without an inactive video control.

The retained image is the initial visual with high loading priority. Video dimensions reserve space, the navy overlay keeps text readable, and the control is separate from decorative media in the accessibility tree. The hero keeps its original layout and CTAs. Mobile hero gutters, the standings scroll wrapper's positioning boundary, and statistic labels below 360px were corrected after browser review exposed inherited layout problems.

The local preview server serves the MP4 with the correct MIME type and byte ranges; Render serves the exported file directly from its static CDN. The export check enforces a 5 MB hero-file budget. No YouTube iframe or external video request is used.

## Verification

`node scripts/check-hero-video.mjs` uses installed Google Chrome to check actual autoplay, 18-second duration, end-of-clip looping, mute, keyboard pause/play, pause persistence, viewport suspension, reduced-motion changes, no-JavaScript fallback, failed media fallback, video MIME type and byte ranges. It captures hero screenshots at 1920, 1440, 1280, 768, 390 and 320px and runs axe on the hero at desktop/mobile widths. Reports are written to the parent `artifacts/apb-hero-video/` folder. These are targeted hero checks, not a full-site accessibility certification or a production field performance measurement.

The 28 November 2026 run passed all of these checks, with no horizontal document overflow at the six widths, no browser runtime errors, and zero axe violations in the hero. Production build, ESLint, TypeScript, countdown/enquiry logic and static export checks passed. FFmpeg decoded all 432 output frames without errors and confirmed the absence of an audio stream. No Lighthouse performance score is claimed for this update.
