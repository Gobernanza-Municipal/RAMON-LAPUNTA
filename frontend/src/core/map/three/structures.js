import * as THREE from 'three';
import { addAO, addBox, addCyl, addLamp, addPalmTree, addPerson, addVehicle, addStructureNameplate } from './parts.js';

export function getStructureKind(item) {
  const id = String(item.id || '').toLowerCase();
  const text = `${id} ${item.label || ''} ${item.name || ''}`.toLowerCase();
  if (id === 'salvataje' || text.includes('salvataje') || text.includes('mirador')) return 'salvataje';
  if (id === 'transito' || text.includes('tránsito') || text.includes('transito')) return 'transito';
  if (id === 'vigilancia' || text.includes('vigilancia') || text.includes('seguridad')) return 'seguridad';
  if (id === 'limpieza' || text.includes('limpieza')) return 'limpieza';
  if (text.includes('médico') || text.includes('medico') || text.includes('salud')) return 'salud';
  if (text.includes('parque')) return 'parque';
  if (text.includes('malecón') || text.includes('malecon')) return 'malecon';
  if (text.includes('omaped') || text.includes('ciam')) return 'pavilion';
  return 'malecon';
}

function buildSalvataje(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-12 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 128, 92);
  addBox(g, 114, 1.2, 42, P.water, 0, 0.6, 22);
  addBox(g, 114, 2.2, 42, P.sand, 0, 1.1, -18);
  addBox(g, 114, 2.8, 12, P.concrete, 0, 1.4, -36);
  [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([px, pz]) => addCyl(g, 0.5, 0.65, 13, P.wood, px, 7.5, pz - 16, 8));
  addBox(g, 16, 1.0, 16, P.concrete, 0, 14.0, -16);
  addBox(g, 13, 8.5, 13, P.white, 0, 18.8, -16);
  addBox(g, 13.6, 4.2, 13.6, P.windshield, 0, 19.6, -16);
  addBox(g, 16.5, 1.6, 16.5, P.red, 0, 23.8, -16);
  addBox(g, 12, 2.4, 34, P.concrete, 32, 2.0, 4);
  addCyl(g, 0.5, 0.5, 5, P.gold, 32, 5.2, 18, 10);
  const boat = new THREE.Group();
  boat.position.set(-18, 1.6, 20);
  addBox(boat, 12, 1.8, 4.5, P.red, 0, 0.9, 0);
  addBox(boat, 8, 1.2, 3.6, P.white, 0, 2.0, 0);
  g.add(boat);
  const foam = addBox(g, 106, 0.22, 3.2, P.foam, 0, 1.35, 3);
  anims.push((t) => {
    boat.position.x = -18 + Math.sin(t * 1.1) * 14;
    boat.position.y = 1.6 + Math.sin(t * 2.4) * 0.35;
    foam.position.z = 3 + Math.sin(t * 1.8) * 2.2;
  });
  [-36, 36].forEach((x) => { addPalmTree(g, P, x, 2.2, -32, 1.0, anims); addLamp(g, P, x - 10, 2.8, -36, 1); });
  addPerson(g, P, 0, 14.5, -8, 0xef4444, true);
  return g;
}

function buildTransito(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (10 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 132, 86);
  addBox(g, 118, 1.8, 22, P.asphalt, 0, 0.9, 0);
  [-15, 15].forEach((z) => addBox(g, 118, 2.6, 8, P.concrete, 0, 1.3, z));
  for (let x = -44; x <= 44; x += 14) addBox(g, 7.2, 0.16, 0.75, P.gold, x, 1.88, 0);
  [-46, 46].forEach((cx) => {
    for (let z = -8; z <= 8; z += 3.2) addBox(g, 5.2, 0.16, 1.3, P.white, cx, 1.88, z);
  });
  [-12.5, 12.5].forEach((pz) => addCyl(g, 0.7, 0.85, 16, P.navy, 0, 9.5, pz, 10));
  addBox(g, 1.6, 4.2, 27, P.signLaPunta, 0, 16.5, 0);
  addBox(g, 2.0, 0.6, 28, P.gold, 0, 18.8, 0);
  [-36, 36].forEach((x) => { addPalmTree(g, P, x, 2.6, 16, 1.0, anims); addPalmTree(g, P, x, 2.6, -16, 0.95, anims); addLamp(g, P, x - 12, 2.6, 12, 1); });
  const bus = addVehicle(g, P, -22, 1.8, 4.8, true, 0x04213c, 1);
  const car = addVehicle(g, P, 24, 1.8, -4.8, false, 0xf5b800, -1);
  anims.push((t) => {
    bus.position.x = ((t * 7.5 + 30) % 96) - 48;
    car.position.x = 48 - ((t * 10 + 18) % 96);
  });
  return g;
}

