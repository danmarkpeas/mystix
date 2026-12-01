/**
 * High-detail cel-shaded SVG fallback sprites for assets that could not be
 * generated due to image-generation quota limits, plus extra building variants
 * to provide 8 distinct street-side shopfront facades.
 *
 * Every sprite uses the Auto Saathi palette, #3A1D12 ink outlines, warm
 * golden-hour highlights, and has its ground contact point at the bottom edge.
 */

const INK = '#3A1D12';

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function loadSvgImage(svg: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = svgToDataUrl(svg);
  });
}

/**
 * Classic Indian iron street lamp post with warm glowing amber lantern.
 */
export const LAMP_POST_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 520">
  <defs>
    <linearGradient id="poleGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2B211E"/>
      <stop offset="45%" stop-color="#53423C"/>
      <stop offset="100%" stop-color="#241B18"/>
    </linearGradient>
    <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7D6" stop-opacity="1"/>
      <stop offset="45%" stop-color="#F2A516" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#F2A516" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Warm ambient halo -->
  <circle cx="110" cy="84" r="56" fill="url(#lampGlow)"/>
  <!-- Base plinth -->
  <path d="M44 516 L96 516 L90 486 L50 486 Z" fill="url(#poleGrad)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="53" y="446" width="34" height="42" rx="4" fill="url(#poleGrad)" stroke="${INK}" stroke-width="3.5"/>
  <!-- Main tapered pole -->
  <path d="M60 446 L64 78 L76 78 L80 446 Z" fill="url(#poleGrad)" stroke="${INK}" stroke-width="3.5"/>
  <!-- Decorative collar rings -->
  <rect x="57" y="400" width="26" height="8" rx="3" fill="#6B5349" stroke="${INK}" stroke-width="2.5"/>
  <rect x="61" y="130" width="18" height="7" rx="3" fill="#6B5349" stroke="${INK}" stroke-width="2.5"/>
  <!-- Curved bracket arm -->
  <path d="M72 95 Q92 48 114 68" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M72 95 Q92 48 114 68" fill="none" stroke="#53423C" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M72 118 Q94 98 102 74" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <!-- Lantern hood & glass -->
  <path d="M92 70 L128 70 L118 54 L102 54 Z" fill="#3C2D28" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96 70 L124 70 L120 98 L100 98 Z" fill="#FFE79A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="110" cy="82" rx="7" ry="9" fill="#FFFDF0"/>
  <circle cx="70" cy="70" r="8" fill="#6B5349" stroke="${INK}" stroke-width="3"/>
</svg>`;

/**
 * Pedestrian 1: Indian woman in marigold-pink saree with patterned umbrella and shopping bag.
 */
export const PEDESTRIAN_SAREE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 440">
  <defs>
    <linearGradient id="sareeGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2A516"/>
      <stop offset="55%" stop-color="#E0589A"/>
      <stop offset="100%" stop-color="#B93A78"/>
    </linearGradient>
    <linearGradient id="umbrellaGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C4512E"/>
      <stop offset="50%" stop-color="#F2A516"/>
      <stop offset="100%" stop-color="#2A3F8F"/>
    </linearGradient>
  </defs>
  <!-- Umbrella behind head -->
  <path d="M36 92 Q118 14 202 88 Q160 74 118 84 Q76 74 36 92 Z" fill="url(#umbrellaGrad)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M118 38 Q95 62 78 82 M118 38 Q118 62 118 84 M118 38 Q144 62 162 80" fill="none" stroke="${INK}" stroke-width="2" opacity="0.65"/>
  <line x1="118" y1="30" x2="118" y2="38" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <line x1="118" y1="84" x2="112" y2="195" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <!-- Hair & Head -->
  <circle cx="102" cy="128" r="22" fill="#2A1710" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="102" cy="134" rx="16" ry="19" fill="#D9966C" stroke="${INK}" stroke-width="3"/>
  <circle cx="102" cy="126" r="2.5" fill="#C42B2B"/>
  <path d="M96 142 Q102 146 108 142" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  <!-- Blouse & Saree Body -->
  <path d="M78 160 Q102 152 126 162 L134 218 L72 218 Z" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <path d="M72 215 L134 215 L144 414 L62 414 Z" fill="url(#sareeGrad)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Pallu drape & gold border -->
  <path d="M78 160 L132 238 L120 264 L68 188 Z" fill="#F2A516" stroke="${INK}" stroke-width="3"/>
  <path d="M64 398 L142 398 L144 414 L62 414 Z" fill="#F2A516" stroke="${INK}" stroke-width="3"/>
  <!-- Arms -->
  <path d="M124 166 Q138 184 114 196" fill="none" stroke="#D9966C" stroke-width="11" stroke-linecap="round"/>
  <path d="M124 166 Q138 184 114 196" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M78 166 Q60 212 58 250" fill="none" stroke="#D9966C" stroke-width="11" stroke-linecap="round"/>
  <path d="M78 166 Q60 212 58 250" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Shopping bag -->
  <path d="M36 254 L76 254 L82 326 L30 326 Z" fill="#F6E9CF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M46 254 Q56 236 66 254" fill="none" stroke="${INK}" stroke-width="3"/>
  <rect x="44" y="274" width="24" height="14" rx="2" fill="#C4512E"/>
  <!-- Sandals -->
  <ellipse cx="82" cy="426" rx="14" ry="8" fill="#6E3B23" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="122" cy="426" rx="14" ry="8" fill="#6E3B23" stroke="${INK}" stroke-width="3"/>
</svg>`;

/**
 * Pedestrian 2: Indian man in mustard-yellow kurta-pyjama with cloth shopping bag.
 */
export const PEDESTRIAN_KURTA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 430">
  <defs>
    <linearGradient id="kurtaGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7C244"/>
      <stop offset="100%" stop-color="#D98A16"/>
    </linearGradient>
  </defs>
  <!-- Head & Hair -->
  <path d="M72 48 Q90 28 108 48 Q112 64 106 72 L74 72 Q68 62 72 48 Z" fill="#2A1710" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="90" cy="68" rx="16" ry="20" fill="#CE875C" stroke="${INK}" stroke-width="3"/>
  <!-- Moustache -->
  <path d="M81 74 Q90 71 99 74" fill="none" stroke="#2A1710" stroke-width="3" stroke-linecap="round"/>
  <!-- Kurta -->
  <path d="M62 96 Q90 88 118 96 L126 265 L54 265 Z" fill="url(#kurtaGrad)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="90" y1="95" x2="90" y2="155" stroke="${INK}" stroke-width="2.5"/>
  <!-- Pyjama legs -->
  <path d="M60 265 L86 265 L82 406 L58 406 Z" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <path d="M94 265 L120 265 L122 406 L98 406 Z" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <!-- Arms -->
  <path d="M62 104 Q46 156 50 202" fill="none" stroke="url(#kurtaGrad)" stroke-width="14" stroke-linecap="round"/>
  <path d="M62 104 Q46 156 50 202" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M118 104 Q134 156 130 208" fill="none" stroke="url(#kurtaGrad)" stroke-width="14" stroke-linecap="round"/>
  <path d="M118 104 Q134 156 130 208" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <!-- Cloth jhola bag -->
  <path d="M112 212 L152 212 L156 286 L108 286 Z" fill="#1FA766" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M122 212 Q132 192 142 212" fill="none" stroke="${INK}" stroke-width="3"/>
  <!-- Sandals -->
  <ellipse cx="70" cy="416" rx="14" ry="8" fill="#5D331E" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="110" cy="416" rx="14" ry="8" fill="#5D331E" stroke="${INK}" stroke-width="3"/>
</svg>`;

/**
 * Building 5: Indigo & Terracotta Saree & Bangle Shop ("साड़ी महल")
 */
export const BUILDING_INDIGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 620">
  <defs>
    <linearGradient id="indigoWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D96B43"/>
      <stop offset="100%" stop-color="#C4512E"/>
    </linearGradient>
  </defs>
  <!-- Rooftop water tank -->
  <rect x="38" y="18" width="68" height="62" rx="8" fill="#2A3F8F" stroke="${INK}" stroke-width="3.5"/>
  <line x1="38" y1="36" x2="106" y2="36" stroke="${INK}" stroke-width="2.5"/>
  <line x1="38" y1="56" x2="106" y2="56" stroke="${INK}" stroke-width="2.5"/>
  <!-- Parapet -->
  <rect x="16" y="76" width="388" height="32" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <!-- Upper floor -->
  <rect x="20" y="108" width="380" height="232" fill="url(#indigoWall)" stroke="${INK}" stroke-width="3.5"/>
  <!-- Shuttered Windows -->
  <rect x="52" y="138" width="74" height="96" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <rect x="294" y="138" width="74" height="96" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <rect x="172" y="134" width="76" height="106" fill="#5B301E" stroke="${INK}" stroke-width="3"/>
  <!-- Balcony & laundry -->
  <rect x="10" y="236" width="400" height="18" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="22" y="196" width="376" height="40" fill="none" stroke="${INK}" stroke-width="3"/>
  <path d="M55 196 L55 236 M95 196 L95 236 M135 196 L135 236 M285 196 L285 236 M325 196 L325 236 M365 196 L365 236" stroke="${INK}" stroke-width="2.5"/>
  <!-- Potted plants -->
  <path d="M36 218 L60 218 L55 236 L41 236 Z" fill="#C4512E" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="48" cy="206" r="14" fill="#1FA766" stroke="${INK}" stroke-width="2.5"/>
  <path d="M358 218 L382 218 L377 236 L363 236 Z" fill="#C4512E" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="370" cy="206" r="14" fill="#1FA766" stroke="${INK}" stroke-width="2.5"/>
  <!-- Ground floor indigo shop -->
  <rect x="20" y="340" width="380" height="276" fill="#2A3F8F" stroke="${INK}" stroke-width="3.5"/>
  <!-- Signboard -->
  <rect x="52" y="294" width="316" height="54" rx="6" fill="#F6E9CF" stroke="${INK}" stroke-width="4"/>
  <text x="210" y="331" text-anchor="middle" font-family="Rozha One, serif" font-size="34" fill="${INK}">साड़ी महल</text>
  <!-- Striped Awning -->
  <path d="M12 356 L408 356 L416 392 L4 392 Z" fill="#F2A516" stroke="${INK}" stroke-width="3.5"/>
  <path d="M60 356 L54 392 M110 356 L108 392 M160 356 L160 392 M210 356 L210 392 M260 356 L260 392 M310 356 L312 392 M360 356 L366 392" stroke="#E0589A" stroke-width="14"/>
  <path d="M12 356 L408 356 L416 392 L4 392 Z" fill="none" stroke="${INK}" stroke-width="3.5"/>
  <!-- Shop interior + carved wooden doorway + toran + matka -->
  <rect x="48" y="392" width="324" height="202" fill="#3B2318" stroke="${INK}" stroke-width="3"/>
  <rect x="74" y="408" width="46" height="120" rx="4" fill="#E0589A" stroke="${INK}" stroke-width="2.5"/>
  <rect x="136" y="408" width="46" height="120" rx="4" fill="#F2A516" stroke="${INK}" stroke-width="2.5"/>
  <rect x="198" y="408" width="46" height="120" rx="4" fill="#1FA766" stroke="${INK}" stroke-width="2.5"/>
  <rect x="260" y="408" width="46" height="120" rx="4" fill="#F6E9CF" stroke="${INK}" stroke-width="2.5"/>
  <!-- Marigold & mango-leaf toran across shop lintel -->
  <path d="M48 394 Q130 416 210 394 Q290 416 372 394" fill="none" stroke="#1FA766" stroke-width="5"/>
  <circle cx="88" cy="402" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="130" cy="406" r="5.5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="170" cy="402" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="250" cy="402" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="290" cy="406" r="5.5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="332" cy="402" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <!-- Stone otla step & terracotta matka pot -->
  <rect x="14" y="594" width="392" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
  <ellipse cx="36" cy="582" rx="14" ry="13" fill="#C4512E" stroke="${INK}" stroke-width="2.5"/>
  <rect x="30" y="566" width="12" height="6" rx="2" fill="#9E3C20" stroke="${INK}" stroke-width="2"/>
</svg>`;

/**
 * Building 6: Mint-green & Mustard 3-storey General Store ("जनरल स्टोर")
 */
export const BUILDING_MINT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 660">
  <!-- Water tank -->
  <rect x="280" y="18" width="76" height="60" rx="6" fill="#32383D" stroke="${INK}" stroke-width="3.5"/>
  <rect x="16" y="74" width="368" height="28" fill="#F2A516" stroke="${INK}" stroke-width="3.5"/>
  <!-- 3rd & 2nd Floors -->
  <rect x="20" y="102" width="360" height="286" fill="#9FD6B9" stroke="${INK}" stroke-width="3.5"/>
  <!-- Windows -->
  <rect x="48" y="128" width="66" height="82" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="167" y="128" width="66" height="82" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="286" y="128" width="66" height="82" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="48" y="256" width="66" height="82" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="286" y="256" width="66" height="82" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="162" y="246" width="76" height="110" fill="#6E3E26" stroke="${INK}" stroke-width="3"/>
  <!-- Hanging laundry line -->
  <path d="M55 244 Q200 264 345 244" fill="none" stroke="${INK}" stroke-width="2"/>
  <rect x="92" y="248" width="28" height="34" fill="#E0589A" stroke="${INK}" stroke-width="2"/>
  <rect x="140" y="253" width="26" height="30" fill="#F2A516" stroke="${INK}" stroke-width="2"/>
  <rect x="255" y="250" width="30" height="32" fill="#2A3F8F" stroke="${INK}" stroke-width="2"/>
  <!-- Ground floor -->
  <rect x="20" y="388" width="360" height="268" fill="#F2A516" stroke="${INK}" stroke-width="3.5"/>
  <rect x="52" y="344" width="296" height="50" rx="6" fill="#F6E9CF" stroke="${INK}" stroke-width="4"/>
  <text x="200" y="380" text-anchor="middle" font-family="Rozha One, serif" font-size="33" fill="${INK}">जनरल स्टोर</text>
  <!-- Green corrugated awning -->
  <path d="M12 400 L388 400 L396 434 L4 434 Z" fill="#1FA766" stroke="${INK}" stroke-width="3.5"/>
  <!-- Open shop + toran + matka -->
  <rect x="48" y="434" width="304" height="198" fill="#46281A" stroke="${INK}" stroke-width="3"/>
  <rect x="64" y="458" width="272" height="16" fill="#D59B62" stroke="${INK}" stroke-width="2"/>
  <rect x="64" y="512" width="272" height="16" fill="#D59B62" stroke="${INK}" stroke-width="2"/>
  <path d="M50 436 Q125 456 200 436 Q275 456 350 436" fill="none" stroke="#1FA766" stroke-width="4.5"/>
  <circle cx="95" cy="444" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="155" cy="444" r="5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="245" cy="444" r="5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="305" cy="444" r="5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <rect x="14" y="632" width="372" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
  <ellipse cx="364" cy="620" rx="13" ry="12" fill="#C4512E" stroke="${INK}" stroke-width="2.5"/>
</svg>`;

/**
 * Building 7: Warm Ochre & Cream Bookshop ("पुस्तक भण्डार")
 */
export const BUILDING_BOOKS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 580">
  <rect x="18" y="46" width="344" height="28" fill="#C4512E" stroke="${INK}" stroke-width="3.5"/>
  <rect x="22" y="74" width="336" height="236" fill="#F6D186" stroke="${INK}" stroke-width="3.5"/>
  <rect x="56" y="108" width="76" height="94" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <rect x="248" y="108" width="76" height="94" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <rect x="152" y="108" width="76" height="94" fill="#1FA766" stroke="${INK}" stroke-width="3"/>
  <!-- Balcony -->
  <rect x="12" y="218" width="356" height="18" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <!-- Ground floor -->
  <rect x="22" y="310" width="336" height="266" fill="#E89A3C" stroke="${INK}" stroke-width="3.5"/>
  <rect x="42" y="268" width="296" height="50" rx="6" fill="#F6E9CF" stroke="${INK}" stroke-width="4"/>
  <text x="190" y="304" text-anchor="middle" font-family="Rozha One, serif" font-size="31" fill="${INK}">पुस्तक भण्डार</text>
  <path d="M12 324 L368 324 L376 356 L4 356 Z" fill="#C4512E" stroke="${INK}" stroke-width="3.5"/>
  <rect x="50" y="356" width="280" height="196" fill="#3D2418" stroke="${INK}" stroke-width="3"/>
  <rect x="14" y="552" width="352" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
</svg>`;

/**
 * Building 8: Coral & Cream Tailor Shop ("मास्टर टेलर")
 */
export const BUILDING_TAILOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 580">
  <rect x="34" y="16" width="60" height="52" rx="6" fill="#2A3F8F" stroke="${INK}" stroke-width="3.5"/>
  <rect x="18" y="64" width="344" height="26" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <rect x="22" y="90" width="336" height="224" fill="#EB7B63" stroke="${INK}" stroke-width="3.5"/>
  <rect x="54" y="122" width="76" height="92" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="250" y="122" width="76" height="92" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <!-- Ground floor -->
  <rect x="22" y="314" width="336" height="262" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <rect x="42" y="270" width="296" height="50" rx="6" fill="#2A3F8F" stroke="${INK}" stroke-width="4"/>
  <text x="190" y="306" text-anchor="middle" font-family="Rozha One, serif" font-size="31" fill="#F6E9CF">मास्टर टेलर</text>
  <path d="M12 326 L368 326 L376 358 L4 358 Z" fill="#1FA766" stroke="${INK}" stroke-width="3.5"/>
  <rect x="50" y="358" width="280" height="194" fill="#46281A" stroke="${INK}" stroke-width="3"/>
  <rect x="14" y="552" width="352" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
</svg>`;
