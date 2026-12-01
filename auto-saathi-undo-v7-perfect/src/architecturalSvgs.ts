/**
 * Additional hand-painted-style cel-shaded Indian architectural facades
 * featuring weathered lime plaster, carved wooden doors, sloping tiled roofs,
 * balconies, torans, rangoli, and Devanagari shop signboards.
 */

const INK = '#3A1D12';

export const BUILDING_PASTEL_BLUE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 620">
  <defs>
    <linearGradient id="pbWall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9FCAD8"/>
      <stop offset="65%" stop-color="#83B3C3"/>
      <stop offset="100%" stop-color="#6B99AA"/>
    </linearGradient>
    <linearGradient id="tileRoof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C4512E"/>
      <stop offset="100%" stop-color="#8F361B"/>
    </linearGradient>
  </defs>
  <!-- Sloping terracotta tiled roof -->
  <path d="M6 92 L38 36 L382 36 L414 92 Z" fill="url(#tileRoof)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M55 36 L42 92 M105 36 L98 92 M155 36 L152 92 M210 36 L210 92 M265 36 L268 92 M315 36 L322 92 M365 36 L378 92" stroke="${INK}" stroke-width="2" opacity="0.55"/>
  <!-- Main weathered pastel blue facade -->
  <rect x="22" y="92" width="376" height="500" fill="url(#pbWall)" stroke="${INK}" stroke-width="3.5"/>
  <!-- Subtle plaster weathering patches -->
  <path d="M44 130 Q78 145 64 195 Q40 185 44 130 Z" fill="#E4D1B1" opacity="0.45"/>
  <path d="M320 420 Q355 435 348 495 Q316 482 320 420 Z" fill="#E4D1B1" opacity="0.4"/>
  <!-- Upper shuttered windows -->
  <rect x="64" y="132" width="76" height="96" fill="#6E3E26" stroke="${INK}" stroke-width="3"/>
  <line x1="102" y1="132" x2="102" y2="228" stroke="${INK}" stroke-width="2.5"/>
  <rect x="280" y="132" width="76" height="96" fill="#6E3E26" stroke="${INK}" stroke-width="3"/>
  <line x1="318" y1="132" x2="318" y2="228" stroke="${INK}" stroke-width="2.5"/>
  <!-- Carved stone balcony ledge & brackets -->
  <rect x="44" y="228" width="332" height="22" fill="#E4D1B1" stroke="${INK}" stroke-width="3"/>
  <path d="M68 250 L82 250 L74 274 L68 274 Z M196 250 L212 250 L204 274 L196 274 Z M336 250 L350 250 L342 274 L336 274 Z" fill="#C9B28F" stroke="${INK}" stroke-width="2.5"/>
  <!-- Potted tulsi & bougainvillea on balcony -->
  <path d="M168 206 L194 206 L188 228 L174 228 Z" fill="#C4512E" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="181" cy="192" r="16" fill="#47683B" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="174" cy="186" r="5" fill="#E0589A"/>
  <circle cx="188" cy="190" r="5" fill="#E0589A"/>
  <!-- Arched niche with clay lamp -->
  <path d="M300 370 Q320 342 340 370 L340 426 L300 426 Z" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="320" cy="414" rx="10" ry="9" fill="#C4512E" stroke="${INK}" stroke-width="2"/>
  <!-- Carved wooden doorway -->
  <rect x="116" y="344" width="128" height="248" fill="#7A4426" stroke="${INK}" stroke-width="3.5"/>
  <rect x="130" y="362" width="46" height="218" fill="#5D321B" stroke="${INK}" stroke-width="2.5"/>
  <rect x="184" y="362" width="46" height="218" fill="#5D321B" stroke="${INK}" stroke-width="2.5"/>
  <!-- Marigold & mango leaf toran -->
  <path d="M116 346 Q180 374 244 346" fill="none" stroke="#47683B" stroke-width="5"/>
  <circle cx="136" cy="356" r="5.5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="160" cy="362" r="5.5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="180" cy="364" r="6" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="200" cy="362" r="5.5" fill="#C4512E" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="224" cy="356" r="5.5" fill="#F2A516" stroke="${INK}" stroke-width="1.5"/>
  <!-- Stone otla step & terracotta matka -->
  <rect x="14" y="592" width="392" height="26" fill="#C8AD88" stroke="${INK}" stroke-width="3.5"/>
  <ellipse cx="58" cy="576" rx="18" ry="16" fill="#C4512E" stroke="${INK}" stroke-width="2.8"/>
  <rect x="50" y="556" width="16" height="7" rx="2" fill="#9E3C20" stroke="${INK}" stroke-width="2"/>
