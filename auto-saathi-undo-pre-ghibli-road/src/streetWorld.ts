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
  kind: 'tree' | 'cart' | 'lamp' | 'gate';
  asset: AssetKey;
  x: number;
  z: number;
  worldH: number;
  flip?: boolean;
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

    buildings.push({
      variantIndex: idx % 12,
      side: -1,
      x: -setbackL,
      z,
      depth: 252,
      worldH: 525 + (idx % 3) * 26,
    });

    buildings.push({
      variantIndex: (idx + 6) % 12,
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
      buildings.push({
        variantIndex: pool[(oIdx + 4 + (rowX > 800 ? 1 : 0)) % pool.length],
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

  // 4. LUSH MATURE BANYAN TREES (set comfortably back from the main road, X = ±405..±430)
  const banyanStops = [
    { x: 408, z: 860, flip: false },
    { x: -418, z: -280, flip: true },
    { x: 412, z: -1480, flip: false },
    { x: -418, z: -2680, flip: true },
    { x: 424, z: -3780, flip: false },
    { x: -428, z: -4160, flip: true },
  ];
  for (const b of banyanStops) {
    props.push({
      kind: 'tree',
      asset: 'banyanTree',
      x: b.x,
      z: b.z,
      worldH: 445,
      flip: b.flip,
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

  // 6. GANDHI CHOWK DESTINATION GATE ("गांधी चौक") — fixed at z = -3960 so the auto approaches BEFORE the gate, passes UNDER the arch, and stops at z = -4255
  props.push({
    kind: 'gate',
    asset: 'gandhiGate',
    x: 0,
    z: -3960,
    worldH: 620,
  });

  return { buildings, props, leftLampsZ, rightLampsZ };
}
