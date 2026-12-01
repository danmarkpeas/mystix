# ऑटो साथी — Auto Saathi

A scroll-driven, cel-shaded 5-chapter interactive story about booking an Indian auto-rickshaw.

## Tech Stack
- Vite + TypeScript (zero runtime dependencies, static build)
- Pseudo-3D perspective canvas stage (`requestAnimationFrame`, passive scroll listener)
- WebP cel-shaded illustration sprites + layered SVG fallbacks
- Google Fonts: `Rozha One` (Devanagari & headings) and `Kalam` (Hinglish body & speech bubbles)

## Running Locally
```bash
npm install
npm run dev
```

## Building for Production
```bash
npm run build
```
Outputs static files to `dist/`.
