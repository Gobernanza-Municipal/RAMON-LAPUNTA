import * as THREE from 'three';
import {
  CAR_STREETS,
  CONNECTED_CIRCUITS,
  PEDESTRIAN_WALKWAYS
} from './urbanNetwork.js';

/**
 * Corredores marítimos verificados en aguas abiertas (>80 m fuera de costa).
 */
const BOAT_ROUTES = [
  {
    kind: 'sailboat',
    speed: 7.5,
    phase: 0.1,
    pts: [[260, 860], [540, 990], [880, 1130], [1220, 1240]]
  },
  {
    kind: 'rescue',
    speed: 13.5,
    phase: 0.55,
    pts: [[140, 770], [420, 910], [720, 1050], [1040, 1170]]
  },
  {
    kind: 'sailboat',
    speed: 8.2,
    phase: 0.25,
    pts: [[220, -110], [520, -125], [850, -135], [1180, -10]]
  },
  {
    kind: 'rescue',
    speed: 14.0,
    phase: 0.72,
    pts: [[120, -65], [400, -80], [700, -75], [960, -40]]
  },
  {
    kind: 'sailboat',
    speed: 7.0,
    phase: 0.4,
    pts: [[-150, 210], [-160, 420], [-95, 620], [70, 735]]
  }
];

/**
 * Bandadas de gaviotas y pelícanos sobrevolando el litoral y la Poza de la Arenilla.
 */
const BIRD_FLOCKS = [
  { cx: 740, cy: 700, rx: 250, ry: 115, alt: 46, speed: 0.24, count: 4, figure8: false, rot: 0.42 },
  { cx: 1150, cy: 420, rx: 220, ry: 135, alt: 42, speed: 0.27, count: 5, figure8: true, rot: 0.35 },
  { cx: 310, cy: 290, rx: 200, ry: 130, alt: 52, speed: 0.22, count: 4, figure8: false, rot: -0.2 },
  { cx: 830, cy: 410, rx: 280, ry: 120, alt: 58, speed: 0.19, count: 3, figure8: true, rot: 0.55 }
];

/**
 * Flota vehicular calibrada a escala real sobre pistas de La Punta.
 * Respeta calles de un solo sentido (oneway) y carriles derechos en doble sentido.
 */
