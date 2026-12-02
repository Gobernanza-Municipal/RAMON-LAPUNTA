import * as THREE from 'three';

/**
 * Origen calibrado a 0.05 m sobre 120 vértices viales reales de OpenStreetMap / TopoExport
 * para el distrito de La Punta, Callao.
 */
export const TOPO_ORIGIN_LNG = -77.1711178;
export const TOPO_ORIGIN_LAT = -12.0755573;

/**
 * Red vial vehicular real de La Punta (extraída y calibrada sobre OSM/TopoExport,
 * en metros locales respecto a TOPO_ORIGIN_LNG / TOPO_ORIGIN_LAT, eje Z hacia arriba).
 * Respeta el sentido real de tránsito (oneway) y la jerarquía vial (avenida vs jirón).
 */
export const CAR_STREETS = [
  {
    id: 'av-bolognesi',
    name: 'Av. Coronel Bolognesi',
    isAvenue: true,
    oneway: true,
    roadWidth: 7.0,
    sidewalkWidth: 1.6,
    pts: [
      [1419.4, 911.7], [1403.3, 910.2], [1382.3, 904.3], [1372.0, 899.9],
      [1355.3, 889.1], [1060.1, 645.3], [602.2, 271.0]
    ]
  },
  {
    id: 'av-grau',
    name: 'Av. Almirante Miguel Grau',
    isAvenue: true,
    oneway: true,
    roadWidth: 7.2,
    sidewalkWidth: 1.6,
    pts: [[669.5, 196.4], [744.8, 257.1], [1334.5, 739.5], [1448.0, 830.6]]
  },
  {
    id: 'jr-tarapaca',
    name: 'Jr. Tarapacá',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[1247.7, 538.5], [1245.4, 534.6], [810.1, 175.0]]
  },
  {
    id: 'jr-tovar',
    name: 'Jr. Tovar',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.2,
    sidewalkWidth: 1.3,
    pts: [[841.0, 136.4], [1132.2, 377.5], [1205.7, 436.6]]
  },
  {
    id: 'jr-saenz-pena',
    name: 'Jr. Sáenz Peña',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[910.1, 193.5], [686.8, 468.7], [622.9, 551.8]]
  },
  {
    id: 'jr-larco',
    name: 'Jr. Larco',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.8,
    sidewalkWidth: 1.4,
    pts: [[711.4, 595.8], [983.8, 255.0]]
  },
  {
    id: 'jr-arrieta',
    name: 'Jr. Arrieta',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[1058.0, 316.0], [799.8, 639.1]]
  },
  {
    id: 'jr-garcia-garcia',
    name: 'Jr. García y García',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[884.9, 683.0], [911.5, 652.0], [1132.2, 377.5]]
  },
  {
    id: 'jr-more',
    name: 'Jr. More',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.4,
    sidewalkWidth: 1.35,
    pts: [[1205.7, 436.6], [1203.9, 441.2], [979.8, 723.6]]
  },
  {
    id: 'jr-fanning',
    name: 'Jr. Comandante Fanning',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[531.5, 340.2], [546.0, 350.9], [617.4, 412.0], [686.8, 468.7], [762.1, 531.9], [911.5, 652.0]]
  },
  {
    id: 'jr-palacios',
    name: 'Jr. Palacios',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.4,
    sidewalkWidth: 1.35,
    pts: [[1074.7, 758.0], [1220.9, 575.1], [1247.7, 538.5]]
  },
  {
    id: 'jr-ferre',
    name: 'Jr. Ferré',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[1308.5, 618.8], [1163.7, 798.9]]
  },
  {
    id: 'malecon-pardo-vial',
    name: 'Malecón Pardo (tramo vehicular)',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.4,
    sidewalkWidth: 1.5,
    pts: [
      [669.5, 196.4], [664.7, 188.0], [665.1, 182.7], [667.4, 178.3],
      [691.6, 148.0], [705.5, 140.2], [798.3, 115.9], [809.8, 117.1],
      [819.0, 120.3], [841.0, 136.4]
    ]
  },
  {
    id: 'jr-medina',
    name: 'Jr. Medina',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[841.0, 136.4], [744.8, 257.1], [617.4, 412.0]]
  },
  {
    id: 'calle-medina-norte',
    name: 'Calle Medina',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.2,
    sidewalkWidth: 1.3,
    pts: [[610.0, 420.9], [546.1, 498.2]]
  },
  {
    id: 'jr-galvez',
    name: 'Jr. Gálvez',
    isAvenue: false,
    oneway: true,
    roadWidth: 5.6,
    sidewalkWidth: 1.4,
    pts: [[1410.9, 801.3], [1345.0, 881.0]]
  },
  {
    id: 'jr-elias-aguirre',
    name: 'Jr. Elías Aguirre',
    isAvenue: false,
    oneway: false,
    roadWidth: 5.4,
    sidewalkWidth: 1.35,
    pts: [[1271.1, 819.6], [1334.5, 739.5]]
  }
];