</svg>`;

export const BUILDING_MUSTARD_RESIDENCE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 620">
  <defs>
    <linearGradient id="mustardWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ECC266"/>
      <stop offset="100%" stop-color="#D9A441"/>
    </linearGradient>
  </defs>
  <!-- Roof parapet & water tank -->
  <rect x="268" y="20" width="74" height="58" rx="6" fill="#373E44" stroke="${INK}" stroke-width="3.5"/>
  <rect x="18" y="74" width="364" height="30" fill="#C4512E" stroke="${INK}" stroke-width="3.5"/>
  <!-- Main mustard ochre wall -->
  <rect x="22" y="104" width="356" height="488" fill="url(#mustardWall)" stroke="${INK}" stroke-width="3.5"/>
  <!-- Carved wooden veranda balcony -->
  <rect x="46" y="132" width="308" height="130" fill="#6E3E26" stroke="${INK}" stroke-width="3"/>
  <rect x="64" y="146" width="78" height="100" fill="#8C5332" stroke="${INK}" stroke-width="2.5"/>
  <rect x="258" y="146" width="78" height="100" fill="#8C5332" stroke="${INK}" stroke-width="2.5"/>
  <!-- Balcony railing & hanging colourful laundry -->
  <rect x="36" y="256" width="328" height="18" fill="#E4D1B1" stroke="${INK}" stroke-width="3"/>
  <line x1="56" y1="224" x2="344" y2="224" stroke="${INK}" stroke-width="2"/>
  <rect x="86" y="224" width="34" height="44" rx="2" fill="#E0589A" stroke="${INK}" stroke-width="2"/>
  <rect x="134" y="224" width="32" height="40" rx="2" fill="#2A3F8F" stroke="${INK}" stroke-width="2"/>
  <rect x="182" y="224" width="30" height="42" rx="2" fill="#1FA766" stroke="${INK}" stroke-width="2"/>
  <!-- Ground floor arched doorway & window -->
  <path d="M64 388 Q122 332 180 388 L180 592 L64 592 Z" fill="#5D321B" stroke="${INK}" stroke-width="3.5"/>
  <rect x="234" y="392" width="96" height="106" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <line x1="282" y1="392" x2="282" y2="498" stroke="${INK}" stroke-width="2.5"/>
  <!-- Electricity meter box & wires -->
  <rect x="202" y="406" width="18" height="24" fill="#B8C2C7" stroke="${INK}" stroke-width="2"/>
  <!-- Stone otla step -->
  <rect x="14" y="592" width="372" height="26" fill="#C4A67F" stroke="${INK}" stroke-width="3.5"/>
</svg>`;