const VEHICLE_SPECS = [
  // Av. Coronel Bolognesi (1 sentido ingreso oeste · 2 carriles holgados en 7.0 m)
  { streetId: 'av-bolognesi', kind: 'bus', color: 0x04213c, speed: 12.5, phase: 0.05, lane: 1.55 },
  { streetId: 'av-bolognesi', kind: 'car', color: 0xef4444, speed: 16.5, phase: 0.27, lane: -1.55 },
  { streetId: 'av-bolognesi', kind: 'patrol', color: 0xf8fafc, speed: 15.0, phase: 0.52, lane: 1.55 },
  { streetId: 'av-bolognesi', kind: 'car', color: 0xf5b800, speed: 17.0, phase: 0.78, lane: -1.55 },

  // Av. Almirante Miguel Grau (1 sentido salida este · 2 carriles holgados en 7.2 m)
  { streetId: 'av-grau', kind: 'bus', color: 0x0d5e8c, speed: 12.0, phase: 0.12, lane: 1.6 },
  { streetId: 'av-grau', kind: 'car', color: 0xf8fafc, speed: 17.5, phase: 0.38, lane: -1.6 },
  { streetId: 'av-grau', kind: 'car', color: 0x0ea5e9, speed: 16.0, phase: 0.64, lane: 1.6 },
  { streetId: 'av-grau', kind: 'car', color: 0xf97316, speed: 18.0, phase: 0.88, lane: -1.6 },

  // Circuito conectado Malecón Pardo vehicular -> Jr. Tovar -> Jr. More (1 sentido)
  { circuitId: 'circuito-sur-este', kind: 'patrol', color: 0xf8fafc, speed: 13.5, phase: 0.08, lane: 0 },
  { circuitId: 'circuito-sur-este', kind: 'car', color: 0x14b8c4, speed: 14.5, phase: 0.42, lane: 0 },
  { circuitId: 'circuito-sur-este', kind: 'car', color: 0xe2e8f0, speed: 15.0, phase: 0.76, lane: 0 },

  // Circuito conectado Jr. Palacios -> Jr. Tarapacá (1 sentido)
  { circuitId: 'circuito-palacios-tarapaca', kind: 'car', color: 0xef4444, speed: 14.0, phase: 0.18, lane: 0 },
  { circuitId: 'circuito-palacios-tarapaca', kind: 'car', color: 0xf5b800, speed: 15.0, phase: 0.65, lane: 0 },

  // Jirones de 1 sentido (centrados en pista de 5.6 m)
  { streetId: 'jr-saenz-pena', kind: 'patrol', color: 0xf8fafc, speed: 13.0, phase: 0.25, lane: 0 },
  { streetId: 'jr-saenz-pena', kind: 'car', color: 0x3b82f6, speed: 14.0, phase: 0.75, lane: 0 },
  { streetId: 'jr-arrieta', kind: 'car', color: 0xf8fafc, speed: 13.5, phase: 0.35, lane: 0 },

  // Jirones de doble sentido (carril derecho exacto: 1.25 m < 2.8 m semiancho)
  { streetId: 'jr-larco', kind: 'car', color: 0x22c55e, speed: 13.0, phase: 0.15, dir: 1, lane: 1.25 },
  { streetId: 'jr-larco', kind: 'car', color: 0xf5b800, speed: 14.0, phase: 0.62, dir: -1, lane: 1.25 },
  { streetId: 'jr-garcia-garcia', kind: 'car', color: 0x0ea5e9, speed: 13.5, phase: 0.28, dir: 1, lane: 1.25 },
  { streetId: 'jr-garcia-garcia', kind: 'car', color: 0xf8fafc, speed: 12.5, phase: 0.78, dir: -1, lane: 1.25 },
  { streetId: 'jr-fanning', kind: 'car', color: 0xef4444, speed: 13.0, phase: 0.2, dir: 1, lane: 1.25 },
  { streetId: 'jr-fanning', kind: 'car', color: 0x64748b, speed: 13.5, phase: 0.7, dir: -1, lane: 1.25 },
  { streetId: 'jr-medina', kind: 'car', color: 0x14b8c4, speed: 12.5, phase: 0.4, dir: 1, lane: 1.25 },
  { streetId: 'jr-ferre', kind: 'car', color: 0xf97316, speed: 12.5, phase: 0.55, dir: -1, lane: 1.25 }
];

const PEDESTRIAN_COLORS = [
  0xef4444, 0x0ea5e9, 0xf5b800, 0x14b8c4, 0xf97316, 0x22c55e, 0xa855f7, 0xec4899
];

function buildPolylineMetrics(points) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    const ax = points[i][0];
    const ay = points[i][1];
    const bx = points[i + 1][0];
    const by = points[i + 1][1];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy);
    if (len < 0.01) continue;
    segs.push({
      ax,
      ay,
      dx,
      dy,
      len,
      ux: dx / len,
      uy: dy / len,
      start: total,
      end: total + len
    });
    total += len;
  }
  return { segs, total };
}

function samplePolyline(metric, dist, reversed, laneOffset, out) {
  const clamped = Math.max(0, Math.min(metric.total, dist));
  const target = reversed ? metric.total - clamped : clamped;
  const { segs } = metric;
  let seg = segs[segs.length - 1];
  for (let i = 0; i < segs.length; i += 1) {
    if (target <= segs[i].end || i === segs.length - 1) {
      seg = segs[i];
      break;
    }
  }
  const localT = seg.len > 0 ? (target - seg.start) / seg.len : 0;
  const vx = reversed ? -seg.ux : seg.ux;
  const vy = reversed ? -seg.uy : seg.uy;
  // Normal derecha en coordenadas (X este, Y norte)
  const rnx = vy;
  const rny = -vx;
  out.x = seg.ax + seg.dx * localT + rnx * laneOffset;
  out.y = seg.ay + seg.dy * localT + rny * laneOffset;
  out.angle = Math.atan2(vy, vx);
}

function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.45,
    metalness: 0.25,
    side: THREE.DoubleSide,
    ...opts
  });
}

