import type { AssetMap } from './assets';

export interface UniqueTreeVariant {
  id: string;
  canvas: HTMLCanvasElement;
  shadowCanvas: HTMLCanvasElement;
  leafColorA: string;
  leafColorB: string;
}

/**
 * Generates an exact dark leaf-silhouette shadow canvas directly from each tree's real alpha mask
 * so the shadow cast on the road matches the EXACT leaves, fronds, and branches of that tree.
 */
function buildExactLeafShadow(treeCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const s = document.createElement('canvas');
  s.width = treeCanvas.width;
  s.height = treeCanvas.height;
  const ctx = s.getContext('2d')!;
  ctx.drawImage(treeCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#140E0A';
  ctx.fillRect(0, 0, s.width, s.height);
  ctx.globalCompositeOperation = 'source-over';
  return s;
}

function fromImage(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0);
  return c;
}

/**
 * 6 Genuine Illustrated Real-Leaf Indian Trees (ZERO procedural/cartoon shapes, ZERO white cutout halo):
 * 0: Lush Indian Shade Tree (tree-shade.webp)
 * 1: Broad Leafy Mango Tree (tree-mango.webp)
 * 2: Tropical Indian Banana Plant (tree-banana.webp)
 * 3: Leaning Indian Coconut Palm (tree-coconut.webp)
 * 4: Original Hand-Painted Banyan Tree (banyan-tree.webp)
 * 5: De-fringed Fiery Orange Gulmohar Tree (v7-gulmohar-tree.webp)
 */
export function buildUniqueTreeCatalog(assets: AssetMap): UniqueTreeVariant[] {
  const mk = (id: string, img: HTMLImageElement, leafA: string, leafB: string): UniqueTreeVariant => {
    const canvas = fromImage(img);
    return {
      id,
      canvas,
      shadowCanvas: buildExactLeafShadow(canvas),
      leafColorA: leafA,
      leafColorB: leafB,
    };
  };

  return [
    mk('tree-shade', assets.treeShade, '#66A632', '#9ED448'),
    mk('tree-mango', assets.treeMango, '#3E8A34', '#72B844'),
    mk('tree-banana', assets.treeBanana, '#4C962E', '#7AC242'),
    mk('tree-coconut', assets.treeCoconut, '#55962B', '#8BC63E'),
    mk('tree-banyan', assets.banyanTree, '#4B7F32', '#73A848'),
    mk('tree-gulmohar', assets.v7Gulmohar, '#F05A13', '#FF852B'),
  ];
}
