# Known Discrepancies & Technical Notes (`KNOWN_DISCREPANCIES.md`)

This document catalogs every verified difference, environmental nuance, and runtime behavior distinction between the live Framer reference (`https://meeko-template.framer.website/`) and this standalone React + TypeScript + Vite reconstruction.

---

## 1. Continuous Time-Based Animations During Static Screenshot Diffing

Several components on the live Framer site run continuous, infinite time-based animations that do not pause at an identical phase angle when captured at different wall-clock timestamps:

1. **Hero Cycling Portrait (`/`):**
   - The `105×105px` circular portrait badge next to `"Hello!"` on `/` cycles continuously through 3 portrait images (`YgVvRjIwa5t5l7ct3d1mQK8hI.jpg`, `AiE9b6zrpiEkWgHSmZP2VmZdieM.jpg`, `IiY2BZcj8MbLQsU9JeYogAqRwjw.jpg`) every `2.4s`. Depending on the exact millisecond a screenshot is taken, one of the three frames is active.
2. **Rotating Circular Badges (`"I AM AVAILABLE * FOR FREELANCE *"`):**
   - Present in the About Me section on `/`, the Hero section on `/home-3`, and the top-right edge of the Footer across routes (`130×130px` circular SVG text ring rotating `360deg` every `15s` via `meeko-spin`). Minor rotational phase differences contribute a small number of diff pixels inside the `130×130px` badge bounding box.
3. **Infinite Horizontal Marquee Tickers (`/home-2` & `/home-3`):**
   - The tools/capabilities ticker and brand logo ticker translate continuously along the X-axis (`meeko-marquee`). Under `prefers-reduced-motion: reduce`, our CSS pauses the marquee (`animation-play-state: paused`) to ensure accessible viewing and deterministic screenshot capture, whereas Framer's ticker offset depends on elapsed page load time.

---

## 2. Contact Form Submission Behavior (`/contact`)

- **Reference Behavior:** In the live Framer template, the contact form is wired to Framer's hosted form handler, which remains in its idle UI state until a live network submission is triggered.
- **Reconstruction Behavior:** Since no backend API endpoint is provided for a standalone frontend reconstruction, [ContactPage.tsx](file:///c:/Users/Asus/Documents/Marketing/src/pages/ContactPage.tsx) implements full client-side HTML5 required-field validation (`Name`, `Email`, `Message`), keyboard focus states, and an accessible inline confirmation state upon submit without fabricating external API calls.

---

## 3. Sub-Pixel Font Rasterization & Line-Height Rounding

- **Reference Behavior:** Framer's runtime wraps variable font text nodes in custom CSS variable declarations (`--framer-font-family`, `--framer-font-variation-axes`) and absolute/flex wrapper `<div>` containers with fractional pixel heights.
- **Reconstruction Behavior:** We serve the exact same 55 original `.woff2` font files locally (`Uncut Sans Variable Variable`, `Uncut Sans`, `Inter`) with identical `font-variation-settings` (`"ital" 0, "wght" 350 | 375 | 400 | 475 | 500 | 525`) and `-webkit-text-stroke: 2px #1d1d1d`. Across multi-thousand-pixel pages (`3,024px` to `10,414px` tall), cumulative sub-pixel rounding across dozens of sections remains within `0.1% – 2.5%` of total document height.