function prepMesh(mesh) {
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Vehículo 3D a escala urbana real para encajar limpiamente dentro de cada carril asfaltado
 * sin invadir las veredas ni fachadas de casas.
 */
function createRoadVehicleMesh(kind, colorHex, shared) {
  const g = new THREE.Group();
  const isBus = kind === 'bus';
  const isPatrol = kind === 'patrol';
  const len = isBus ? 9.4 : isPatrol ? 5.0 : 4.6;
  const wid = isBus ? 2.42 : isPatrol ? 2.02 : 1.92;
  const bodyMat = makeMat(colorHex, { roughness: 0.25, metalness: 0.48 });

  // Sombra suave bajo el vehículo sobre el asfalto
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(len + 1.1, wid + 0.8),
    shared.shadowMat
  );
  shadow.position.set(0, 0, 0.04);
  shadow.frustumCulled = false;
  g.add(shadow);

  if (isBus) {
    const lower = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(len, wid, 2.3), bodyMat));
    lower.position.set(0, 0, 1.55);
    g.add(lower);

    const stripe = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(len + 0.05, wid + 0.06, 0.36), shared.goldMat));
    stripe.position.set(0, 0, 1.05);
    g.add(stripe);

    const glass = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(len - 0.8, wid + 0.08, 0.85), shared.glassMat));
    glass.position.set(0.15, 0, 2.05);
    g.add(glass);

    const ac = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.35, 0.36), shared.whiteMat));
    ac.position.set(-0.6, 0, 2.86);
    g.add(ac);
  } else {
    const chassis = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(len, wid, 0.86), bodyMat));
    chassis.position.set(0, 0, 0.78);
    g.add(chassis);

    const cabin = prepMesh(
      new THREE.Mesh(
        new THREE.BoxGeometry(len * 0.54, wid - 0.22, 0.74),
        isPatrol ? shared.navyMat : bodyMat
      )
    );
    cabin.position.set(-0.22, 0, 1.52);
    g.add(cabin);

    const glass = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(len * 0.57, wid - 0.16, 0.54), shared.glassMat));
    glass.position.set(-0.2, 0, 1.52);
    g.add(glass);
  }

  // Faros delanteros (+X) y luces traseras (-X)
  const headL = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.16, wid - 0.45, 0.26), shared.headlightMat));
  headL.position.set(len / 2 + 0.04, 0, 0.82);
  g.add(headL);

  const tailL = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.16, wid - 0.45, 0.24), shared.taillightMat));
  tailL.position.set(-len / 2 - 0.04, 0, 0.84);
  g.add(tailL);

  // 4 ruedas apoyadas en el asfalto
  const wx = isBus ? 2.95 : 1.42;
  const wy = wid / 2 - 0.06;
  [-wx, wx].forEach((px) => {
    [-wy, wy].forEach((py) => {
      const wheel = prepMesh(new THREE.Mesh(shared.wheelGeo, shared.tireMat));
      wheel.position.set(px, py, 0.38);
      g.add(wheel);
    });
  });

  // Circulina bicolor en patrulleros de Serenazgo
  let beaconBlue = null;
  let beaconRed = null;
  if (isPatrol) {
    const bar = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.15, 0.14), shared.steelMat));
    bar.position.set(-0.2, 0, 1.96);
    g.add(bar);

    beaconBlue = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.28), shared.beaconBlueMat.clone()));
    beaconBlue.position.set(-0.2, 0.3, 2.14);
    g.add(beaconBlue);

    beaconRed = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.28), shared.beaconRedMat.clone()));
    beaconRed.position.set(-0.2, -0.3, 2.14);
    g.add(beaconRed);
  }

  return { group: g, beaconBlue, beaconRed };
}

/**
 * Peatón 3D estilizado que camina por veredas y malecones peatonales (separado de las pistas).
 */
function createPedestrianMesh(shirtColor, shared) {
  const g = new THREE.Group();
  const shirtMat = makeMat(shirtColor, { roughness: 0.65, metalness: 0.05 });

  const legs = prepMesh(new THREE.Mesh(shared.pedLegsGeo, shared.navyMat));
  legs.rotation.x = Math.PI / 2;
  legs.position.set(0, 0, 0.55);
  g.add(legs);

  const torso = prepMesh(new THREE.Mesh(shared.pedTorsoGeo, shirtMat));
  torso.rotation.x = Math.PI / 2;
  torso.position.set(0, 0, 1.4);
  g.add(torso);

  const head = prepMesh(new THREE.Mesh(shared.pedHeadGeo, shared.skinMat));
  head.position.set(0, 0, 2.18);
  g.add(head);

  return g;
}

