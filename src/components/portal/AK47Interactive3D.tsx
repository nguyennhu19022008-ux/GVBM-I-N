import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Layers, RotateCcw, X } from 'lucide-react';
import type { ArtifactAnnotation } from '../../data/artifacts3dData';

interface AK47Interactive3DProps {
  annotations: ArtifactAnnotation[];
  activeNoteIdx: number;
  onSelectNoteIdx: (idx: number) => void;
  onClose: () => void;
}

interface PartDescriptor {
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  meshes: THREE.Mesh[];
}

interface HotspotConfig {
  noteIdx: number;
  group: THREE.Group;
  localAnchor: THREE.Vector3;
  cameraPos: THREE.Vector3;
  cameraTarget: THREE.Vector3;
}

interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function finalizePBRSet(
  colorCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement,
  roughCanvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): PBRTextureSet {
  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = 8;

  return { map, bumpMap, roughnessMap };
}

function disposePBRSet(set: PBRTextureSet) {
  set.map.dispose();
  set.bumpMap.dispose();
  set.roughnessMap.dispose();
}

export const AK47Interactive3D: React.FC<AK47Interactive3DProps> = ({
  annotations,
  activeNoteIdx,
  onSelectNoteIdx,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hotspotElsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const targetExplodeRef = useRef<number>(0);
  const currentExplodeRef = useRef<number>(0);
  const activeNoteIdxRef = useRef<number>(activeNoteIdx);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    progress: number;
  } | null>(null);
  const hotspotsRef = useRef<HotspotConfig[]>([]);
  const partsRef = useRef<Record<string, PartDescriptor>>({});

  const [explodePercent, setExplodePercent] = useState<number>(0);

  // Sync activeNoteIdx and animate camera when note changes
  useEffect(() => {
    activeNoteIdxRef.current = activeNoteIdx;
    const targetHotspot = hotspotsRef.current.find((h) => h.noteIdx === activeNoteIdx);
    if (targetHotspot) {
      cameraGoalRef.current = {
        pos: targetHotspot.cameraPos.clone(),
        target: targetHotspot.cameraTarget.clone(),
        progress: 0,
      };
    }

    const highlightMap: Record<number, string[]> = {
      0: ['mag'],
      1: ['gasTube'],
      2: ['receiver'],
      3: ['stock', 'handguard'],
    };
    const activeKeys = new Set(highlightMap[activeNoteIdx] || []);

    Object.entries(partsRef.current).forEach(([key, part]) => {
      const isHighlighted = activeKeys.has(key);
      part.meshes.forEach((mesh) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && 'emissive' in mat) {
          mat.emissive.setHex(isHighlighted ? 0x6b4f1d : 0x000000);
          mat.emissiveIntensity = isHighlighted ? 0.42 : 0;
        }
      });
    });
  }, [activeNoteIdx]);

  useEffect(() => {
    targetExplodeRef.current = explodePercent / 100;
  }, [explodePercent]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 420;

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x071014);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.35, 1.15, 4.45);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Physical Studio IBL Environment (Makes metallic steel & shellac wood look authentic)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;
    roomEnv.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.8;
    controls.maxDistance = 8.5;
    controls.target.set(0.1, 0.0, 0);

    // Museum Key, Rim & Fill Lights
    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.9);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5c985, 1.45);
    rimLight.position.set(-5, 3.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x9dc0d0, 0.9);
    fillLight.position.set(0, -3, 4);
    scene.add(fillLight);

    // Subtle Archival Grid Floor
    const grid = new THREE.GridHelper(12, 24, 0x2c424a, 0x132228);
    grid.position.y = -1.35;
    scene.add(grid);

    // -------------------------------------------------------------------------
    // PROCEDURAL 3-CHANNEL PBR TEXTURE GENERATORS (Albedo + Bump + Roughness)
    // -------------------------------------------------------------------------

    // 1. Laminated Birch / Shellac AK-47 Wood Texture (1024x512)
    const createWoodPBR = (): PBRTextureSet => {
      const w = 1024;
      const h = 512;
      const cCan = document.createElement('canvas');
      const bCan = document.createElement('canvas');
      const rCan = document.createElement('canvas');
      cCan.width = bCan.width = rCan.width = w;
      cCan.height = bCan.height = rCan.height = h;
      const ctx = cCan.getContext('2d')!;
      const bCtx = bCan.getContext('2d')!;
      const rCtx = rCan.getContext('2d')!;

      // Base warm Russian shellac amber gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#6e2e10');
      bgGrad.addColorStop(0.5, '#8c401b');
      bgGrad.addColorStop(1, '#5e240c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, w, h);

      rCtx.fillStyle = '#787878';
      rCtx.fillRect(0, 0, w, h);

      // Laminated wood grain waves + fine pores
      for (let y = 0; y < h; y += 2) {
        const wave1 = Math.sin(y * 0.032) * 20;
        const wave2 = Math.cos(y * 0.085) * 8;
        const tone = Math.sin(y * 0.065 + (wave1 + wave2) * 0.05);

        ctx.strokeStyle =
          tone > 0.45
            ? '#b56330'
            : tone > 0.1
              ? '#91441d'
              : tone < -0.35
                ? '#3d1506'
                : '#64290e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w * 0.33, y + wave1, w * 0.66, y - wave2, w, y + wave1 * 0.35);
        ctx.stroke();

        const bVal = Math.floor(128 + tone * 44);
        bCtx.strokeStyle = `rgb(${bVal},${bVal},${bVal})`;
        bCtx.lineWidth = 1.6;
        bCtx.beginPath();
        bCtx.moveTo(0, y);
        bCtx.bezierCurveTo(w * 0.33, y + wave1, w * 0.66, y - wave2, w, y + wave1 * 0.35);
        bCtx.stroke();

        // Dark veins slightly rougher, bright amber varnish smoother
        const rVal = Math.floor(118 - tone * 32);
        rCtx.strokeStyle = `rgb(${rVal},${rVal},${rVal})`;
        rCtx.lineWidth = 1.8;
        rCtx.beginPath();
        rCtx.moveTo(0, y);
        rCtx.bezierCurveTo(w * 0.33, y + wave1, w * 0.66, y - wave2, w, y + wave1 * 0.35);
        rCtx.stroke();
      }

      // Micro wood pores & subtle handling scratches
      for (let i = 0; i < 1400; i++) {
        const px = (i * 389) % w;
        const py = (i * 197) % h;
        const len = 8 + (i % 24);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(42,14,4,0.28)' : 'rgba(205,130,72,0.12)';
        ctx.fillRect(px, py, len, 1.2);
        bCtx.fillStyle = 'rgba(70,70,70,0.35)';
        bCtx.fillRect(px, py, len, 1.2);
      }

      return finalizePBRSet(cCan, bCan, rCan, 1, 1);
    };

    // 2. Diamond-Checkered Pistol Grip Texture (512x512)
    const createCheckeredGripPBR = (): PBRTextureSet => {
      const size = 512;
      const cCan = document.createElement('canvas');
      const bCan = document.createElement('canvas');
      const rCan = document.createElement('canvas');
      cCan.width = bCan.width = rCan.width = size;
      cCan.height = bCan.height = rCan.height = size;
      const ctx = cCan.getContext('2d')!;
      const bCtx = bCan.getContext('2d')!;
      const rCtx = rCan.getContext('2d')!;

      ctx.fillStyle = '#5c2511';
      ctx.fillRect(0, 0, size, size);
      bCtx.fillStyle = '#b0b0b0';
      bCtx.fillRect(0, 0, size, size);
      rCtx.fillStyle = '#9a9a9a';
      rCtx.fillRect(0, 0, size, size);

      const step = 18;
      ctx.strokeStyle = '#2d0f05';
      ctx.lineWidth = 3;
      bCtx.strokeStyle = '#282828';
      bCtx.lineWidth = 4;
      rCtx.strokeStyle = '#dcdcdc';
      rCtx.lineWidth = 4;

      for (let i = -size; i < size * 2; i += step) {
        [ctx, bCtx, rCtx].forEach((c) => {
          c.beginPath();
          c.moveTo(i, 0);
          c.lineTo(i + size, size);
          c.stroke();

          c.beginPath();
          c.moveTo(i, size);
          c.lineTo(i + size, 0);
          c.stroke();
        });
      }

      return finalizePBRSet(cCan, bCan, rCan, 2, 2);
    };

    // 3. Blued / Parkerized Gunmetal Steel Texture with Patina & Oil Sheen (512x512)
    const createGunmetalPBR = (
      baseHex: string,
      streakHex: string,
      wearHex: string,
      baseRoughness: number
    ): PBRTextureSet => {
      const size = 512;
      const cCan = document.createElement('canvas');
      const bCan = document.createElement('canvas');
      const rCan = document.createElement('canvas');
      cCan.width = bCan.width = rCan.width = size;
      cCan.height = bCan.height = rCan.height = size;
      const ctx = cCan.getContext('2d')!;
      const bCtx = bCan.getContext('2d')!;
      const rCtx = rCan.getContext('2d')!;

      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, size, size);
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, size, size);
      rCtx.fillStyle = `rgb(${baseRoughness},${baseRoughness},${baseRoughness})`;
      rCtx.fillRect(0, 0, size, size);

      // Subtle mottled gun-oil sheen patches in roughness map
      for (let i = 0; i < 45; i++) {
        const cx = (i * 173) % size;
        const cy = (i * 251) % size;
        const rad = 35 + (i % 55);
        const grad = rCtx.createRadialGradient(cx, cy, 4, cx, cy, rad);
        const shade = i % 2 === 0 ? Math.max(40, baseRoughness - 38) : Math.min(220, baseRoughness + 26);
        grad.addColorStop(0, `rgba(${shade},${shade},${shade},0.35)`);
        grad.addColorStop(1, `rgba(${baseRoughness},${baseRoughness},${baseRoughness},0)`);
        rCtx.fillStyle = grad;
        rCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      }

      // Machined steel horizontal brush marks + light service scratches
      for (let i = 0; i < 1200; i++) {
        const y = (i * 137) % size;
        const x = (i * 293) % size;
        const len = 32 + ((i * 53) % 150);
        const isWear = i % 19 === 0;
        ctx.strokeStyle = isWear ? wearHex : streakHex;
        ctx.globalAlpha = isWear ? 0.24 : 0.14;
        ctx.lineWidth = isWear ? 1.2 : 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + len, y);
        ctx.stroke();

        const bVal = isWear ? 168 : 112 + ((i * 29) % 36);
        bCtx.strokeStyle = `rgb(${bVal},${bVal},${bVal})`;
        bCtx.globalAlpha = 0.26;
        bCtx.beginPath();
        bCtx.moveTo(x, y);
        bCtx.lineTo(x + len, y);
        bCtx.stroke();

        if (isWear) {
          rCtx.strokeStyle = 'rgb(62,62,62)';
          rCtx.globalAlpha = 0.4;
          rCtx.beginPath();
          rCtx.moveTo(x, y);
          rCtx.lineTo(x + len, y);
          rCtx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      bCtx.globalAlpha = 1;
      rCtx.globalAlpha = 1;

      // Subtle edge highlight lines (machined bevel feel)
      ctx.strokeStyle = wearHex;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, size - 4, size - 4);
      ctx.globalAlpha = 1;

      return finalizePBRSet(cCan, bCan, rCan, 1, 1);
    };

    // 4. Stamped Ribbed Steel Magazine Texture (512x512)
    const createRibbedMagPBR = (): PBRTextureSet => {
      const size = 512;
      const cCan = document.createElement('canvas');
      const bCan = document.createElement('canvas');
      const rCan = document.createElement('canvas');
      cCan.width = bCan.width = rCan.width = size;
      cCan.height = bCan.height = rCan.height = size;
      const ctx = cCan.getContext('2d')!;
      const bCtx = bCan.getContext('2d')!;
      const rCtx = rCan.getContext('2d')!;

      ctx.fillStyle = '#3b434b';
      ctx.fillRect(0, 0, size, size);
      bCtx.fillStyle = '#787878';
      bCtx.fillRect(0, 0, size, size);
      rCtx.fillStyle = '#747474';
      rCtx.fillRect(0, 0, size, size);

      // Vertical stamping ribs typical of Soviet AK-47 steel magazines
      const ribPositions = [110, 210, 310, 410];
      ribPositions.forEach((rx) => {
        const gCol = ctx.createLinearGradient(rx - 18, 0, rx + 18, 0);
        gCol.addColorStop(0, '#2b3138');
        gCol.addColorStop(0.5, '#616d79');
        gCol.addColorStop(1, '#262c32');
        ctx.fillStyle = gCol;
        ctx.fillRect(rx - 18, 0, 36, size);

        const gBump = bCtx.createLinearGradient(rx - 18, 0, rx + 18, 0);
        gBump.addColorStop(0, '#444444');
        gBump.addColorStop(0.5, '#e8e8e8');
        gBump.addColorStop(1, '#444444');
        bCtx.fillStyle = gBump;
        bCtx.fillRect(rx - 18, 0, 36, size);

        rCtx.fillStyle = '#525252';
        rCtx.fillRect(rx - 8, 0, 16, size);
      });

      // Vertical insertion wear marks
      for (let i = 0; i < 420; i++) {
        const x = (i * 193) % size;
        const y = (i * 127) % size;
        const len = 30 + (i % 90);
        ctx.strokeStyle = '#8b99a6';
        ctx.globalAlpha = 0.14;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      return finalizePBRSet(cCan, bCan, rCan, 1, 1);
    };

    const woodPBR = createWoodPBR();
    const gripPBR = createCheckeredGripPBR();
    const steelPBR = createGunmetalPBR('#3d464f', '#606d7a', '#9aa8b6', 96);
    const darkSteelPBR = createGunmetalPBR('#262c33', '#444e59', '#7d8a96', 84);
    const magPBR = createRibbedMagPBR();

    // Physical PBR Material Factories (clonable per group for independent highlight)
    const makeSteelMat = () =>
      new THREE.MeshStandardMaterial({
        map: steelPBR.map,
        bumpMap: steelPBR.bumpMap,
        bumpScale: 0.011,
        roughnessMap: steelPBR.roughnessMap,
        metalness: 0.84,
        roughness: 0.85,
      });

    const makeDarkSteelMat = () =>
      new THREE.MeshStandardMaterial({
        map: darkSteelPBR.map,
        bumpMap: darkSteelPBR.bumpMap,
        bumpScale: 0.01,
        roughnessMap: darkSteelPBR.roughnessMap,
        metalness: 0.88,
        roughness: 0.78,
      });

    const makeMagMat = () =>
      new THREE.MeshStandardMaterial({
        map: magPBR.map,
        bumpMap: magPBR.bumpMap,
        bumpScale: 0.016,
        roughnessMap: magPBR.roughnessMap,
        metalness: 0.86,
        roughness: 0.82,
      });

    const makeWoodMat = () =>
      new THREE.MeshPhysicalMaterial({
        map: woodPBR.map,
        bumpMap: woodPBR.bumpMap,
        bumpScale: 0.022,
        roughnessMap: woodPBR.roughnessMap,
        metalness: 0.04,
        roughness: 0.78,
        clearcoat: 0.38,
        clearcoatRoughness: 0.34,
      });

    const makeGripMat = () =>
      new THREE.MeshStandardMaterial({
        map: gripPBR.map,
        bumpMap: gripPBR.bumpMap,
        bumpScale: 0.028,
        roughnessMap: gripPBR.roughnessMap,
        metalness: 0.05,
        roughness: 0.88,
      });

    const gunRoot = new THREE.Group();
    scene.add(gunRoot);

    const registerPart = (
      key: string,
      group: THREE.Group,
      explodeOffset: THREE.Vector3
    ) => {
      const meshes: THREE.Mesh[] = [];
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          meshes.push(child as THREE.Mesh);
        }
      });
      partsRef.current[key] = {
        group,
        basePos: group.position.clone(),
        explodeOffset,
        meshes,
      };
    };

    // 1. RECEIVER GROUP (Hộp khóa nòng, đinh tán, tay kéo khóa nòng, cần chọn bắn)
    const receiverGroup = new THREE.Group();
    const recMat = makeSteelMat();
    const recDarkMat = makeDarkSteelMat();

    const receiverBody = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.32, 0.22), recMat);
    receiverGroup.add(receiverBody);

    // Magazine well dimple (both sides)
    [-0.112, 0.112].forEach((zSide) => {
      const dimple = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.012), recDarkMat);
      dimple.position.set(0.28, -0.04, zSide);
      receiverGroup.add(dimple);
    });

    // Stamped Receiver Rivets (both sides)
    const rivetPositions: [number, number][] = [
      [-0.58, 0.07],
      [-0.58, -0.07],
      [-0.25, -0.08],
      [0.48, 0.08],
      [0.58, 0.02],
      [0.54, -0.08],
    ];
    rivetPositions.forEach(([rx, ry]) => {
      [-0.114, 0.114].forEach((rz) => {
        const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.014, 10), recDarkMat);
        rivet.rotation.x = Math.PI / 2;
        rivet.position.set(rx, ry, rz);
        receiverGroup.add(rivet);
      });
    });

    // Ribbed Dust Cover (Nắp hộp khóa nòng có gân)
    const dustCover = new THREE.Mesh(
      new THREE.CylinderGeometry(0.112, 0.112, 1.38, 20, 1, false, 0, Math.PI),
      recDarkMat
    );
    dustCover.rotation.z = Math.PI / 2;
    dustCover.rotation.x = Math.PI / 2;
    dustCover.position.set(-0.02, 0.155, 0);
    receiverGroup.add(dustCover);

    [-0.36, -0.1, 0.16].forEach((ribX) => {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(0.112, 0.008, 8, 18, Math.PI),
        recMat
      );
      rib.rotation.y = Math.PI / 2;
      rib.position.set(ribX, 0.155, 0);
      receiverGroup.add(rib);
    });

    // Selector Lever + Curved Charging Handle (Right side)
    const selectorLever = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.052, 0.026), recDarkMat);
    selectorLever.position.set(0.05, 0.04, 0.124);
    selectorLever.rotation.z = -0.08;
    receiverGroup.add(selectorLever);

    const selectorPivot = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.032, 12), recMat);
    selectorPivot.rotation.x = Math.PI / 2;
    selectorPivot.position.set(-0.18, 0.055, 0.124);
    receiverGroup.add(selectorPivot);

    const chargingHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.11, 10), recMat);
    chargingHandle.rotation.x = Math.PI / 2;
    chargingHandle.rotation.z = -0.25;
    chargingHandle.position.set(0.24, 0.12, 0.145);
    receiverGroup.add(chargingHandle);

    const triggerGuard = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 20, Math.PI), recDarkMat);
    triggerGuard.rotation.z = Math.PI;
    triggerGuard.position.set(-0.22, -0.17, 0);
    receiverGroup.add(triggerGuard);

    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.11, 0.024), recDarkMat);
    trigger.position.set(-0.2, -0.21, 0);
    trigger.rotation.z = 0.25;
    receiverGroup.add(trigger);

    const rearSight = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.085, 0.13), recDarkMat);
    rearSight.position.set(0.58, 0.215, 0);
    receiverGroup.add(rearSight);

    gunRoot.add(receiverGroup);
    registerPart('receiver', receiverGroup, new THREE.Vector3(0, 0, 0));

    // 2. STOCK GROUP (Báng súng gỗ + vòng đai & đế thép)
    const stockGroup = new THREE.Group();
    stockGroup.position.set(-1.35, -0.1, 0);
    const stockWoodMat = makeWoodMat();
    const stockSteelMat = makeDarkSteelMat();

    const stockShape = new THREE.Shape();
    stockShape.moveTo(0.62, 0.14);
    stockShape.lineTo(-0.55, 0.04);
    stockShape.lineTo(-0.58, -0.34);
    stockShape.lineTo(0.62, -0.12);
    stockShape.closePath();

    const stockGeo = new THREE.ExtrudeGeometry(stockShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 3,
    });
    stockGeo.translate(0, 0, -0.08);
    const stockMesh = new THREE.Mesh(stockGeo, stockWoodMat);
    stockGroup.add(stockMesh);

    const buttPlate = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.41, 0.195), stockSteelMat);
    buttPlate.position.set(-0.58, -0.15, 0);
    stockGroup.add(buttPlate);

    const slingSwivel = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 16), stockSteelMat);
    slingSwivel.position.set(-0.34, -0.28, 0);
    stockGroup.add(slingSwivel);

    gunRoot.add(stockGroup);
    registerPart('stock', stockGroup, new THREE.Vector3(-0.95, 0, 0));

    // 3. PISTOL GRIP GROUP (Tay nắm chính họa tiết caro nổi)
    const gripGroup = new THREE.Group();
    gripGroup.position.set(-0.5, -0.38, 0);
    const gripMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.44, 0.14), makeGripMat());
    gripMesh.rotation.z = -0.34;
    gripGroup.add(gripMesh);

    const gripFerrule = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.045, 0.155), makeDarkSteelMat());
    gripFerrule.position.set(0.07, 0.19, 0);
    gripFerrule.rotation.z = -0.34;
    gripGroup.add(gripFerrule);

    gunRoot.add(gripGroup);
    registerPart('grip', gripGroup, new THREE.Vector3(-0.2, -0.55, 0));

    // 4. MAGAZINE GROUP (Hộp tiếp đạn cong 30 viên có gân thép dập nổi)
    const magGroup = new THREE.Group();
    magGroup.position.set(0.26, -0.22, 0);
    const magMat = makeMagMat();
    const magDarkMat = makeDarkSteelMat();
    const segments = 12;
    for (let i = 0; i < segments; i++) {
      const t = i / segments;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.098, 0.128), magMat);
      const angle = -t * 0.48;
      seg.position.set(Math.sin(-angle) * i * 0.064, -i * 0.076, 0);
      seg.rotation.z = -angle;
      magGroup.add(seg);
    }
    const magFloorPlate = new THREE.Mesh(new THREE.BoxGeometry(0.265, 0.032, 0.142), magDarkMat);
    magFloorPlate.position.set(0.32, -0.89, 0);
    magFloorPlate.rotation.z = 0.46;
    magGroup.add(magFloorPlate);

    gunRoot.add(magGroup);
    registerPart('mag', magGroup, new THREE.Vector3(0.12, -0.82, 0));

    // 5. BARREL GROUP (Nòng súng, thông nòng dưới, tai bảo vệ đầu ruồi, loa che lửa vát)
    const barrelGroup = new THREE.Group();
    barrelGroup.position.set(1.58, 0.04, 0);
    const barrelMat = makeDarkSteelMat();

    const barrelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 1.94, 20), barrelMat);
    barrelMesh.rotation.z = Math.PI / 2;
    barrelGroup.add(barrelMesh);

    const cleaningRod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.65, 10), makeSteelMat());
    cleaningRod.rotation.z = Math.PI / 2;
    cleaningRod.position.set(-0.08, -0.068, 0);
    barrelGroup.add(cleaningRod);

    const frontSightBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.08), barrelMat);
    frontSightBase.position.set(0.72, 0.1, 0);
    barrelGroup.add(frontSightBase);

    const frontSightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.11, 8), barrelMat);
    frontSightPost.position.set(0.72, 0.23, 0);
    barrelGroup.add(frontSightPost);

    const frontSightHood = new THREE.Mesh(
      new THREE.TorusGeometry(0.068, 0.011, 8, 18, Math.PI * 1.4),
      barrelMat
    );
    frontSightHood.rotation.y = Math.PI / 2;
    frontSightHood.rotation.z = -0.65;
    frontSightHood.position.set(0.72, 0.24, 0);
    barrelGroup.add(frontSightHood);

    const muzzleBrake = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.19, 18), barrelMat);
    muzzleBrake.rotation.z = Math.PI / 2;
    muzzleBrake.position.set(1.03, 0, 0);
    barrelGroup.add(muzzleBrake);

    gunRoot.add(barrelGroup);
    registerPart('barrel', barrelGroup, new THREE.Vector3(0.95, 0, 0));

    // 6. GAS TUBE GROUP (Ống trích khí phía trên nòng)
    const gasTubeGroup = new THREE.Group();
    gasTubeGroup.position.set(1.22, 0.19, 0);
    const gasMat = makeSteelMat();

    const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1.02, 18), gasMat);
    gasTube.rotation.z = Math.PI / 2;
    gasTubeGroup.add(gasTube);

    const gasBlock = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.19, 0.095), gasMat);
    gasBlock.position.set(0.48, -0.075, 0);
    gasBlock.rotation.z = 0.22;
    gasTubeGroup.add(gasBlock);

    gunRoot.add(gasTubeGroup);
    registerPart('gasTube', gasTubeGroup, new THREE.Vector3(0.2, 0.62, 0));

    // 7. HANDGUARD GROUP (Ốp lót tay gỗ + đai thép & khe tản nhiệt)
    const handguardGroup = new THREE.Group();
    handguardGroup.position.set(1.12, 0.05, 0);
    const hgWoodMat = makeWoodMat();
    const hgSteelMat = makeDarkSteelMat();

    const lowerHandguard = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.18), hgWoodMat);
    lowerHandguard.position.set(0, -0.05, 0);
    handguardGroup.add(lowerHandguard);

    const upperHandguard = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 0.155), hgWoodMat);
    upperHandguard.position.set(0, 0.14, 0);
    handguardGroup.add(upperHandguard);

    // Front steel handguard retainer cap + vent slots
    const hgRetainer = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.165, 0.195), hgSteelMat);
    hgRetainer.position.set(0.39, -0.045, 0);
    handguardGroup.add(hgRetainer);

    [-0.14, 0.12].forEach((vx) => {
      [-0.082, 0.082].forEach((vz) => {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.01), hgSteelMat);
        vent.position.set(vx, 0.075, vz);
        handguardGroup.add(vent);
      });
    });

    gunRoot.add(handguardGroup);
    registerPart('handguard', handguardGroup, new THREE.Vector3(0.32, -0.25, 0.42));

    // Setup 3D Hotspot anchors + target camera positions
    hotspotsRef.current = [
      {
        noteIdx: 0,
        group: magGroup,
        localAnchor: new THREE.Vector3(0.08, -0.35, 0.08),
        cameraPos: new THREE.Vector3(0.95, 0.05, 3.65),
        cameraTarget: new THREE.Vector3(0.28, -0.45, 0),
      },
      {
        noteIdx: 1,
        group: gasTubeGroup,
        localAnchor: new THREE.Vector3(0.1, 0.06, 0.06),
        cameraPos: new THREE.Vector3(1.45, 0.85, 2.8),
        cameraTarget: new THREE.Vector3(1.18, 0.15, 0),
      },
      {
        noteIdx: 2,
        group: receiverGroup,
        localAnchor: new THREE.Vector3(0.05, 0.08, 0.14),
        cameraPos: new THREE.Vector3(0.25, 0.55, 2.75),
        cameraTarget: new THREE.Vector3(0.0, 0.0, 0),
      },
      {
        noteIdx: 3,
        group: stockGroup,
        localAnchor: new THREE.Vector3(-0.1, 0.05, 0.1),
        cameraPos: new THREE.Vector3(-1.55, 0.75, 3.25),
        cameraTarget: new THREE.Vector3(-1.1, -0.08, 0),
      },
    ];

    const stopAutoCamera = () => {
      cameraGoalRef.current = null;
    };
    controls.addEventListener('start', stopAutoCamera);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 760;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    let animFrameId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      const diff = targetExplodeRef.current - currentExplodeRef.current;
      if (Math.abs(diff) > 0.001) {
        currentExplodeRef.current += diff * 0.12;
        const factor = currentExplodeRef.current;
        Object.values(partsRef.current).forEach((part) => {
          part.group.position.copy(part.basePos).addScaledVector(part.explodeOffset, factor);
        });
      }

      if (cameraGoalRef.current) {
        camera.position.lerp(cameraGoalRef.current.pos, 0.08);
        controls.target.lerp(cameraGoalRef.current.target, 0.08);
        if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.03) {
          cameraGoalRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const w = container.clientWidth || 760;
      const h = container.clientHeight || 420;
      hotspotsRef.current.forEach((hs, idx) => {
        const el = hotspotElsRef.current[idx];
        if (!el) return;
        tempVec.copy(hs.localAnchor);
        hs.group.localToWorld(tempVec);
        tempVec.project(camera);

        if (tempVec.z > 1) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        } else {
          const x = (tempVec.x * 0.5 + 0.5) * w;
          const y = (-tempVec.y * 0.5 + 0.5) * h;
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        }
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      controls.removeEventListener('start', stopAutoCamera);
      resizeObs.disconnect();
      controls.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      disposePBRSet(woodPBR);
      disposePBRSet(gripPBR);
      disposePBRSet(steelPBR);
      disposePBRSet(darkSteelPBR);
      disposePBRSet(magPBR);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleResetView = () => {
    setExplodePercent(0);
    cameraGoalRef.current = {
      pos: new THREE.Vector3(0.35, 1.15, 4.45),
      target: new THREE.Vector3(0.1, 0.0, 0),
      progress: 0,
    };
  };

  return (
    <div className="relative w-full h-full bg-[#071014] select-none overflow-hidden">
      {/* Three.js Canvas Mount */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Projected 3D Hotspot Pins attached to model parts */}
      {annotations.map((note, idx) => {
        const isActive = idx === activeNoteIdx;
        return (
          <button
            key={note.id}
            ref={(el) => {
              hotspotElsRef.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectNoteIdx(idx)}
            title={note.label}
            className={`absolute top-0 left-0 z-10 w-7 h-7 rounded-full font-mono text-xs font-black flex items-center justify-center transition-colors shadow-md cursor-pointer border-2 ${
              isActive
                ? 'bg-[#E5C985] text-[#0A1418] border-white scale-115'
                : 'bg-[#9C3B32] text-white border-[#E5C985] hover:scale-110'
            }`}
          >
            {idx + 1}
          </button>
        );
      })}

      {/* Top Controls: Exploded View + Reset + Close */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0A1418]/90 border border-[#E5C985]/35 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setExplodePercent((prev) => (prev > 0 ? 0 : 100))}
            className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer transition-colors ${
              explodePercent > 0 ? 'text-[#E5C985]' : 'text-white hover:text-[#E5C985]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{explodePercent > 0 ? 'Thu gọn' : 'Tách bộ phận'}</span>
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={explodePercent}
            onChange={(e) => setExplodePercent(Number(e.target.value))}
            aria-label="Mức độ tách bộ phận AK-47"
            className="w-20 sm:w-28 accent-[#E5C985] cursor-pointer"
          />
          <span className="text-xs font-mono text-[#E2E8F0] tabular-nums w-9 text-right">
            {explodePercent}%
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetView}
            className="px-3 py-1.5 rounded-full bg-[#0A1418]/90 hover:bg-[#13262E] text-[#E5C985] text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer border border-[#E5C985]/35 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Toàn cảnh</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-full bg-[#0A1418]/90 hover:bg-[#9C3B32] text-white text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer border border-white/20 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Tắt khung 3D</span>
          </button>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#0A1418]/75 text-[11px] font-mono text-[#E2E8F0]/85 border border-white/10">
        Kéo để xoay 360° · Cuộn để thu phóng · Bấm số 1–4 trên súng
      </div>
    </div>
  );
};