export const BUILDING_VEG_FLOWER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 620">
  <!-- Upper turquoise & cream residential floor -->
  <rect x="18" y="44" width="404" height="28" fill="#579D9A" stroke="${INK}" stroke-width="3.5"/>
  <rect x="22" y="72" width="396" height="246" fill="#E4D1B1" stroke="${INK}" stroke-width="3.5"/>
  <rect x="54" y="108" width="84" height="104" fill="#579D9A" stroke="${INK}" stroke-width="3"/>
  <rect x="302" y="108" width="84" height="104" fill="#579D9A" stroke="${INK}" stroke-width="3"/>
  <rect x="178" y="108" width="84" height="104" fill="#C4512E" stroke="${INK}" stroke-width="3"/>
  <rect x="12" y="232" width="416" height="18" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <!-- Ground floor two shops: फल एवं सब्ज़ी + फूल भंडार -->
  <rect x="22" y="318" width="198" height="274" fill="#8DA36A" stroke="${INK}" stroke-width="3.5"/>
  <rect x="220" y="318" width="198" height="274" fill="#D97860" stroke="${INK}" stroke-width="3.5"/>
  <!-- Signboards -->
  <rect x="30" y="276" width="182" height="44" rx="5" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <text x="121" y="306" text-anchor="middle" font-family="Rozha One, serif" font-size="23" fill="${INK}">फल एवं सब्ज़ी</text>
  <rect x="228" y="276" width="182" height="44" rx="5" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <text x="319" y="306" text-anchor="middle" font-family="Rozha One, serif" font-size="25" fill="${INK}">फूल भंडार</text>
  <!-- Striped awnings -->
  <path d="M14 328 L220 328 L220 362 L6 362 Z" fill="#1FA766" stroke="${INK}" stroke-width="3"/>
  <path d="M220 328 L426 328 L434 362 L220 362 Z" fill="#F2A516" stroke="${INK}" stroke-width="3"/>
  <!-- Vegetable baskets & marigold garlands -->
  <ellipse cx="76" cy="542" rx="34" ry="20" fill="#B87D4B" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="64" cy="532" r="9" fill="#C4512E"/>
  <circle cx="80" cy="529" r="9" fill="#F2A516"/>
  <circle cx="92" cy="534" r="8" fill="#47683B"/>
  <ellipse cx="162" cy="542" rx="34" ry="20" fill="#B87D4B" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="152" cy="531" r="9" fill="#47683B"/>
  <circle cx="168" cy="531" r="9" fill="#F2A516"/>
  <!-- Hanging marigold garlands in flower shop -->
  <path d="M248 362 Q248 440 248 492 M282 362 Q282 450 282 504 M318 362 Q318 445 318 496 M354 362 Q354 440 354 488" stroke="#F2A516" stroke-width="10" stroke-linecap="round"/>
  <path d="M248 362 Q248 440 248 492 M282 362 Q282 450 282 504 M318 362 Q318 445 318 496 M354 362 Q354 440 354 488" stroke="#C4512E" stroke-width="4" stroke-dasharray="6 10" stroke-linecap="round"/>
  <rect x="14" y="592" width="412" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
</svg>`;

export const BUILDING_CYCLE_BARBER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
  <rect x="28" y="20" width="60" height="50" rx="6" fill="#579D9A" stroke="${INK}" stroke-width="3.5"/>
  <rect x="18" y="66" width="364" height="26" fill="#F6E9CF" stroke="${INK}" stroke-width="3.5"/>
  <rect x="22" y="92" width="356" height="218" fill="#D88E99" stroke="${INK}" stroke-width="3.5"/>
  <rect x="58" y="124" width="76" height="92" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <rect x="266" y="124" width="76" height="92" fill="#F6E9CF" stroke="${INK}" stroke-width="3"/>
  <!-- Ground floor -->
  <rect x="22" y="310" width="356" height="264" fill="#E4D1B1" stroke="${INK}" stroke-width="3.5"/>
  <rect x="44" y="268" width="312" height="48" rx="6" fill="#2A3F8F" stroke="${INK}" stroke-width="3.5"/>
  <text x="200" y="302" text-anchor="middle" font-family="Rozha One, serif" font-size="28" fill="#F6E9CF">साइकिल रिपेयर</text>
  <path d="M12 322 L388 322 L396 354 L4 354 Z" fill="#C4512E" stroke="${INK}" stroke-width="3.5"/>
  <rect x="48" y="354" width="304" height="200" fill="#46281A" stroke="${INK}" stroke-width="3"/>
  <!-- Spare bicycle wheel & pump visible inside -->
  <circle cx="110" cy="480" r="42" fill="none" stroke="#D8D2C5" stroke-width="5"/>
  <circle cx="110" cy="480" r="36" fill="none" stroke="${INK}" stroke-width="2"/>
  <rect x="14" y="574" width="372" height="24" fill="#B68F6B" stroke="${INK}" stroke-width="3.5"/>
</svg>`;