function createBirdMesh(scale, shared) {
  const g = new THREE.Group();

  const body = prepMesh(new THREE.Mesh(shared.birdBodyGeo, shared.birdWhiteMat));
  body.rotation.z = -Math.PI / 2;
  g.add(body);

  const beak = prepMesh(new THREE.Mesh(shared.birdBeakGeo, shared.goldMat));
  beak.rotation.z = -Math.PI / 2;
  beak.position.set(2.35, 0, 0.05);
  g.add(beak);

  const tail = prepMesh(new THREE.Mesh(shared.birdTailGeo, shared.birdTipMat));
  tail.position.set(-2.2, 0, 0.08);
  g.add(tail);

  const leftWing = new THREE.Group();
  const lwInner = prepMesh(new THREE.Mesh(shared.wingInnerGeo, shared.birdWhiteMat));
  lwInner.position.set(0.15, 1.9, 0);
  const lwTip = prepMesh(new THREE.Mesh(shared.wingTipGeo, shared.birdTipMat));
  lwTip.position.set(-0.2, 4.35, -0.05);
  lwTip.rotation.z = 0.22;
  leftWing.add(lwInner, lwTip);
  g.add(leftWing);

  const rightWing = new THREE.Group();
  const rwInner = prepMesh(new THREE.Mesh(shared.wingInnerGeo, shared.birdWhiteMat));
  rwInner.position.set(0.15, -1.9, 0);
  const rwTip = prepMesh(new THREE.Mesh(shared.wingTipGeo, shared.birdTipMat));
  rwTip.position.set(-0.2, -4.35, -0.05);
  rwTip.rotation.z = -0.22;
  rightWing.add(rwInner, rwTip);
  g.add(rightWing);

  g.scale.setScalar(scale);
  return { group: g, leftWing, rightWing };
}

function createBoatMesh(kind, shared) {
  const g = new THREE.Group();
  const isRescue = kind === 'rescue';

  const wake = new THREE.Mesh(new THREE.PlaneGeometry(24, 6.2), shared.wakeMat);
  wake.position.set(-16, 0, 0.14);
  wake.frustumCulled = false;
  g.add(wake);

  const hullLen = isRescue ? 13.5 : 16.0;
  const hullWid = isRescue ? 4.8 : 5.4;
  const hull = prepMesh(
    new THREE.Mesh(
      new THREE.BoxGeometry(hullLen, hullWid, 2.2),
      isRescue ? shared.rescueRedMat : shared.whiteMat
    )
  );
  hull.position.set(0, 0, 1.2);
  g.add(hull);

  const bow = prepMesh(
    new THREE.Mesh(
      new THREE.ConeGeometry(hullWid * 0.56, 5.2, 4),
      isRescue ? shared.rescueRedMat : shared.whiteMat
    )
  );
  bow.rotation.z = -Math.PI / 2;
  bow.rotation.x = Math.PI / 4;
  bow.position.set(hullLen / 2 + 2.1, 0, 1.2);
  g.add(bow);

  const cabin = prepMesh(
    new THREE.Mesh(
      new THREE.BoxGeometry(isRescue ? 5.8 : 6.2, hullWid * 0.68, 2.4),
      isRescue ? shared.whiteMat : shared.navyMat
    )
  );
  cabin.position.set(-1.2, 0, 3.2);
  g.add(cabin);

  if (isRescue) {
    const stripe = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(hullLen + 0.1, hullWid + 0.12, 0.55), shared.goldMat));
    stripe.position.set(0, 0, 1.8);
    g.add(stripe);
    const beacon = prepMesh(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.7), shared.beaconBlueMat));
    beacon.position.set(-1.2, 0, 4.7);
    g.add(beacon);
  } else {
    const mast = prepMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 16.5, 8), shared.steelMat));
    mast.rotation.x = Math.PI / 2;
    mast.position.set(1.2, 0, 10.2);
    g.add(mast);

    const sailShape = new THREE.Shape();
    sailShape.moveTo(0, 0);
    sailShape.lineTo(-9.2, 0.8);
    sailShape.lineTo(0, 13.5);
    sailShape.closePath();
    const sailGeo = new THREE.ShapeGeometry(sailShape);
    const sail = prepMesh(new THREE.Mesh(sailGeo, shared.sailMat));
    sail.rotation.x = Math.PI / 2;
    sail.position.set(1.0, 0, 4.2);
    g.add(sail);
  }

  return { group: g, wake };
}