/**
 * Malecones y paseos peatonales reales de La Punta (solo peatones, sin autos).
 */
export const PEDESTRIAN_WALKWAYS = [
  {
    id: 'malecon-figueredo',
    name: 'Malecón Figueredo',
    width: 4.2,
    pts: [
      [1330.8, 899.3], [1248.3, 848.0], [1163.7, 798.9], [1079.9, 759.8],
      [979.8, 723.6], [884.9, 683.0], [799.8, 639.1], [606.2, 543.8], [531.3, 503.4]
    ]
  },
  {
    id: 'malecon-wiese',
    name: 'Malecón Wiese',
    width: 3.8,
    pts: [[1405.9, 797.2], [1427.1, 770.5], [1250.2, 543.7], [1247.7, 538.5]]
  },
  {
    id: 'union-malecones-paseo',
    name: 'Unión de Malecones',
    width: 3.6,
    pts: [
      [689.7, 140.7], [787.9, 112.4], [805.9, 111.8], [819.3, 116.3],
      [828.7, 121.7], [909.9, 188.7]
    ]
  },
  {
    id: 'malecon-cantolao-oeste',
    name: 'Paseo Costero Oeste',
    width: 3.6,
    pts: [[528.2, 526.3], [231.5, 398.8], [184.8, 364.9]]
  }
];

/**
 * Circuitos vehiculares conectados (aprovechando intersecciones reales) y vías principales.
 */
export const CONNECTED_CIRCUITS = [
  // Circuito completo costero-urbano en sentido real: Malecón Pardo -> Jr. Tovar -> Jr. More
  {
    id: 'circuito-sur-este',
    oneway: true,
    laneOffset: 0,
    pts: [
      [669.5, 196.4], [664.7, 188.0], [665.1, 182.7], [667.4, 178.3],
      [691.6, 148.0], [705.5, 140.2], [798.3, 115.9], [809.8, 117.1],
      [819.0, 120.3], [841.0, 136.4], [1132.2, 377.5], [1205.7, 436.6],
      [1203.9, 441.2], [979.8, 723.6]
    ]
  },
  // Circuito Palacios -> Tarapacá (sentido real único)
  {
    id: 'circuito-palacios-tarapaca',
    oneway: true,
    laneOffset: 0,
    pts: [[1074.7, 758.0], [1220.9, 575.1], [1247.7, 538.5], [1245.4, 534.6], [810.1, 175.0]]
  }
];

function makeFlatMat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
    metalness: 0.05,
    side: THREE.DoubleSide,
    ...extra
  });
}

function addOrientedBox(parent, len, wid, height, mat, cx, cy, z, angle) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, wid, height), mat);
  mesh.position.set(cx, cy, z);
  mesh.rotation.z = angle;
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.castShadow = height > 0.18;
  parent.add(mesh);
  return mesh;
}

/**
 * Construye la capa urbana 3D sobre el suelo (z = 0):
 * - Pistas asfaltadas oscuras con uniones redondeadas en intersecciones
 * - Veredas elevadas de concreto claro a ambos lados con sardinel
 * - Demarcación vial (líneas discontinuas centrales + cruces peatonales tipo cebra)
 * - Malecones peatonales adoquinados diferenciados visualmente de las pistas
 */
