/**
 * Hyper-real cartoon cel-shaded SVG sprites matching the exact ink-outline (#3A1D12),
 * warm golden-hour shading, and anatomical detail of Priya & Raju Bhaiya.
 */

const INK = '#3A1D12';

export const COW_SPRITE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220">
  <defs>
    <linearGradient id="cowBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7E6"/>
      <stop offset="60%" stop-color="#EAD8BA"/>
      <stop offset="100%" stop-color="#C9AF89"/>
    </linearGradient>
    <linearGradient id="cowShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D5BC96"/>
      <stop offset="100%" stop-color="#B0936C"/>
    </linearGradient>
  </defs>
  <!-- Far legs -->
  <path d="M74 134 L70 206 L82 206 L88 138 Z" fill="url(#cowShade)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M168 134 L164 206 L176 206 L182 138 Z" fill="url(#cowShade)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <!-- Tail with tuft -->
  <path d="M46 96 Q24 128 32 168" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="33" cy="172" rx="6" ry="10" fill="#6E4B32" stroke="${INK}" stroke-width="2.5"/>
  <!-- Body & Zebu hump -->
  <path d="M44 106 Q46 70 96 68 Q138 64 156 46 Q174 44 184 68 Q210 74 210 108 Q208 144 166 146 Q104 148 56 140 Q42 130 44 106 Z" fill="url(#cowBody)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Warm fawn patch -->
  <path d="M88 82 Q122 76 134 104 Q112 126 84 114 Q74 96 88 82 Z" fill="#C98A55" opacity="0.55"/>
  <!-- Near legs & hooves -->
  <path d="M62 128 L56 210 L70 210 L78 132 Z" fill="url(#cowBody)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M180 128 L178 210 L192 210 L198 130 Z" fill="url(#cowBody)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="55" y="202" width="16" height="8" rx="2" fill="#4A3326" stroke="${INK}" stroke-width="2"/>
  <rect x="177" y="202" width="16" height="8" rx="2" fill="#4A3326" stroke="${INK}" stroke-width="2"/>
  <!-- Dewlap folds -->
  <path d="M196 108 Q214 132 198 148 Q186 138 186 122 Z" fill="#E4CEAA" stroke="${INK}" stroke-width="2.5"/>
  <!-- Head, expressive face, ears, horns, tilak & bell -->
  <path d="M198 76 Q226 62 246 82 Q256 106 238 126 Q216 132 200 114 Z" fill="url(#cowBody)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <!-- Ears -->
  <path d="M204 78 Q184 82 186 96 Q198 98 208 88 Z" fill="#D5BC96" stroke="${INK}" stroke-width="2.5"/>
  <!-- Curved horns -->
  <path d="M208 68 Q198 44 214 36 Q216 52 218 66 Z" fill="#8C6B4F" stroke="${INK}" stroke-width="2.5"/>
  <path d="M228 68 Q236 42 252 40 Q244 56 236 70 Z" fill="#8C6B4F" stroke="${INK}" stroke-width="2.5"/>
  <!-- Expressive eye & muzzle -->
  <ellipse cx="226" cy="92" rx="4.5" ry="5.5" fill="#2A1710"/>
  <circle cx="227.5" cy="90.5" r="1.5" fill="#FFFFFF"/>
  <ellipse cx="238" cy="116" rx="11" ry="8" fill="#DF9C8E" stroke="${INK}" stroke-width="2.2"/>
  <circle cx="234" cy="115" r="1.8" fill="${INK}"/>
  <circle cx="242" cy="115" r="1.8" fill="${INK}"/>
  <!-- Red kumkum tilak & brass bell -->
  <ellipse cx="220" cy="79" rx="2.5" ry="4.5" fill="#C42B2B"/>
  <path d="M188 94 Q202 114 212 122" fill="none" stroke="#C4512E" stroke-width="4.5"/>
  <circle cx="204" cy="128" r="6" fill="#F2A516" stroke="${INK}" stroke-width="2"/>
