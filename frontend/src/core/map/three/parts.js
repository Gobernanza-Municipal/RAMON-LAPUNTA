import * as THREE from 'three';
import { makeAsphaltTex, makeConcreteTex, makeWaterTex, makeRadialTex, makeSignTex } from './textures.js';

export function createCoastalPalette() {
  const std = (color, roughness = 0.72, metalness = 0.1, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const phys = (color, roughness, metalness, clearcoat, extra = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat, clearcoatRoughness: 0.08, envMapIntensity: 1.45, ...extra });

  const waterTex = makeWaterTex();
  const concreteTex = makeConcreteTex();
  const asphaltTex = makeAsphaltTex();

  return {
    waterTex,
    asphalt: new THREE.MeshStandardMaterial({ map: asphaltTex, bumpMap: asphaltTex, bumpScale: 0.22, roughness: 0.86, metalness: 0.08 }),
    concrete: new THREE.MeshStandardMaterial({ map: concreteTex, bumpMap: concreteTex, bumpScale: 0.16, roughness: 0.78, metalness: 0.06 }),
    concreteDark: std(0x475569, 0.82, 0.16, { map: concreteTex, bumpMap: concreteTex, bumpScale: 0.14 }),
    navy: phys(0x04213c, 0.25, 0.55, 0.75),
    teal: phys(0x14b8c4, 0.24, 0.42, 0.7),
    gold: phys(0xf5b800, 0.2, 0.85, 0.7),
    steel: phys(0x64748b, 0.22, 0.88, 0.45),
    white: std(0xfaf7f2, 0.5, 0.06),
    sand: std(0xfde68a, 0.9, 0.02),
    grass: std(0x22c55e, 0.86, 0.02),
    leafDark: std(0x15803d, 0.82, 0.04),
    wood: std(0x92400e, 0.8, 0.04),
    red: phys(0xef4444, 0.26, 0.3, 0.7),
    redLight: std(0xef4444, 0.18, 0.2, { emissive: 0xdc2626, emissiveIntensity: 1.5 }),
    blueLight: std(0x38bdf8, 0.18, 0.2, { emissive: 0x0ea5e9, emissiveIntensity: 1.5 }),
    greenLight: std(0x22c55e, 0.18, 0.2, { emissive: 0x16a34a, emissiveIntensity: 1.4 }),
    led: std(0xfef08a, 0.14, 0.1, { emissive: 0xfde047, emissiveIntensity: 1.8 }),
    glass: phys(0x0b1629, 0.04, 0.25, 1.0, { reflectivity: 1.0, envMapIntensity: 2.1 }),
    windshield: phys(0x38bdf8, 0.05, 0.35, 1.0, { transparent: true, opacity: 0.84, envMapIntensity: 2.0 }),
    water: phys(0x0284c7, 0.05, 0.28, 1.0, { map: waterTex, bumpMap: waterTex, bumpScale: 0.24, transparent: true, opacity: 0.92, envMapIntensity: 1.9 }),
    foam: std(0xf0f9ff, 0.38, 0.05, { transparent: true, opacity: 0.86 }),
    signLaPunta: new THREE.MeshStandardMaterial({ map: makeSignTex('LA PUNTA', 'GESTIÓN COSTERO-MARÍTIMA'), roughness: 0.35, metalness: 0.2 }),
    signSalud: new THREE.MeshStandardMaterial({ map: makeSignTex('CENTRO MÉDICO', 'SALUD MUNICIPAL LA PUNTA', '#0D5E8C', '#FFFFFF'), roughness: 0.35 }),
    aoMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(4,20,38,0.52)', 'rgba(4,20,38,0)'), transparent: true, depthWrite: false }),
    glowMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(254,240,138,0.75)', 'rgba(254,240,138,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  };
}

export function addAO(parent, P, x, y, z, rx, rz) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), P.aoMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y + 0.09, z);
  parent.add(m);
}

export function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addCyl(parent, rt, rb, h, mat, x, y, z, segs = 12, rx = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, 0, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addLamp(parent, P, x, y, z, dirZ = 1) {
  addCyl(parent, 0.38, 0.5, 0.9, P.navy, x, y + 0.45, z, 8);
  addCyl(parent, 0.16, 0.26, 8.6, P.steel, x, y + 4.6, z, 8);
  addBox(parent, 0.24, 0.24, 2.4, P.steel, x, y + 8.8, z - dirZ * 1.0);
  addBox(parent, 0.72, 0.3, 1.3, P.led, x, y + 8.65, z - dirZ * 1.9);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 5.4), P.glowMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(x, y + 8.4, z - dirZ * 1.9);
  parent.add(halo);
}