function buildSeguridad(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 130, 94);
  addBox(g, 114, 1.8, 76, P.asphalt, 0, 0.9, 0);
  addBox(g, 44, 18, 26, P.white, 0, 10.8, -14);
  addBox(g, 42, 10.5, 27, P.glass, 0, 11.4, -14);
  addBox(g, 46, 2.0, 28, P.navy, 0, 20.6, -14);
  addBox(g, 46.5, 0.7, 28.5, P.gold, 0, 22.0, -14);
  addCyl(g, 0.55, 1.0, 20, P.steel, 15, 31.0, -14, 8);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 10), P.blueLight);
  beacon.position.set(15, 41.5, -14);
  g.add(beacon);
  addBox(g, 13, 7.5, 13, P.white, -36, 5.5, 16);
  addBox(g, 14.5, 1.4, 14.5, P.teal, -36, 9.8, 16);
  const p1 = addVehicle(g, P, -14, 1.8, 16, false, 0x04213c, 1);
  const p2 = addVehicle(g, P, 20, 1.8, 25, false, 0x14b8c4, -1);
  anims.push((t) => {
    p1.position.x = ((t * 9 + 12) % 84) - 42;
    p2.position.x = 42 - ((t * 8 + 40) % 84);
    beacon.scale.setScalar(1 + Math.sin(t * 5) * 0.2);
  });
  [-44, 44].forEach((x) => addPalmTree(g, P, x, 1.8, -26, 0.95, anims));
  return g;
}

function buildSalud(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (6 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 128, 92);
  addBox(g, 112, 2.0, 78, P.concrete, 0, 1.0, 0);
  addBox(g, 56, 17, 32, P.white, 0, 10.5, -10);
  addBox(g, 54, 4.5, 33, P.windshield, 0, 13.5, -10);
  addBox(g, 54, 4.5, 33, P.windshield, 0, 6.8, -10);
  addBox(g, 58, 1.8, 34, P.teal, 0, 19.8, -10);
  addBox(g, 22, 4.2, 0.8, P.signSalud, 0, 22.8, 6.5);
  addBox(g, 6.5, 1.8, 1.0, P.redLight, -20, 23.0, 6.5);
  addBox(g, 1.8, 6.5, 1.0, P.redLight, -20, 23.0, 6.5);
  const amb = addVehicle(g, P, -16, 2.0, 22, false, 0xfaf7f2, 1);
  addBox(amb, 1.4, 0.35, 1.0, P.redLight, 0, 2.45, 0);
  [-42, 42].forEach((x) => { addPalmTree(g, P, x, 2.0, 22, 1.0, anims); addLamp(g, P, x - 8, 2.0, 14, 1); });
  addPerson(g, P, 10, 2.0, 16, 0x14b8c4);
  return g;
}

function buildParque(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (14 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 130, 96);
  addBox(g, 114, 2.0, 82, P.concrete, 0, 1.0, 0);
  addBox(g, 100, 0.6, 68, P.grass, 0, 2.3, 0);
  addBox(g, 102, 0.68, 9, P.concreteDark, 0, 2.34, 0);
  addBox(g, 9, 0.68, 70, P.concreteDark, 0, 2.34, 0);
  addCyl(g, 11, 11, 0.8, P.white, 0, 2.4, 0, 16);
  for (let a = 0; a < 6; a += 1) {
    const rad = (a / 6) * Math.PI * 2;
    addCyl(g, 0.4, 0.45, 7.5, P.navy, Math.cos(rad) * 8.2, 6.2, Math.sin(rad) * 8.2, 8);
  }
  addCyl(g, 0.8, 10.2, 3.6, P.gold, 0, 11.4, 0, 12);
  const carousel = new THREE.Group();
  carousel.position.set(-25, 2.8, 17);
  addCyl(carousel, 5.2, 5.2, 0.45, P.teal, 0, 0, 0, 14);
  addCyl(carousel, 0.4, 0.4, 3.6, P.gold, 0, 1.8, 0, 8);
  g.add(carousel);
  anims.push((t) => { carousel.rotation.y = t * 0.9; });
  addBox(g, 8.2, 4.4, 4.2, P.gold, -25, 4.8, -17);
  addBox(g, 9.2, 0.45, 0.45, P.red, 25, 7.4, 17);
  [[-36, -24], [36, -24], [-36, 24], [36, 24]].forEach(([tx, tz]) => {
    addPalmTree(g, P, tx, 2.6, tz, 1.0, anims);
    addLamp(g, P, tx * 0.72, 2.6, tz * 0.72, 1);
  });
  addPerson(g, P, -8, 2.7, 4, 0x0ea5e9);
  addPerson(g, P, 12, 2.7, -5, 0xf5b800);
  return g;
}