</svg>`;

export const DOG_SPRITE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 110">
  <defs>
    <linearGradient id="dogFur" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E2A460"/>
      <stop offset="100%" stop-color="#B97336"/>
    </linearGradient>
  </defs>
  <!-- Curled tail -->
  <path d="M138 66 Q164 56 156 82 Q144 92 126 86" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <path d="M138 66 Q164 56 156 82 Q144 92 126 86" fill="none" stroke="#B97336" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Curled torso -->
  <path d="M36 74 Q40 32 94 32 Q144 34 146 72 Q144 96 92 98 Q42 98 36 74 Z" fill="url(#dogFur)" stroke="${INK}" stroke-width="3.2"/>
  <!-- Belly & paws -->
  <ellipse cx="78" cy="88" rx="34" ry="12" fill="#F2D1A2" stroke="${INK}" stroke-width="2.5"/>
  <!-- Head resting on front paws -->
  <path d="M22 66 Q24 38 52 38 Q76 40 76 68 Q74 88 46 88 Q24 86 22 66 Z" fill="url(#dogFur)" stroke="${INK}" stroke-width="3.2"/>
  <!-- Floppy ear -->
  <path d="M52 44 Q72 46 72 68 Q60 72 52 56 Z" fill="#7D4924" stroke="${INK}" stroke-width="2.5"/>
  <!-- Closed peaceful eyes & nose -->
  <path d="M34 58 Q40 62 46 58" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="28" cy="70" rx="5" ry="4" fill="#2A1710"/>
  <!-- Paws -->
  <ellipse cx="36" cy="94" rx="13" ry="6" fill="#F2D1A2" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="64" cy="95" rx="13" ry="6" fill="#F2D1A2" stroke="${INK}" stroke-width="2.5"/>
</svg>`;

export const CHILDREN_KITE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 260">
  <!-- Child 1 (boy in coral kurta-tshirt & indigo shorts) -->
  <path d="M56 176 L54 246 L68 246 L72 178 Z" fill="#D5936A" stroke="${INK}" stroke-width="2.8"/>
  <path d="M78 176 L80 246 L94 246 L92 178 Z" fill="#D5936A" stroke="${INK}" stroke-width="2.8"/>
  <rect x="52" y="156" width="44" height="34" rx="5" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <path d="M48 106 Q74 98 100 106 L104 162 L44 162 Z" fill="#D97860" stroke="${INK}" stroke-width="3"/>
  <!-- Head & expressive face -->
  <circle cx="74" cy="78" r="20" fill="#D5936A" stroke="${INK}" stroke-width="3"/>
  <path d="M54 74 Q74 48 94 72 Q88 56 62 58 Z" fill="#2A1710" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="67" cy="78" r="2.6" fill="${INK}"/>
  <circle cx="81" cy="78" r="2.6" fill="${INK}"/>
  <path d="M68 88 Q74 93 80 88" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>

  <!-- Child 2 (girl in marigold frock, holding kite string) -->
  <path d="M138 182 L136 246 L148 246 L152 182 Z" fill="#CE8A60" stroke="${INK}" stroke-width="2.8"/>
  <path d="M158 182 L160 246 L172 246 L170 182 Z" fill="#CE8A60" stroke="${INK}" stroke-width="2.8"/>
  <path d="M134 108 Q155 102 176 108 L188 186 L122 186 Z" fill="#F2A516" stroke="${INK}" stroke-width="3"/>
  <path d="M124 176 L186 176 L188 186 L122 186 Z" fill="#E0589A" stroke="${INK}" stroke-width="2.5"/>
  <!-- Raised arm holding string -->
  <path d="M174 114 Q194 92 186 68" fill="none" stroke="#CE8A60" stroke-width="9" stroke-linecap="round"/>
  <path d="M174 114 Q194 92 186 68" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Head & braids -->
  <circle cx="155" cy="80" r="19" fill="#CE8A60" stroke="${INK}" stroke-width="3"/>
  <path d="M136 76 Q155 50 174 74 Q166 56 142 60 Z" fill="#2A1710" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="155" cy="72" r="2" fill="#C42B2B"/>
  <circle cx="148" cy="80" r="2.5" fill="${INK}"/>
  <circle cx="162" cy="80" r="2.5" fill="${INK}"/>
  <path d="M150 89 Q155 94 160 89" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  <!-- Kite string & colorful diamond kite -->
  <line x1="186" y1="68" x2="146" y2="28" stroke="${INK}" stroke-width="1.6"/>
  <polygon points="146,4 168,26 146,48 124,26" fill="#E0589A" stroke="${INK}" stroke-width="2.6"/>
  <polygon points="146,4 168,26 146,26" fill="#F2A516"/>
  <polygon points="146,26 168,26 146,48" fill="#1FA766"/>