export function createCoastalStreetscape() {
  const root = new THREE.Group();
  root.name = 'la-punta-urban-streetscape';

  const asphaltMat = makeFlatMat(0x2d3748, { roughness: 0.92, metalness: 0.04 });
  const sidewalkMat = makeFlatMat(0xdce3ec, { roughness: 0.8, metalness: 0.04 });
  const curbMat = makeFlatMat(0x94a3b8, { roughness: 0.78, metalness: 0.08 });
  const promenadeMat = makeFlatMat(0xd6c7b2, { roughness: 0.84, metalness: 0.04 });
  const yellowLineMat = makeFlatMat(0xf5b800, { roughness: 0.55 });
  const whiteLineMat = makeFlatMat(0xf8fafc, { roughness: 0.55 });

  // 1. Pistas asfaltadas + veredas elevadas + líneas viales + pasos de cebra
  CAR_STREETS.forEach((st) => {
    const hw = st.roadWidth / 2;
    const sw = st.sidewalkWidth;
    const curbW = 0.24;
    const lineMat = st.oneway ? whiteLineMat : yellowLineMat;

    for (let i = 0; i < st.pts.length - 1; i += 1) {
      const [ax, ay] = st.pts[i];
      const [bx, by] = st.pts[i + 1];
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;

      const angle = Math.atan2(dy, dx);
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const cx = (ax + bx) / 2;
      const cy = (ay + by) / 2;

      // Pista asfaltada (z = 0.05..0.11)
      addOrientedBox(root, len + 0.6, st.roadWidth, 0.08, asphaltMat, cx, cy, 0.06, angle);

      // Veredas elevadas a ambos lados (z = 0.0..0.24) + borde sardinel
      const swCenterOffset = hw + sw / 2;
      const curbOffset = hw + curbW / 2;
      [-1, 1].forEach((side) => {
        // Recorte sutil en esquinas (2.2 m) para no invadir intersecciones perpendiculares
        const trimmedLen = Math.max(0, len - 4.4);
        if (trimmedLen > 3) {
          addOrientedBox(
            root,
            trimmedLen,
            sw,
            0.22,
            sidewalkMat,
            cx + nx * swCenterOffset * side,
            cy + ny * swCenterOffset * side,
            0.13,
            angle
          );
          addOrientedBox(
            root,
            trimmedLen,
            curbW,
            0.26,
            curbMat,
            cx + nx * curbOffset * side,
            cy + ny * curbOffset * side,
            0.15,
            angle
          );
        }
      });

      // Líneas centrales discontinuas
      const dashLen = 3.2;
      const dashGap = 4.6;
      const step = dashLen + dashGap;
      for (let d = 7.5; d < len - 7.5; d += step) {
        const px = ax + ux * (d + dashLen / 2);
        const py = ay + uy * (d + dashLen / 2);
        addOrientedBox(root, dashLen, 0.22, 0.03, lineMat, px, py, 0.115, angle);
      }

      // Cruces peatonales (cebras) cerca de extremos de tramos largos (> 55 m)
      if (len > 55) {
        [5.2, len - 5.2].forEach((cd) => {
          const baseX = ax + ux * cd;
          const baseY = ay + uy * cd;
          const stripeCount = st.isAvenue ? 5 : 4;
          const span = st.roadWidth - 1.1;
          for (let s = 0; s < stripeCount; s += 1) {
            const frac = stripeCount > 1 ? s / (stripeCount - 1) - 0.5 : 0;
            const lat = frac * span;
            addOrientedBox(
              root,
              2.3,
              0.52,
              0.03,
              whiteLineMat,
              baseX + nx * lat,
              baseY + ny * lat,
              0.12,
              angle
            );
          }
        });
      }
    }

    // Discos de asfalto en intersecciones/esquinas para remate limpio sin grietas
    st.pts.forEach(([px, py]) => {
      const cap = new THREE.Mesh(new THREE.CircleGeometry(hw + 0.15, 14), asphaltMat);
      cap.position.set(px, py, 0.102);
      cap.frustumCulled = false;
      cap.receiveShadow = true;
      root.add(cap);
    });
  });

  // 2. Malecones y paseos peatonales adoquinados (tono cálido costero, diferenciados de pistas)
  PEDESTRIAN_WALKWAYS.forEach((wk) => {
    for (let i = 0; i < wk.pts.length - 1; i += 1) {
      const [ax, ay] = wk.pts[i];
      const [bx, by] = wk.pts[i + 1];
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;
      const angle = Math.atan2(dy, dx);
      addOrientedBox(root, len + 0.4, wk.width, 0.2, promenadeMat, (ax + bx) / 2, (ay + by) / 2, 0.12, angle);
    }
  });

  return root;
}
