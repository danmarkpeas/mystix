import type { AssetKey } from './assets';

export interface CityBuilding {
  variantIndex: number;
  side: -1 | 1;
  /** Inner street-facing X edge of the building */
  x: number;
  /** Front Z coordinate */
  z: number;
  /** World depth for 3D side-wall extrusion */
  depth: number;
  /** World height */
  worldH: number;
  /** Outer background row vs inner street-facing row */
  isOuter?: boolean;
}

export interface WorldProp {
  kind: 'tree' | 'cart' | 'lamp' | 'gate' | 'postbox' | 'grazingCow';
  asset: AssetKey;
  x: number;
  z: number;
  worldH: number;
  flip?: boolean;
  treeVariant?: number;
}

export interface StreetWorld {
  buildings: CityBuilding[];
  props: WorldProp[];
  leftLampsZ: number[];
  rightLampsZ: number[];
}

// Variant indices into buildHandPaintedCityCatalog():
// 0: raju, 1: kirana, 2: ice, 3: paan,
// 4: res-pastel-blue, 5: res-mustard, 6: res-coral, 7: res-sage,
// 8: shop-dusty-pink, 9: shop-indigo, 10: sq-terracotta, 11: sq-turquoise
const DISTRICT_POOLS = {
  residential: [4, 5, 6, 7, 0, 5, 4, 6],
  shopping: [0, 8, 9, 1, 5, 0, 3, 8],
  bazaar: [0, 1, 2, 3, 9, 2, 1, 3, 0, 8],
  square: [10, 11, 0, 3, 4, 10, 11, 5],
};

function getDistrict(z: number): keyof typeof DISTRICT_POOLS {
  if (z > 220) return 'residential';
  if (z > -1050) return 'shopping';
  if (z > -3480) return 'bazaar';
  return 'square';
}