</svg>`;

export const HATCHBACK_CAR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210">
  <defs>
    <linearGradient id="carPaint" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B9DCE8"/>
      <stop offset="55%" stop-color="#8FBFD0"/>
      <stop offset="100%" stop-color="#6294A6"/>
    </linearGradient>
    <linearGradient id="windshield" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#537280"/>
      <stop offset="100%" stop-color="#A7CBD9"/>
    </linearGradient>
  </defs>
  <!-- Tires -->
  <rect x="28" y="148" width="38" height="54" rx="10" fill="#26211E" stroke="${INK}" stroke-width="3.5"/>
  <rect x="214" y="148" width="38" height="54" rx="10" fill="#26211E" stroke="${INK}" stroke-width="3.5"/>
  <!-- Side mirrors -->
  <rect x="18" y="84" width="24" height="16" rx="5" fill="#6294A6" stroke="${INK}" stroke-width="3"/>
  <rect x="238" y="84" width="24" height="16" rx="5" fill="#6294A6" stroke="${INK}" stroke-width="3"/>
  <!-- Roof & cabin -->
  <path d="M56 34 Q140 26 224 34 L244 96 L36 96 Z" fill="url(#carPaint)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Windscreen & driver silhouette -->
  <path d="M64 42 Q140 36 216 42 L230 90 L50 90 Z" fill="url(#windshield)" stroke="${INK}" stroke-width="3"/>
  <circle cx="176" cy="68" r="13" fill="#462F24"/>
  <path d="M156 90 Q176 76 196 90 Z" fill="#5D483C"/>
  <line x1="68" y1="48" x2="98" y2="84" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
  <!-- Hood & bumper -->
  <path d="M24 96 L256 96 Q266 102 264 154 L252 174 L28 174 L16 154 Q14 102 24 96 Z" fill="url(#carPaint)" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Headlights -->
  <path d="M28 108 L68 114 L64 134 L26 130 Z" fill="#FFF4C8" stroke="${INK}" stroke-width="3"/>
  <path d="M252 108 L212 114 L216 134 L254 130 Z" fill="#FFF4C8" stroke="${INK}" stroke-width="3"/>
  <!-- Grille & AS number plate -->
  <rect x="92" y="114" width="96" height="26" rx="6" fill="#32373B" stroke="${INK}" stroke-width="3"/>
  <rect x="108" y="148" width="64" height="18" rx="3" fill="#F6E9CF" stroke="${INK}" stroke-width="2.5"/>
  <text x="140" y="160.5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="11" fill="${INK}">AS 01</text>
</svg>`;

export const SCOOTER_SPRITE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 220">
  <defs>
    <linearGradient id="scootBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#76BDB9"/>
      <stop offset="100%" stop-color="#488481"/>
    </linearGradient>
  </defs>
  <!-- Front wheel & mudguard -->
  <rect x="58" y="158" width="24" height="54" rx="10" fill="#26211E" stroke="${INK}" stroke-width="3.5"/>
  <path d="M46 154 Q70 132 94 154 L92 174 L48 174 Z" fill="url(#scootBody)" stroke="${INK}" stroke-width="3"/>
  <!-- Front leg shield -->
  <path d="M42 96 Q70 88 98 96 L92 162 L48 162 Z" fill="url(#scootBody)" stroke="${INK}" stroke-width="3.2"/>
  <!-- Handlebars & headlight -->
  <path d="M30 78 L110 78" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="70" cy="82" r="13" fill="#FFF3C4" stroke="${INK}" stroke-width="3"/>
  <!-- Rider in warm kurta + helmet -->
  <path d="M46 54 Q70 46 94 54 L98 118 L42 118 Z" fill="#D97860" stroke="${INK}" stroke-width="3"/>
  <circle cx="70" cy="34" r="19" fill="#2A3F8F" stroke="${INK}" stroke-width="3"/>
  <rect x="56" y="30" width="28" height="12" rx="4" fill="#DCEFF5" stroke="${INK}" stroke-width="2"/>
</svg>`;
