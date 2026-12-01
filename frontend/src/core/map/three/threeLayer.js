import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MercatorCoordinate } from 'maplibre-gl';
import { createCoastalPalette } from './parts.js';
import { buildCoastalThreeItem } from './structures.js';
import { createCoastalSkyEnvironment } from './textures.js';

const MODEL_SCALE = 0.58;
const TOPO_ORIGIN_LNG = -77.17068;
const TOPO_ORIGIN_LAT = -12.07558;
const HIDDEN_TOPO_PREFIXES = ['TPX_Ground', 'TPX_Waterways', 'TPX_Contours', 'TPX_Roads'];

function isHiddenTopoNode(obj) {
  let cur = obj;
  while (cur) {
    if (cur.name && HIDDEN_TOPO_PREFIXES.some((p) => cur.name.startsWith(p))) {
      return true;
    }
    cur = cur.parent;
  }
  return false;
}

export function createCoastalThreeLayer(initialItems = [], { initialTopo = true } = {}) {
  let mapRef = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let palette = null;
  let items3D = [];
  let anims = [];
  let pendingItems = initialItems;
  let topoGroup = null;
  let topoMatrix = null;
  let topoVisible = Boolean(initialTopo);
  let lastW = 0;
  let lastH = 0;
  let namesVisible = true;
  const startMs = performance.now();
  const rotX = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2);

  const loadTopoModel = () => {
    const loader = new GLTFLoader();
    loader.load(
      '/models/la-punta-topoexport.glb',
      (gltf) => {
        if (!scene) return;
        const root = gltf.scene;
        root.traverse((obj) => {
          if (isHiddenTopoNode(obj)) {
            obj.visible = false;
            return;
          }
          if (obj.isMesh) {
            obj.frustumCulled = false;
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.material) {
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach((m) => {
                m.side = THREE.DoubleSide;
                if (typeof m.roughness === 'number') m.roughness = Math.max(0.55, m.roughness);
              });
            }
          }
        });

        const m = MercatorCoordinate.fromLngLat([TOPO_ORIGIN_LNG, TOPO_ORIGIN_LAT], 0);
        const s = m.meterInMercatorCoordinateUnits();
        topoMatrix = new THREE.Matrix4()
          .makeTranslation(m.x, m.y, m.z)
          .scale(new THREE.Vector3(s, -s, s));

        root.visible = false;
        scene.add(root);
        topoGroup = root;
        mapRef?.triggerRepaint();
      },
      undefined,
      () => {
        // Ignore if GLB fails to load
      }
    );
  };

  const populate = (items) => {
    if (!scene || !palette) {
      pendingItems = items;
      return;
    }
    items3D.forEach((it) => scene.remove(it.group));
    items3D = [];
    anims = [];

    items.forEach((item) => {
      if (!Array.isArray(item.coords) || item.coords.length < 2) return;
      const [lat, lng] = item.coords;
      const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
      const s = m.meterInMercatorCoordinateUnits() * MODEL_SCALE;
      const group = buildCoastalThreeItem(item, palette, anims);

      const catchPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(180, 150),
        new THREE.ShadowMaterial({ opacity: 0.42 })
      );
      catchPlane.rotation.x = -Math.PI / 2;
      catchPlane.position.y = 0.06;
      catchPlane.receiveShadow = true;
      group.add(catchPlane);

      group.traverse((obj) => {
        if (obj.isMesh) obj.frustumCulled = false;
        if (obj.name === 'obra-nameplate') obj.visible = namesVisible;
      });
      group.visible = false;
      scene.add(group);

      const modelMatrix = new THREE.Matrix4()
        .makeTranslation(m.x, m.y, m.z)
        .scale(new THREE.Vector3(s, s, s))
        .multiply(rotX);

      items3D.push({ group, modelMatrix, lng, lat });
    });
    mapRef?.triggerRepaint();
  };

  return {
    id: 'coastal-three-pbr',
    type: 'custom',
    renderingMode: '3d',

    onAdd(map, gl) {
      mapRef = map;
      camera = new THREE.Camera();
      scene = new THREE.Scene();
      palette = createCoastalPalette();

      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0c4a6e, 1.45));
      const sun = new THREE.DirectionalLight(0xfff5db, 3.0);
      sun.position.set(130, 210, 110);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.bias = -0.0004;
      sun.shadow.normalBias = 0.28;
      Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 140, bottom: -140, near: 20, far: 520 });
      scene.add(sun, sun.target);

      const fill = new THREE.DirectionalLight(0x7dd3fc, 0.95);
      fill.position.set(-120, 110, -100);
      const rim = new THREE.DirectionalLight(0xfde68a, 0.72);
      rim.position.set(0, 95, -150);
      scene.add(fill, rim);

      renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
      renderer.autoClear = false;
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      scene.environment = createCoastalSkyEnvironment(renderer);

      populate(pendingItems);
      loadTopoModel();
    },

    render(gl, options) {
      if (!renderer || !scene || !camera) return;
      const rawMatrix = options?.defaultProjectionData?.mainMatrix ?? options?.modelViewProjectionMatrix ?? options;
      if (!rawMatrix) return;

      const t = (performance.now() - startMs) / 1000;
      if (palette?.waterTex) palette.waterTex.offset.y = -(t * 0.24) % 1;
      for (let i = 0; i < anims.length; i += 1) anims[i](t);

      const bw = gl.drawingBufferWidth;
      const bh = gl.drawingBufferHeight;
      if (bw !== lastW || bh !== lastH) {
        lastW = bw;
        lastH = bh;
        renderer.setSize(bw, bh, false);
      }
      renderer.setViewport(0, 0, bw, bh);

      const mapMat = new THREE.Matrix4().fromArray(rawMatrix);
      const bounds = mapRef.getBounds();
      const pad = 0.02;

      // 1. Render TopoExport glTF 3D buildings & trees of La Punta
      if (topoGroup && topoMatrix && topoVisible) {
        topoGroup.visible = true;
        camera.projectionMatrix.copy(mapMat).multiply(topoMatrix);
        camera.matrixWorldInverse.identity();
        renderer.resetState();
        renderer.render(scene, camera);
        topoGroup.visible = false;
      }

      // 2. Render each obra's custom 3D PBR structure + nameplate
      for (let i = 0; i < items3D.length; i += 1) {
        const it = items3D[i];
        if (
          it.lng < bounds.getWest() - pad || it.lng > bounds.getEast() + pad ||
          it.lat < bounds.getSouth() - pad || it.lat > bounds.getNorth() + pad
        ) continue;
        it.group.visible = true;
        camera.projectionMatrix.copy(mapMat).multiply(it.modelMatrix);
        camera.matrixWorldInverse.identity();
        renderer.resetState();
        renderer.render(scene, camera);
        it.group.visible = false;
      }

      if (anims.length && mapRef.getZoom() >= 14.2) mapRef.triggerRepaint();
    },

    setItems: populate,
    setTopoVisible(vis) {
      topoVisible = Boolean(vis);
      mapRef?.triggerRepaint();
      return topoVisible;
    },
    setNamesVisible(vis) {
      namesVisible = Boolean(vis);
      items3D.forEach((it) => {
        it.group.traverse((obj) => {
          if (obj.name === 'obra-nameplate') obj.visible = namesVisible;
        });
      });
      mapRef?.triggerRepaint();
    },
    onRemove() {
      renderer?.dispose();
      renderer = null;
      scene = null;
      topoGroup = null;
      items3D = [];
      anims = [];
    }
  };
}
