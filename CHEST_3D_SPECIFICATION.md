# MYSTIC MYSTERY BOX — 3D WebGL Asset & PBR Specification (`<MysticChest3D />`)

## 1. Component Overview & Import Paths
- **Primary Implementation**: [`src/components/chest/MysticChest3D.tsx`](file:///c:/Users/Asus/Documents/Marketing/src/components/chest/MysticChest3D.tsx)
- **Root Re-Export**: [`src/components/MysticChest3D.tsx`](file:///c:/Users/Asus/Documents/Marketing/src/components/MysticChest3D.tsx)
- **Exported glTF 2.0 3D Model**: [`public/assets/mystix/mystic-mystery-box.gltf`](file:///c:/Users/Asus/Documents/Marketing/public/assets/mystix/mystic-mystery-box.gltf)
- **Reference Target Image**: [`public/assets/mystix/mystix-chest-reference.jpg`](file:///c:/Users/Asus/Documents/Marketing/public/assets/mystix/mystix-chest-reference.jpg)

---

## 2. Exact 3D Geometry Architecture
`<MysticChest3D />` constructs a true multi-part 3D scene graph (`THREE.Group` hierarchy) using `RoundedBoxGeometry`, cylindrical/toroidal collars, faceted 7-sided crystal cones, and custom 2048×2048 PBR diffuse/emissive/roughness/bump maps. Note: while the procedural + glTF hybrid model recreates every major geometric feature of the reference image in real time, procedural primitives approximate ultra-fine sculpted micro-chamfers via high-resolution normal/bump and emissive maps.

### Scene Graph Hierarchy
1. **`chestRoot`** (`THREE.Group`):
   - Oriented at a 3/4 heroic front-left perspective (`BASE_YAW = 0.52 rad`, `BASE_PITCH = 0.06 rad`) under a `37°` FOV (`~40mm` equivalent) perspective camera.
   - Overall proportions: `3.46` width × `2.62` height × `2.50` depth (`~1.32:1` width-to-height ratio).
2. **`lowerBodyGroup`**:
   - **Main Titanium Hull & Shadow Core**: Brushed dark titanium (`#171628`) outer armor with recessed `#0C0D1D` inner panels.
   - **4 Beveled Corner Pillars**: Gunmetal (`#37334C`) columns with vertical neon violet (`#BD25FF`) light channels, copper-gold (`#D58B50`) armored feet, and glowing magenta energy nodes at the bottom joints.
   - **Front Faceplate (`frontShieldGroup`)**:
     - Angled dark titanium cheek panels with 3 vertical recessed industrial vent louvers on each side.
     - Beveled copper-gold (`#D58B50`) outer shield frame.
     - 2048×2048 high-contrast diffuse + emissive faceplate featuring:
       - **Golden 5-Point Crown (`#F5B96D` / `#D58B50`)** directly above the hexagon.
       - **Symmetrical Golden Laurel Branches** (8 paired leaves per side) framing the hexagon.
       - **3D Raised Glowing Hexagon Emblem (`#BD25FF` / `#13CFFF`)** with a **3D-beveled Neon Purple Question Mark (`?`)** inside.
       - **Centered Geometric Typography**: `MYSTIC` / `— MYSTERY BOX —` with a thin decorative copper-gold rule and central diamond below.
   - **Side Panels (`left` & `right`)**:
     - Protruding gunmetal armor frames, recessed dark titanium surfaces, 4 thick vertical mechanical armor ribs, copper-gold top/bottom trim bars, and a central recessed **Neon Cyan (`#13CFFF`)** vertical module.
3. **`seamGroup` (Horizontal Mid-Seam)**:
   - Wraps the perimeter between the lower hull and upper lid with **Primary Neon Violet (`#BD25FF` / `#E54DFF`)** and front-left / front-right **Neon Cyan (`#13CFFF`)** accent strips.
4. **`lidPivotGroup` (Rear-Hinged Top Lid & Central Crystal Mount)**:
   - Hinged at the rear top edge (`z = -1.24, y = 0.40`) for authentic upward rotation during the 4.0-second opening sequence.
   - **Polygonal Multi-Layered Lid Deck**: Dark titanium base deck (`#171628`), gunmetal upper deck (`#37334C`), sloped wing plates with leaking purple neon seams, and 4 copper-gold corner bumpers topped with triangular gold badges.
   - **Central Circular Crystal Housing (`crystalHousingGroup`)**:
     - Sloped gunmetal outer collar, concentric **Copper-Gold (`#D58B50`)** torus ring, glowing **Violet (`#BD25FF`)** energy trough ring, and a forward-extending copper-gold bridge strut down the front slope of the lid.
   - **Faceted Translucent Purple Crystal (`crystalGroup`)**:
     - 7-sided polygonal pyramid (`ConeGeometry(0.46, 0.68, 7)`) + beveled lower base (`CylinderGeometry(0.46, 0.32, 0.18, 7)`) with `MeshPhysicalMaterial` (`transmission: 0.58`, `ior: 1.85`, `flatShading: true`) over an internal high-energy `#E54DFF` octahedron core.
   - **Central Copper-Gold Lock Clasp (`frontClaspGroup`)**:
     - Positioned at the front center of the lid seam (`#D58B50` housing + `#F5B96D` T-latch).

---

## 3. Exact Color Palette Mapping
| Material | Hex Code | Usage in `<MysticChest3D />` |
|---|---|---|
| Main dark titanium | `#171628` | Primary hull, lid deck, cheek armor, vertical ribs |
| Dark armor shadows | `#0C0D1D` | Recessed panel interiors, vent slots, shield backdrop |
| Metallic gunmetal | `#37334C` | Corner pillars, upper lid deck, crystal outer collar |
| Primary neon violet | `#BD25FF` | Lid seam, corner vertical channels, under-chest light |
| Electric purple | `#8D20FF` | Ambient fill light, crystal inner emissive |
| Bright magenta glow | `#E54DFF` | Overhead spotlight, crystal facets, `?` emblem glow |
| Neon cyan | `#13CFFF` | Front seam strips, left/right side core modules, outer portal ring |
| Electric blue | `#1689FF` | Secondary side/front fill light, 3D `?` bevel shadow |
| Copper-gold accents | `#D58B50` | Corner feet, lid bumpers, crystal collar ring, front lock clasp |
| Bright gold highlights | `#F5B96D` | Crown, laurel wreaths, lock latch, specular key light |
| Emblem glow | `#D74BFF` | Hexagon border and branding text bloom |

---

## 4. Animation & Interaction Specification
1. **Continuous Idle Animation**:
   - **Floating**: `4.8s` sinusoidal vertical oscillation (`±0.095` world units ≈ `12–15px` at desktop reference size).
   - **Rotation**: Gentle `±3.5°` Y-axis oscillation around the 3/4 front-left reference angle so the `MYSTIC MYSTERY BOX` emblem remains readable at all times.
   - **Lighting & Particles**: Continuous pulsing of purple/cyan neon strips, rotating internal crystal core, moving golden specular sweep light, and rising violet/cyan/gold 3D particles.
2. **Mouse & Hover Interactions**:
   - **Damped Rotational Parallax**: Smoothly interpolates toward cursor position up to `±6°` horizontal (`0.105 rad`) and `±4°` vertical (`0.07 rad`).
   - **Hover Response**: Rises by `+0.09` units, scales to `1.03×`, boosts crystal and neon intensity by `+22%`, and sweeps a warm golden highlight across the front armor.
3. **4.0-Second GSAP Opening & Closing Animation**:
   - **0.0–0.5s**: Central `?` emblem and top crystal ignite to `2.3×–2.5×` intensity.
   - **0.5–1.2s**: Front copper-gold lock clasp unlatches upward; horizontal lid seam glow expands to `2.4×`.
   - **1.2–2.4s**: Lid rotates upward on its rear hinge (`-0.79 rad`); volumetric purple light cone and interior particles emerge.
   - **2.4–3.2s**: Lid reaches full open angle (`-0.92 rad` / `~52.7°`), illuminating the dual internal hardware bays.
   - **3.2–4.0s**: Core illumination stabilizes and fires `onOpenComplete()`.
4. **Transparent WebGL Background**:
   - Rendered with `alpha: true` and `setClearColor(0x000000, 0)` plus an alpha-preserving shader patch on `UnrealBloomPass`, compositing cleanly over `#080A12` without any opaque background box.