export function addPalmTree(parent, P, x, y, z, scale = 1, anims = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addAO(g, P, 0, 0, 0, 6.0 * scale, 6.0 * scale);
  const pts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.45 * scale, 3.8 * scale, 0.2 * scale),
    new THREE.Vector3(0.12 * scale, 7.8 * scale, -0.1 * scale)
  ];
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.36 * scale, 7, false), P.wood);
  trunk.castShadow = true;
  g.add(trunk);
  const crown = new THREE.Group();
  crown.position.set(0.12 * scale, 7.8 * scale, -0.1 * scale);
  for (let i = 0; i < 7; i += 1) {
    const frond = new THREE.Group();
    frond.rotation.y = (i / 7) * Math.PI * 2;
    addBox(frond, 3.8 * scale, 0.12 * scale, 0.85 * scale, i % 2 ? P.leafDark : P.grass, 1.8 * scale, 0.2 * scale, 0, 0, 0, -0.28);
    addBox(frond, 2.1 * scale, 0.1 * scale, 0.62 * scale, P.grass, 4.2 * scale, -0.65 * scale, 0, 0, 0, -0.68);
    crown.add(frond);
  }
  g.add(crown);
  parent.add(g);
  if (anims) {
    const ph = (x + z) * 0.15;
    anims.push((t) => { crown.rotation.z = Math.sin(t * 1.5 + ph) * 0.06; });
  }
}

export function addPerson(parent, P, x, y, z, shirtHex, hat = false) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const shirt = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.65 });
  addCyl(g, 0.12, 0.11, 0.72, P.navy, -0.13, 0.36, 0, 6);
  addCyl(g, 0.12, 0.11, 0.72, P.navy, 0.13, 0.36, 0, 6);
  addCyl(g, 0.26, 0.3, 0.82, shirt, 0, 1.1, 0, 8);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 }));
  head.position.set(0, 1.74, 0);
  head.castShadow = true;
  g.add(head);
  if (hat) addCyl(g, 0.28, 0.32, 0.18, P.gold, 0, 1.92, 0, 8);
  parent.add(g);
  return g;
}

export function addVehicle(parent, P, x, y, z, isBus, colorHex, dir = 1) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  if (dir < 0) g.rotation.y = Math.PI;
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.14, metalness: 0.55, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.75 });
  const len = isBus ? 11.0 : 5.0;
  const wid = isBus ? 2.8 : 2.15;
  addAO(g, P, 0, 0, 0, len + 2.2, wid + 1.6);

  const sh = new THREE.Shape();
  if (isBus) {
    sh.moveTo(-5.4, 0.55); sh.lineTo(5.2, 0.55); sh.lineTo(5.45, 1.5); sh.lineTo(5.1, 3.8);
    sh.lineTo(-5.25, 3.8); sh.closePath();
  } else {
    sh.moveTo(-2.45, 0.5); sh.lineTo(2.45, 0.5); sh.lineTo(2.5, 1.15); sh.lineTo(1.55, 1.38);
    sh.lineTo(0.75, 2.25); sh.lineTo(-1.15, 2.25); sh.lineTo(-1.95, 1.42); sh.lineTo(-2.45, 1.25); sh.closePath();
  }
  const extrude = new THREE.ExtrudeGeometry(sh, { depth: wid - 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 });
  extrude.translate(0, 0, -(wid - 0.16) / 2);
  const body = new THREE.Mesh(extrude, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  if (isBus) {
    addBox(g, 9.4, 1.2, wid + 0.04, P.windshield, -0.1, 2.6, 0);
    addBox(g, 2.6, 0.34, 1.6, P.white, -1.0, 4.0, 0);
  } else {
    addBox(g, 2.35, 0.78, wid - 0.08, P.windshield, -0.2, 1.78, 0);
  }
  const wx = isBus ? 3.4 : 1.52;
  [-wx, wx].forEach((px) => [-wid / 2 + 0.06, wid / 2 - 0.06].forEach((pz) => {
    addCyl(g, 0.55, 0.55, 0.38, P.asphalt, px, 0.55, pz, 12, Math.PI / 2);
    addCyl(g, 0.28, 0.28, 0.42, P.steel, px, 0.55, pz, 8, Math.PI / 2);
  }));
  addBox(g, 0.16, 0.3, wid - 0.45, P.led, len / 2 + 0.04, 0.98, 0);
  addBox(g, 0.16, 0.26, wid - 0.55, P.redLight, -len / 2 - 0.04, 1.02, 0);
  parent.add(g);
  return g;
}

export function addStructureNameplate(g, item) {
  if (typeof document === 'undefined') return;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 220;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(4, 33, 60, 0.96)';
  ctx.strokeStyle = item.color || '#F5B800';
  ctx.lineWidth = 10;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(14, 14, 996, 192, 36);
  else ctx.rect(14, 14, 996, 192);
  ctx.fill();
  ctx.stroke();

  const sub = item.sectorCode
    ? `PLAN VERANO · ${(item.sector || 'LA PUNTA').toUpperCase()}`
    : `OBRA #${item.id} · ${(item.sector || 'LA PUNTA').toUpperCase()}`;
  ctx.fillStyle = '#F5B800';
  ctx.font = '800 28px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(sub.length > 56 ? `${sub.slice(0, 54)}…` : sub, 512, 72);

  ctx.fillStyle = '#FFFFFF';
  const title = String(item.name || item.label || '');
  ctx.font = title.length > 36 ? '800 36px "Plus Jakarta Sans", Arial, sans-serif' : '800 44px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(title.length > 48 ? `${title.slice(0, 46)}…` : title, 512, 150);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.name = 'obra-nameplate';
  sp.position.set(0, 40, 0);
  sp.scale.set(68, 14.6, 1);
  sp.renderOrder = 999;
  g.add(sp);
}
