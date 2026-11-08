import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Polyfill FileReader for Node.js GLTFExporter
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend();
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        const b64 = Buffer.from(buf).toString('base64');
        this.result = `data:${blob.type || 'application/octet-stream'};base64,${b64}`;
        if (this.onloadend) this.onloadend();
      });
    }
  };
}

async function generateMysticChestGLTF() {
  const scene = new THREE.Scene();
  scene.name = 'MysticMysteryBoxScene';

  const chestRoot = new THREE.Group();
  chestRoot.name = 'MysticChestRoot';
  scene.add(chestRoot);

  const darkTitaniumMat = new THREE.MeshStandardMaterial({
    name: 'MainDarkTitanium_171628',
    color: new THREE.Color('#171628'),
    metalness: 0.86,
    roughness: 0.34,
  });

  const gunmetalMat = new THREE.MeshStandardMaterial({
    name: 'MetallicGunmetal_37334C',
    color: new THREE.Color('#37334C'),
    metalness: 0.88,
    roughness: 0.28,
  });

  const copperGoldMat = new THREE.MeshStandardMaterial({
    name: 'CopperGoldAccents_D58B50',
    color: new THREE.Color('#D58B50'),
    metalness: 0.92,
    roughness: 0.22,
  });

  const neonVioletMat = new THREE.MeshStandardMaterial({
    name: 'PrimaryNeonViolet_BD25FF',
    color: new THREE.Color('#E54DFF'),
    emissive: new THREE.Color('#BD25FF'),
    emissiveIntensity: 2.35,
    roughness: 0.12,
  });

  const neonCyanMat = new THREE.MeshStandardMaterial({
    name: 'NeonCyan_13CFFF',
    color: new THREE.Color('#B8F4FF'),
    emissive: new THREE.Color('#13CFFF'),
    emissiveIntensity: 2.45,
    roughness: 0.12,
  });

  const crystalMat = new THREE.MeshStandardMaterial({
    name: 'FacetedPurpleCrystal_E54DFF',
    color: new THREE.Color('#E54DFF'),
    emissive: new THREE.Color('#8D20FF'),
    emissiveIntensity: 1.85,
    roughness: 0.1,
    metalness: 0.1,
  });

  // Lower hull
  const lowerHull = new THREE.Mesh(
    new RoundedBoxGeometry(3.42, 1.56, 2.48, 3, 0.08),
    darkTitaniumMat
  );
  lowerHull.name = 'LowerArmoredHull';
  lowerHull.position.set(0, -0.44, 0);
  chestRoot.add(lowerHull);

  // Horizontal neon seam
  const mainSeam = new THREE.Mesh(
    new RoundedBoxGeometry(3.48, 0.09, 2.52, 2, 0.03),
    neonVioletMat
  );
  mainSeam.name = 'HorizontalPurpleNeonSeam';
  mainSeam.position.set(0, 0.36, 0);
  chestRoot.add(mainSeam);

  const cyanSeamLeft = new THREE.Mesh(
    new RoundedBoxGeometry(0.76, 0.095, 0.08, 2, 0.02),
    neonCyanMat
  );
  cyanSeamLeft.name = 'FrontCyanAccentLeft';
  cyanSeamLeft.position.set(-0.92, 0.36, 1.25);
  chestRoot.add(cyanSeamLeft);

  const cyanSeamRight = cyanSeamLeft.clone();
  cyanSeamRight.name = 'FrontCyanAccentRight';
  cyanSeamRight.position.set(0.92, 0.36, 1.25);
  chestRoot.add(cyanSeamRight);

  // Rear-hinged lid
  const lidPivot = new THREE.Group();
  lidPivot.name = 'RearHingeLidPivot';
  lidPivot.position.set(0, 0.4, -1.24);
  chestRoot.add(lidPivot);

  const lidDeck = new THREE.Mesh(
    new RoundedBoxGeometry(3.46, 0.56, 2.5, 3, 0.08),
    darkTitaniumMat
  );
  lidDeck.name = 'TopLidDeck';
  lidDeck.position.set(0, 0.28, 1.24);
  lidPivot.add(lidDeck);

  const lidUpper = new THREE.Mesh(
    new RoundedBoxGeometry(2.96, 0.34, 2.04, 3, 0.07),
    gunmetalMat
  );
  lidUpper.name = 'TopLidPolygonalArmor';
  lidUpper.position.set(0, 0.62, 1.24);
  lidPivot.add(lidUpper);

  // Central circular crystal collar & faceted purple crystal
  const goldCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.075, 12, 32),
    copperGoldMat
  );
  goldCollar.name = 'CentralCrystalCopperGoldCollar';
  goldCollar.rotation.x = Math.PI / 2;
  goldCollar.position.set(0, 0.87, 1.28);
  lidPivot.add(goldCollar);

  const crystalCone = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.68, 7), crystalMat);
  crystalCone.name = 'CentralFacetedPurpleCrystal';
  crystalCone.position.set(0, 1.26, 1.28);
  lidPivot.add(crystalCone);

  // Front copper-gold lock clasp
  const lockClasp = new THREE.Mesh(
    new RoundedBoxGeometry(0.44, 0.38, 0.18, 2, 0.04),
    copperGoldMat
  );
  lockClasp.name = 'CentralCopperGoldLockClasp';
  lockClasp.position.set(0, 0.34, 2.52);
  lidPivot.add(lockClasp);

  const exporter = new GLTFExporter();
  const gltfJson = await new Promise((resolve, reject) => {
    exporter.parse(
      scene,
      (res) => resolve(res),
      (err) => reject(err),
      { binary: false }
    );
  });

  const outPath = path.resolve('public/assets/mystix/mystic-mystery-box.gltf');
  fs.writeFileSync(outPath, JSON.stringify(gltfJson, null, 2), 'utf8');
  console.log(`Generated glTF 3D model at ${outPath}`);
}

generateMysticChestGLTF().catch((err) => {
  console.error(err);
  process.exit(1);
});