export function createCoastalLivingWorld() {
  const root = new THREE.Group();
  root.name = 'la-punta-living-world';

  const shared = {
    shadowMat: new THREE.MeshBasicMaterial({
      color: 0x041426,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    wakeMat: new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    navyMat: makeMat(0x04213c, { roughness: 0.3, metalness: 0.5 }),
    whiteMat: makeMat(0xf8fafc, { roughness: 0.4, metalness: 0.1 }),
    goldMat: makeMat(0xf5b800, { roughness: 0.25, metalness: 0.7 }),
    steelMat: makeMat(0x64748b, { roughness: 0.3, metalness: 0.8 }),
    tireMat: makeMat(0x1e293b, { roughness: 0.9, metalness: 0.05 }),
    glassMat: makeMat(0x0f172a, { roughness: 0.1, metalness: 0.8 }),
    skinMat: makeMat(0xfde68a, { roughness: 0.6, metalness: 0.02 }),
    headlightMat: makeMat(0xfef08a, { emissive: 0xfde047, emissiveIntensity: 1.4, roughness: 0.2 }),
    taillightMat: makeMat(0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.3, roughness: 0.2 }),
    beaconBlueMat: makeMat(0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.8, roughness: 0.15 }),
    beaconRedMat: makeMat(0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.8, roughness: 0.15 }),
    rescueRedMat: makeMat(0xdc2626, { roughness: 0.3, metalness: 0.35 }),
    sailMat: makeMat(0xfffbeb, { roughness: 0.55, metalness: 0.05 }),
    birdWhiteMat: makeMat(0xfafaf9, { roughness: 0.5, metalness: 0.04 }),
    birdTipMat: makeMat(0x334155, { roughness: 0.65, metalness: 0.08 }),
    wheelGeo: new THREE.CylinderGeometry(0.38, 0.38, 0.34, 8),
    pedLegsGeo: new THREE.CylinderGeometry(0.28, 0.24, 1.05, 6),
    pedTorsoGeo: new THREE.CylinderGeometry(0.36, 0.3, 1.0, 7),
    pedHeadGeo: new THREE.SphereGeometry(0.34, 8, 8),
    birdBodyGeo: new THREE.ConeGeometry(0.65, 3.8, 6),
    birdBeakGeo: new THREE.ConeGeometry(0.24, 1.15, 5),
    birdTailGeo: new THREE.BoxGeometry(1.1, 1.25, 0.14),
    wingInnerGeo: new THREE.BoxGeometry(1.4, 3.6, 0.16),
    wingTipGeo: new THREE.BoxGeometry(0.95, 2.4, 0.13)
  };

  // Índices de rutas calibradas
  const streetById = new Map();
  CAR_STREETS.forEach((st) => {
    streetById.set(st.id, { ...st, metric: buildPolylineMetrics(st.pts) });
  });
  const circuitById = new Map();
  CONNECTED_CIRCUITS.forEach((c) => {
    circuitById.set(c.id, { ...c, metric: buildPolylineMetrics(c.pts) });
  });

  // 1. Vehículos circulando estrictamente sobre las pistas asfaltadas calibradas
  const vehicles = [];
  VEHICLE_SPECS.forEach((spec, idx) => {
    const target = spec.circuitId ? circuitById.get(spec.circuitId) : streetById.get(spec.streetId);
    if (!target || target.metric.total <= 0) return;
    const { group, beaconBlue, beaconRed } = createRoadVehicleMesh(spec.kind, spec.color, shared);
    root.add(group);
    vehicles.push({
      metric: target.metric,
      oneway: Boolean(target.oneway),
      group,
      beaconBlue,
      beaconRed,
      speed: spec.speed,
      phase: spec.phase,
      startDir: spec.dir || 1,
      laneOffset: spec.lane ?? 0,
      id: idx
    });
  });

  // 2. Peatones caminando sobre malecones peatonales y veredas de avenidas
  const pedestrians = [];
  const walkwayMetrics = PEDESTRIAN_WALKWAYS.map((wk) => ({
    metric: buildPolylineMetrics(wk.pts),
    laneRange: wk.width * 0.25,
    baseZ: 0.24
  }));
  // 12 peatones en malecones peatonales
  for (let i = 0; i < 12; i += 1) {
    const wk = walkwayMetrics[i % walkwayMetrics.length];
    const color = PEDESTRIAN_COLORS[i % PEDESTRIAN_COLORS.length];
    const group = createPedestrianMesh(color, shared);
    root.add(group);
    pedestrians.push({
      metric: wk.metric,
      group,
      speed: 1.7 + (i % 4) * 0.25,
      phase: (i * 0.19) % 1,
      laneOffset: (i % 2 === 0 ? 1 : -1) * wk.laneRange,
      baseZ: wk.baseZ,
      id: i
    });
  }
  // 8 peatones caminando sobre las veredas laterales de Av. Bolognesi y Av. Miguel Grau
  ['av-bolognesi', 'av-grau'].forEach((sid, sIdx) => {
    const st = streetById.get(sid);
    if (!st) return;
    const swOffset = st.roadWidth / 2 + st.sidewalkWidth / 2;
    for (let k = 0; k < 4; k += 1) {
      const idx = 12 + sIdx * 4 + k;
      const group = createPedestrianMesh(PEDESTRIAN_COLORS[idx % PEDESTRIAN_COLORS.length], shared);
      root.add(group);
      pedestrians.push({
        metric: st.metric,
        group,
        speed: 1.6 + (k % 3) * 0.25,
        phase: (k * 0.24 + sIdx * 0.13) % 1,
        laneOffset: (k % 2 === 0 ? 1 : -1) * swOffset,
        baseZ: 0.26,
        id: idx
      });
    }
  });

  // 3. Aves marinas (gaviotas y pelícanos) sobrevolando el litoral
  const birds = [];
  BIRD_FLOCKS.forEach((flock, fIdx) => {
    const cosR = Math.cos(flock.rot);
    const sinR = Math.sin(flock.rot);
    for (let i = 0; i < flock.count; i += 1) {
      const scale = 0.85 + ((i * 37 + fIdx * 13) % 10) * 0.04;
      const { group, leftWing, rightWing } = createBirdMesh(scale, shared);
      root.add(group);
      birds.push({
        group,
        leftWing,
        rightWing,
        cx: flock.cx + (i - flock.count / 2) * 14,
        cy: flock.cy + (i % 2 ? 10 : -10),
        rx: flock.rx + (i % 3) * 16,
        ry: flock.ry + ((i + 1) % 3) * 12,
        alt: flock.alt + (i % 3) * 4.5,
        speed: flock.speed * (0.92 + (i % 4) * 0.05),
        phase: (i / flock.count) * Math.PI * 2 + fIdx * 1.1,
        figure8: flock.figure8,
        cosR,
        sinR,
        flapSpeed: 5.4 + (i % 4) * 0.65,
        flapPhase: i * 1.3 + fIdx * 0.7
      });
    }
  });

  // 4. Embarcaciones y lanchas de salvataje en aguas abiertas
  const boats = BOAT_ROUTES.map((cfg, idx) => {
    const metric = buildPolylineMetrics(cfg.pts);
    const { group, wake } = createBoatMesh(cfg.kind, shared);
    root.add(group);
    return {
      metric,
      group,
      wake,
      speed: cfg.speed,
      phase: cfg.phase,
      id: idx
    };
  });

  const sampleOut = { x: 0, y: 0, angle: 0 };

  const update = (t) => {
    // 1. Vehículos en pista (z = 0.11 sobre el asfalto)
    for (let i = 0; i < vehicles.length; i += 1) {
      const v = vehicles[i];
      if (v.oneway) {
        const dist = (t * v.speed + v.phase * v.metric.total) % v.metric.total;
        samplePolyline(v.metric, dist, false, v.laneOffset, sampleOut);
      } else {
        const roundTrip = v.metric.total * 2;
        const raw = (t * v.speed + v.phase * roundTrip) % roundTrip;
        const goingBack = raw > v.metric.total;
        const dist = goingBack ? raw - v.metric.total : raw;
        const reversed = v.startDir < 0 ? !goingBack : goingBack;
        samplePolyline(v.metric, dist, reversed, v.laneOffset, sampleOut);
      }

      v.group.position.set(sampleOut.x, sampleOut.y, 0.11);
      v.group.rotation.z = sampleOut.angle;

      if (v.beaconBlue && v.beaconRed) {
        const pulse = Math.sin(t * 11 + v.id) > 0;
        v.beaconBlue.material.emissiveIntensity = pulse ? 2.6 : 0.25;
        v.beaconRed.material.emissiveIntensity = pulse ? 0.25 : 2.6;
      }
    }

    // 2. Peatones caminando en veredas y malecones
    for (let i = 0; i < pedestrians.length; i += 1) {
      const p = pedestrians[i];
      const roundTrip = p.metric.total * 2;
      if (roundTrip <= 0) continue;
      const raw = (t * p.speed + p.phase * roundTrip) % roundTrip;
      const goingBack = raw > p.metric.total;
      const dist = goingBack ? raw - p.metric.total : raw;
      samplePolyline(p.metric, dist, goingBack, p.laneOffset, sampleOut);

      const stepBob = Math.abs(Math.sin(t * 6.2 + p.id)) * 0.14;
      p.group.position.set(sampleOut.x, sampleOut.y, p.baseZ + stepBob);
      p.group.rotation.z = sampleOut.angle;
    }

    // 3. Bandadas de aves costeras
    for (let i = 0; i < birds.length; i += 1) {
      const b = birds[i];
      const theta = t * b.speed + b.phase;
      const lx = Math.cos(theta) * b.rx;
      const ly = b.figure8 ? Math.sin(theta * 2) * b.ry * 0.65 : Math.sin(theta) * b.ry;
      const dlx = -Math.sin(theta) * b.rx * b.speed;
      const dly = b.figure8
        ? Math.cos(theta * 2) * b.ry * 1.3 * b.speed
        : Math.cos(theta) * b.ry * b.speed;

      const wx = b.cx + lx * b.cosR - ly * b.sinR;
      const wy = b.cy + lx * b.sinR + ly * b.cosR;
      const vx = dlx * b.cosR - dly * b.sinR;
      const vy = dlx * b.sinR + dly * b.cosR;

      const glideFactor = 0.45 + 0.55 * Math.max(0, Math.sin(t * 0.65 + b.flapPhase));
      const flap = Math.sin(t * b.flapSpeed + b.flapPhase) * 0.56 * glideFactor;
      const bob = Math.sin(t * 1.6 + b.phase) * 2.1;

      b.group.position.set(wx, wy, b.alt + bob);
      b.group.rotation.set(0.14 * Math.sin(theta), 0, Math.atan2(vy, vx));
      b.leftWing.rotation.x = flap;
      b.rightWing.rotation.x = -flap;
    }

    // 4. Embarcaciones frente al litoral
    for (let i = 0; i < boats.length; i += 1) {
      const bt = boats[i];
      const roundTrip = bt.metric.total * 2;
      if (roundTrip <= 0) continue;
      const raw = (t * bt.speed + bt.phase * roundTrip) % roundTrip;
      const goingBack = raw > bt.metric.total;
      const dist = goingBack ? raw - bt.metric.total : raw;
      samplePolyline(bt.metric, dist, goingBack, 0, sampleOut);

      bt.group.position.set(sampleOut.x, sampleOut.y, 0.18 + Math.sin(t * 2.1 + bt.id) * 0.25);
      bt.group.rotation.set(
        Math.sin(t * 1.7 + bt.id) * 0.045,
        Math.cos(t * 1.4 + bt.id) * 0.025,
        sampleOut.angle
      );
      bt.wake.scale.x = 0.88 + Math.sin(t * 3.0 + bt.id) * 0.14;
    }
  };

  update(0);

  return { group: root, update };
}

