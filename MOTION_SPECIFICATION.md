# MYSTIX — 3D & Motion Architecture Specification

## 1. Cinematic 8-Layer Hero (`src/components/hero/Hero3DScene.tsx`)
1. **Layer 1**: Dark radial/linear gradient backdrop (`#080A12` to `#111525`).
2. **Layer 2**: Perspective cyber floor grid (`transform: perspective(650px) rotateX(68deg)`).
3. **Layer 3**: Cursor-responsive ambient radial spotlight.
4. **Layer 4**: Three.js `THREE.Points` floating particle field around the chest.
5. **Layer 5**: Dual counter-rotating ground halo rings + SVG connecting light trails.
6. **Layer 6**: Three.js 3D Mystery Chest (`FloatingMysteryChestCanvas`) featuring black titanium PBR panels, `#8656FF` violet bevel strips, `#33D9FF` cyan conduits, rotating emerald/cyan octahedron emblem core, and articulated upper lid.
7. **Layer 7**: Asymmetrical 6-product floating holographic orbit (`orbitProducts`) with staggered `5.2s` vertical oscillation cycles, hover expansion, and modal trigger.
8. **Layer 8**: High-contrast headline, clickable valuation qualification popover, and primary CTAs.

## 2. Timing & Reduced-Motion Accessibility
- **Microinteractions**: `150ms–240ms` cubic-bezier transitions
- **Continuous Chest Float**: `~5.0s` sine wave (`Math.sin(t * 1.25) * 0.09`)
- **Slow Chest Rotation**: `~28s` gentle oscillation (`Math.sin(t * 0.45) * 0.38`)
- **Offscreen Pause**: `IntersectionObserver` automatically pauses Three.js `requestAnimationFrame` rendering when the hero scrolls out of view.
- **Reduced Motion**: Global `@media (prefers-reduced-motion: reduce)` and manual header toggle (`LOW MOTION: ON`) disable continuous 3D/CSS loops and jump directly to final states in the Unboxing Preview modal.
