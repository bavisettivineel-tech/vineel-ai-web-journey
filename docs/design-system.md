# Design System — Vineel Bavisetti Personal Portfolio

## Aesthetic Direction
**Warm Swiss-Editorial Light Portfolio** derived directly from the measured `venkatabalaji.in` hero & light palette, paired with original editorial layouts for all remaining sections (`About`, `Portfolio`, `Skills`, `Certifications`, `Freelancing`, `Contact`, `Footer`, `ChatAssistant`, `404`).

- **Theme Lock:** Strictly light-only everywhere (no dark mode, no dark section blocks, no neon, no AI sparkle/robot icons).
- **Personal Identity:** `VB` monogram (splash, stamp seal, compact mark) & `VINEEL` wordmark.
- **Contrast Guarantee:** Primary ink `#171412` on `#F6F4F0` = **16.8:1**; adapted muted body `#5F5A56` on `#F6F4F0` = **6.1:1** (exceeds WCAG AA `4.5:1`).

## Color Tokens
- `--background`: `#F6F4F0` (`40 27% 95%`)
- `--card`: `#FBF9F5` (`40 40% 97%`)
- `--secondary`: `#EFE9DF` (`37 31% 91%`)
- `--foreground`: `#171412` (`24 12% 8%`)
- `--muted-foreground`: `#5F5A56` (`24 5% 36%`) — contrast-safe refinement of `#77716E`
- `--accent` / `--vermilion`: `#FF4829` (`9 100% 58%`)
- `--accent-hover`: `#E03A1E`
- `--border`: `rgba(23, 20, 18, 0.12)`
- `--border-strong`: `rgba(23, 20, 18, 0.22)`
- `--success`: `#15803D` (`142 72% 29%`)

## Typography Scale
- **Display Poster (`font-display`):** `Inter` (900 Black), fluid `clamp(...)`, tight `-0.045em` tracking.
- **Section Headings (`font-heading`):** `Sora`, `Space Grotesk`, sans-serif (`600–700`, `-0.03em` tracking).
- **Body (`font-sans`):** `Figtree`, `Inter`, sans-serif (`400–600`, `1.6` line-height).
- **Mono Meta (`font-mono-tech`):** `IBM Plex Mono`, monospace (`400–500`, uppercase `0.08em–0.14em`).

## Motion Architecture
- **Splash Screen (`VBSplash.tsx`):** Short (~1.05s) light-theme vector `VB` monogram stroke trace + `VINEEL BAVISETTI` reveal, once per `sessionStorage`, skip button accessible, instant skip under `prefers-reduced-motion`, fail-open if JS/animation interrupted.
- **GSAP + ScrollTrigger:** Coordinated hero entrance timeline (`gsap.context`), subtle scroll-scrubbed parallax on monumental hero typography & portrait, deterministic section choreography with clean unmount cleanup.
- **Motion (`framer-motion`):** Interactive UI transitions (Project Detail Modal, category filter `layoutId` pill indicator, mobile drawer, ChatAssistant panel, smooth hover/focus micro-interactions).
- **Accessibility:** Native scrolling preserved, zero wheel hijacking, zero dark blocks, zero AI symbols, 44px+ mobile touch targets, `prefers-reduced-motion` honored globally.