function buildMalecon(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-14 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 134, 88);
  addBox(g, 122, 1.2, 34, P.water, 0, 0.6, 22);
  addBox(g, 122, 3.2, 26, P.concrete, 0, 1.6, -6);
  addBox(g, 122, 0.5, 8, P.grass, 0, 3.3, -22);
  addBox(g, 120, 0.45, 0.45, P.gold, 0, 4.8, 6.4);
  for (let x = -52; x <= 52; x += 13) addCyl(g, 0.2, 0.2, 1.7, P.navy, x, 4.0, 6.4, 6);
  [-36, 0, 36].forEach((x) => {
    addBox(g, 6.2, 0.7, 1.8, P.wood, x, 3.6, -12);
    addPalmTree(g, P, x + 12, 3.4, -22, 1.05, anims);
    addLamp(g, P, x - 12, 3.2, 4.5, 1);
  });
  const foam = addBox(g, 114, 0.22, 3.2, P.foam, 0, 1.35, 8);
  anims.push((t) => { foam.position.z = 8 + Math.sin(t * 1.7) * 2.0; });
  addPerson(g, P, -10, 3.2, -3, 0x14b8c4);
  addPerson(g, P, 16, 3.2, -5, 0xf5b800);
  return g;
}

function buildLimpieza(P, anims) {
  const g = buildMalecon(P, anims);
  [-18, -10, -2].forEach((x, idx) => {
    const mat = idx === 0 ? P.greenLight : idx === 1 ? P.blueLight : P.gold;
    addBox(g, 4.8, 4.6, 4.2, mat, x, 5.5, -14);
  });
  const truck = addVehicle(g, P, 18, 3.2, -2, true, 0x14b8c4, 1);
  anims.push((t) => { truck.position.x = ((t * 6 + 24) % 88) - 44; });
  return g;
}

function buildPavilion(P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 126, 90);
  addBox(g, 110, 2.0, 76, P.concrete, 0, 1.0, 0);
  addBox(g, 98, 0.5, 64, P.grass, 0, 2.25, 0);
  addBox(g, 48, 13, 28, P.white, 0, 8.5, -8);
  addBox(g, 46, 5.5, 29, P.windshield, 0, 8.8, -8);
  addBox(g, 52, 1.6, 32, P.navy, 0, 15.8, -8);
  addBox(g, 52, 0.55, 32, P.gold, 0, 16.9, -8);
  addBox(g, 16, 1.2, 8, P.teal, -14, 2.6, 14, 0.14);
  [-38, 38].forEach((x) => { addPalmTree(g, P, x, 2.5, 18, 1.0, anims); addLamp(g, P, x - 8, 2.5, -20, 1); });
  addPerson(g, P, 4, 2.5, 14, 0xf5b800);
  addPerson(g, P, -8, 2.5, 16, 0x38bdf8);
  return g;
}

export function buildCoastalThreeItem(item, P, anims) {
  const kind = getStructureKind(item);
  let g;
  if (kind === 'salvataje') g = buildSalvataje(P, anims);
  else if (kind === 'transito') g = buildTransito(P, anims);
  else if (kind === 'seguridad') g = buildSeguridad(P, anims);
  else if (kind === 'salud') g = buildSalud(P, anims);
  else if (kind === 'parque') g = buildParque(P, anims);
  else if (kind === 'limpieza') g = buildLimpieza(P, anims);
  else if (kind === 'pavilion') g = buildPavilion(P, anims);
  else g = buildMalecon(P, anims);

  addStructureNameplate(g, item);
  return g;
}