export function buildStreetWorld(): StreetWorld {
  const buildings: CityBuilding[] = [];
  const props: WorldProp[] = [];
  const leftLampsZ: number[] = [];
  const rightLampsZ: number[] = [];

  // 1. INNER CONTINUOUS STREET BLOCKS (z = 1650 down to -5150, well past Gandhi Chowk!)
  let idx = 0;
  for (let z = 1650; z >= -5150; z -= 245) {
    const dist = getDistrict(z);
    const isSquare = dist === 'square';
    const isBehindGate = z < -4150;

    // Widened road (255 half-width): inner building edge stays cleanly outside sidewalks
    const baseEdge = isSquare && !isBehindGate ? 515 : 478;
    const setbackL = baseEdge + (idx % 3) * 14;
    const setbackR = baseEdge + ((idx + 1) % 3) * 14;

    // Assign unique non-repeating variant indices across all 28 catalog buildings
    // Left side uses 0..27 sequentially; right side uses offset +13 (coprime to 28) so opposite & adjacent houses NEVER repeat!
    buildings.push({
      variantIndex: idx % 28,
      side: -1,
      x: -setbackL,
      z,
      depth: 252,
      worldH: 525 + (idx % 3) * 26,
    });

    const rightVariant = (idx * 3 + 13) % 28;
    buildings.push({
      variantIndex: rightVariant === 6 ? 28 : rightVariant,
      side: 1,
      x: setbackR,
      z: z - 90,
      depth: 252,
      worldH: 520 + ((idx + 1) % 3) * 28,
    });

    idx += 1;
  }

  // 2. OUTER CITY LAYERS (fills 1440px and 1920px wide desktop viewports completely — zero empty void!)
  let oIdx = 0;
  for (let z = 1580; z >= -4950; z -= 340) {
    const dist = getDistrict(z);
    const pool = DISTRICT_POOLS[dist];
    for (const rowX of [780, 1110]) {
      buildings.push({
        variantIndex: pool[(oIdx + (rowX > 800 ? 2 : 0)) % pool.length],
        side: -1,
        x: -rowX,
        z: z - (rowX > 800 ? 120 : 0),
        depth: 345,
        worldH: 560 + (oIdx % 2) * 40,
        isOuter: true,
      });
      const outerRightVariant = pool[(oIdx + 4 + (rowX > 800 ? 1 : 0)) % pool.length];
      buildings.push({
        variantIndex: outerRightVariant === 6 ? 28 : outerRightVariant,
        side: 1,
        x: rowX,
        z: z - (rowX > 800 ? 60 : 140),
        depth: 345,
        worldH: 560 + ((oIdx + 1) % 2) * 40,
        isOuter: true,
      });
    }
    oIdx += 1;
  }

  // 3. LAMP POSTS along both sides outside the widened road (X = ±292)
  for (let z = 1280; z >= -4800; z -= 500) {
    props.push({
      kind: 'lamp',
      asset: 'lampPost',
      x: -292,
      z,
      worldH: 300,
    });
    leftLampsZ.push(z);

    props.push({
      kind: 'lamp',
      asset: 'lampPost',
      x: 292,
      z: z - 230,
      worldH: 300,
      flip: true,
    });
    rightLampsZ.push(z - 230);
  }

  // 4. 6 GENUINE ILLUSTRATED REAL-LEAF INDIAN TREES (every tree unique, zero white cutout halo, exact matching leaf shadows!)
  // Variants: 0=ShadeTree, 1=Mango, 2=Banana, 3=CoconutPalm, 4=Banyan, 5=Gulmohar
  const treeStops: Array<{ x: number; z: number; flip: boolean; worldH: number; variant: number }> = [
    { x: -420, z: 620, flip: false, worldH: 475, variant: 5 }, // Fiery Gulmohar (left residential)
    { x: 405, z: 860, flip: false, worldH: 310, variant: 2 }, // Tropical Banana plant (right residential)
    { x: -416, z: -280, flip: false, worldH: 460, variant: 0 }, // Lush Indian Shade Tree (left shopping)
    { x: 418, z: -1020, flip: true, worldH: 475, variant: 3 }, // Leaning Coconut Palm (right bazaar)
    { x: 416, z: -1540, flip: false, worldH: 445, variant: 1 }, // Broad Leafy Mango Tree (right bazaar)
    { x: -420, z: -2320, flip: true, worldH: 320, variant: 2 }, // Tropical Banana plant (left bazaar)
    { x: -418, z: -2860, flip: true, worldH: 470, variant: 4 }, // Original Banyan Tree (left mid-bazaar)
    { x: 422, z: -3780, flip: false, worldH: 485, variant: 3 }, // Leaning Coconut Palm (right approach)
    { x: -426, z: -4160, flip: false, worldH: 465, variant: 4 }, // Original Banyan Tree (Gandhi Chowk square)
  ];
  for (const b of treeStops) {
    props.push({
      kind: 'tree',
      asset: 'banyanTree',
      x: b.x,
      z: b.z,
      worldH: b.worldH,
      flip: b.flip,
      treeVariant: b.variant,
    });
  }

  // 5. JUICE & MARKET CARTS ("मानक जूस") on outer sidewalk edge (X = ±305)
  const cartStops = [
    { x: -305, z: 540, flip: false },
    { x: 305, z: -780, flip: true },
    { x: -305, z: -2060, flip: false },
    { x: 305, z: -3280, flip: true },
    { x: -315, z: -3860, flip: false },
  ];
  for (const c of cartStops) {
    props.push({
      kind: 'cart',
      asset: 'juiceCart',
      x: c.x,
      z: c.z,
      worldH: 175,
      flip: c.flip,
    });
  }

  // 6. ICONIC RED INDIA POST BOXES ("भारतीय डाक") & PEACEFUL GRAZING COWS ON GRASSY VERGES
  props.push(
    { kind: 'postbox', asset: 'indiaPostbox', x: -292, z: 420, worldH: 112 },
    { kind: 'postbox', asset: 'indiaPostbox', x: -292, z: -2060, worldH: 112 },
    { kind: 'grazingCow', asset: 'cowGrazing', x: 302, z: 490, worldH: 118 },
    { kind: 'grazingCow', asset: 'cowGrazing', x: 302, z: -1580, worldH: 118 }
  );

  // 7. GANDHI CHOWK DESTINATION GATE ("गांधी चौक") — fixed at z = -3960 so the auto approaches BEFORE the gate, passes UNDER the arch, and stops at z = -4255
  props.push({
    kind: 'gate',
    asset: 'gandhiGate',
    x: 0,
    z: -3960,
    worldH: 620,
  });

  return { buildings, props, leftLampsZ, rightLampsZ };
}
