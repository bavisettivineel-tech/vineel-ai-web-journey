# Reference Audit — https://www.venkatabalaji.in/

## Capture Method
- Captured live desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) screenshots using local Chromium (`ms-playwright/chromium-1217/chrome-win64/chrome.exe --headless=new --no-sandbox`).
- Extracted publicly served stylesheet tokens from `/assets/index-BwAII9ru.css` and Google Fonts declarations from `<head>`.
- Note: Interactive Antigravity Chrome DevTools extension was unavailable because remote debugging was disabled; local Chromium headless capture was used instead. All measured CSS tokens and layout proportions are directly verified from live output.

## Measured Color Palette
| Token | HSL | Hex | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `40 27% 95%` | `#F6F4F0` | Primary warm alabaster page canvas |
| `--card` | `40 40% 97%` | `#FBF9F5` | Elevated paper/note card surface |
| `--secondary` | `37 31% 91%` | `#EFE9DF` | Warm linen sand secondary surface |
| `--foreground` | `24 12% 8%` | `#171412` | Deep espresso-black primary ink |
| `--muted-foreground` | `20 4% 45%` | `#77716E` (`#5F5A56` WCAG AA variant used for small body text) | Secondary / caption text |
| `--accent` | `9 100% 58%` | `#FF4829` | Signature electric vermilion-orange accent |
| `--accent-hover` | — | `#E03A1E` | Accent hover state |
| `--border` | `24 12% 8% / .12` | `rgba(23, 20, 18, 0.12)` | Hairline editorial borders |

## Typography Observed
- **Monumental Display / Hero Name:** `Inter` (`900` Black, uppercase, tight tracking `-0.045em`, line-height `0.86–0.9`).
- **Editorial Headings:** `Sora` / `Space Grotesk` (`600–800`, tight tracking).
- **Body Copy:** `Figtree` (`400–600`, comfortable line-height `1.6`).
- **Mono Labels / Indices / Metadata:** `IBM Plex Mono` (`400–500`, uppercase tracking `0.08em–0.14em`).

## Hero Composition Blueprint (1440x900)
1. **Top Navigation Bar:** Left dot + `PORTFOLIO` mono tag; centered links split symmetrically around bold wordmark (`VINEEL`); right pill `CONTACT` button with circular `#FF4829` arrow badge.
2. **Oversized Layered Name:** Line 1 `VINEEL` in `#FF4829`, Line 2 `BAVISETTI` in `#171412`, spanning full hero width behind the portrait.
3. **Foreground Portrait Cutout:** Alpha-matted portrait anchored at bottom center-left in front of the monumental name (`z-20`). Zero distortion, natural edges, crisp navy blazer contrast against warm cream canvas.
4. **Left Info Column:** Mono role eyebrow (`FOUNDER OF VRK SOLUTIONS / AI & WEB DEVELOPER`), tagline headline, short vermilion rule, concise bio, 2x2 icon links (`GitHub`, `LinkedIn`, `Email`, `Resume`).
5. **Top-Right Showcase Card:** Rounded `#EFE9DF` surface with subtle 3D-tilted featured card (`VRK SOLUTIONS` / `AI AGRIGOLD`) and floating circular `#FF4829` arrow trigger.
6. **Bottom-Right Paper Note Card:** Light rotated `#FBF9F5` card with `NOTE ON AI & CRAFT`, circular `VB` stamp seal, rotating/typed craft notes, and `NOTE 01 / 04` index.

## Unavoidable Personal Content Differences
- All personal identity, name (`Vineel Bavisetti`), brand (`Founder of VRK Solutions`), portrait (`vineel-portrait-cutout.png`), bio, links, projects, and copy belong strictly to Vineel Bavisetti.
- Per explicit user instruction, **all AI sparkle/robot/brain symbols are removed** across the entire site.
- Zero pricing appears anywhere.
- **Strictly light theme everywhere** — including splash screen, navigation, hero, sections, modals, chat widget, footer, and 404 page.

## Screenshots
- [reference-1440.png](./qa/reference-1440.png)
- [reference-390.png](./qa/reference-390.png)
- [reference-768.png](./qa/reference-768.png)
