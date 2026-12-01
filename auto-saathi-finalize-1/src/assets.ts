import { DOG_SPRITE_SVG } from './desiActorsSvgs';
import {
  BUILDING_CYCLE_BARBER_SVG,
  BUILDING_MUSTARD_RESIDENCE_SVG,
  BUILDING_PASTEL_BLUE_SVG,
  BUILDING_VEG_FLOWER_SVG,
} from './architecturalSvgs';
import {
  BUILDING_BOOKS_SVG,
  BUILDING_INDIGO_SVG,
  BUILDING_MINT_SVG,
  BUILDING_TAILOR_SVG,
  LAMP_POST_SVG,
  PEDESTRIAN_KURTA_SVG,
  PEDESTRIAN_SAREE_SVG,
  loadSvgImage,
} from './fallbackSvgs';

export type AssetKey =
  | 'autoEmpty'
  | 'autoSeated'
  | 'autoBlack'
  | 'priyaPhone'
  | 'priyaWave'
  | 'gandhiGate'
  | 'banyanTree'
  | 'juiceCart'
  | 'skyBackdrop'
  | 'bldgRajuTea'
  | 'bldgKirana'
  | 'bldgIcecreamLassi'
  | 'bldgPaanMithai'
  | 'bldgIndigo'
  | 'bldgMint'
  | 'bldgBooks'
  | 'bldgTailor'
  | 'bldgPastelBlue'
  | 'bldgMustardRes'
  | 'bldgVegFlower'
  | 'bldgCycleRepair'
  | 'cyclist'
  | 'cycleRickshaw'
  | 'potterWalker'
  | 'elderSitting'
  | 'coconutStall'
  | 'balloonSeller'
  | 'lampPost'
  | 'pedestrianSaree'
  | 'pedestrianKurta'
  | 'dogSprite'
  | 'childrenKiteSprite'
  | 'scooterCream'
  | 'scooterBlue'
  | 'carRed'
  | 'carBlue'
  | 'carYellow'
  | 'indiaPostbox'
  | 'cowGrazing'
  | 'v7SkyHills'
  | 'v7RoadStrip'
  | 'v7HouseLeft'
  | 'v7HouseRight'
  | 'v7HouseIkra'
  | 'v7HouseCorner'
  | 'v7HouseCourtyard'
  | 'v7HouseShophouse'
  | 'v7Gulmohar'
  | 'treeShade'
  | 'treeMango'
  | 'treeBanana'
  | 'treeCoconut';

export type AssetMap = Record<AssetKey, HTMLImageElement>;

const WEBP_ASSETS: Array<[AssetKey, string]> = [
  ['autoEmpty', './assets/auto-empty.webp'],
  ['autoSeated', './assets/auto-seated.webp'],
  ['autoBlack', './assets/auto-black.webp'],
  ['priyaPhone', './assets/priya-phone.webp'],
  ['priyaWave', './assets/priya-wave.webp'],
  ['gandhiGate', './assets/gandhi-chowk-gate.webp'],
  ['banyanTree', './assets/banyan-tree.webp'],
  ['juiceCart', './assets/juice-cart.webp'],
  ['skyBackdrop', './assets/sky-backdrop.webp'],
  ['bldgRajuTea', './assets/building-raju-tea.webp'],
  ['bldgKirana', './assets/building-kirana.webp'],
  ['bldgIcecreamLassi', './assets/building-icecream-lassi.webp'],
  ['bldgPaanMithai', './assets/building-paan-mithai.webp'],
  ['cyclist', './assets/cyclist.webp'],
  ['cycleRickshaw', './assets/cycle-rickshaw.webp'],
  ['potterWalker', './assets/potter-walker.webp'],
  ['elderSitting', './assets/elder-sitting.webp'],
  ['coconutStall', './assets/coconut-stall.webp'],
  ['balloonSeller', './assets/balloon-seller.webp'],
  ['childrenKiteSprite', './assets/children-palm-sled.webp'],
  ['scooterCream', './assets/scooter-cream.webp'],
  ['scooterBlue', './assets/scooter-blue.webp'],
  ['carRed', './assets/car-red.webp'],
  ['carBlue', './assets/car-blue.webp'],
  ['carYellow', './assets/car-yellow.webp'],
  ['indiaPostbox', './assets/india-postbox.webp'],
  ['cowGrazing', './assets/cow-grazing.webp'],
  ['v7SkyHills', './assets/v7-sky-hills.webp'],
  ['v7RoadStrip', './assets/v7-road-strip.webp'],
  ['v7HouseLeft', './assets/v7-house-left.webp'],
  ['v7HouseRight', './assets/v7-house-right.webp'],
  ['v7HouseIkra', './assets/v7-house-ikra.webp'],
  ['v7HouseCorner', './assets/v7-house-corner.webp'],
  ['v7HouseCourtyard', './assets/v7-house-courtyard.webp'],
  ['v7HouseShophouse', './assets/v7-house-shophouse.webp'],
  ['v7Gulmohar', './assets/v7-gulmohar-tree.webp'],
  ['treeShade', './assets/tree-shade.webp'],
  ['treeMango', './assets/tree-mango.webp'],
  ['treeBanana', './assets/tree-banana.webp'],
  ['treeCoconut', './assets/tree-coconut.webp'],
];

const SVG_ASSETS: Array<[AssetKey, string]> = [
  ['lampPost', LAMP_POST_SVG],
  ['pedestrianSaree', PEDESTRIAN_SAREE_SVG],
  ['pedestrianKurta', PEDESTRIAN_KURTA_SVG],
  ['bldgIndigo', BUILDING_INDIGO_SVG],
  ['bldgMint', BUILDING_MINT_SVG],
  ['bldgBooks', BUILDING_BOOKS_SVG],
  ['bldgTailor', BUILDING_TAILOR_SVG],
  ['bldgPastelBlue', BUILDING_PASTEL_BLUE_SVG],
  ['bldgMustardRes', BUILDING_MUSTARD_RESIDENCE_SVG],
  ['bldgVegFlower', BUILDING_VEG_FLOWER_SVG],
  ['bldgCycleRepair', BUILDING_CYCLE_BARBER_SVG],
  ['dogSprite', DOG_SPRITE_SVG],
];

function loadWebpImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

export async function preloadAssets(
  onProgress?: (loaded: number, total: number) => void
): Promise<AssetMap> {
  const total = WEBP_ASSETS.length + SVG_ASSETS.length;
  let loaded = 0;
  const entries: Array<[AssetKey, HTMLImageElement]> = [];

  const track = <T>(p: Promise<T>): Promise<T> =>
    p.then((res) => {
      loaded += 1;
      onProgress?.(loaded, total);
      return res;
    });

  await Promise.all([
    ...WEBP_ASSETS.map(([key, url]) =>
      track(loadWebpImage(url).then((img) => entries.push([key, img])))
    ),
    ...SVG_ASSETS.map(([key, svg]) =>
      track(loadSvgImage(svg).then((img) => entries.push([key, img])))
    ),
  ]);

  return Object.fromEntries(entries) as AssetMap;
}
