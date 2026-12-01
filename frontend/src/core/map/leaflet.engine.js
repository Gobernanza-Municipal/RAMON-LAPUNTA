import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const LEAFLET_TILE_LAYERS = {
  hybrid: {
    url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      subdomains: ['0', '1', '2', '3'],
      maxNativeZoom: 19,
      maxZoom: 21,
      attribution: '© Google Maps · La Punta, Callao'
    },
    fallbackOptions: {
      maxNativeZoom: 19,
      maxZoom: 21,
      attribution: '© Esri World Imagery · La Punta, Callao'
    }
  },
  roads: {
    url: 'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      subdomains: ['0', '1', '2', '3'],
      maxNativeZoom: 19,
      maxZoom: 21,
      attribution: '© Google Maps · La Punta, Callao'
    },
    fallbackOptions: {
      subdomains: ['a', 'b', 'c'],
      maxNativeZoom: 19,
      maxZoom: 21,
      attribution: '© OpenStreetMap · La Punta, Callao'
    }
  }
};

function attachTileLayerWithFallback(map, layerKey) {
  const config = LEAFLET_TILE_LAYERS[layerKey] || LEAFLET_TILE_LAYERS.roads;
  let errorCount = 0;
  let switched = false;
  let activeLayer = L.tileLayer(config.url, config.options).addTo(map);

  activeLayer.on('tileerror', () => {
    errorCount += 1;
    if (!switched && errorCount >= 3) {
      switched = true;
      map.removeLayer(activeLayer);
      activeLayer = L.tileLayer(config.fallbackUrl, config.fallbackOptions).addTo(map);
    }
  });

  return activeLayer;
}

export function createLeafletCoastalMap(container, { center, zoom = 15, initialLayer = 'roads' }) {
  const map = L.map(container, {
    center,
    zoom,
    minZoom: 13,
    maxZoom: 21,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    zoomControl: true,
    scrollWheelZoom: true
  });

  const tileLayer = attachTileLayerWithFallback(map, initialLayer);
  const overlayGroup = L.layerGroup().addTo(map);
  const drawGroup = L.layerGroup().addTo(map);

  return { map, tileLayer, overlayGroup, drawGroup };
}

export function switchLeafletTileLayer(map, currentTileLayer, layerKey) {
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }
  return attachTileLayerWithFallback(map, layerKey);
}

export function destroyLeafletCoastalMap(instance) {
  if (!instance?.map) return;
  instance.overlayGroup?.clearLayers();
  instance.drawGroup?.clearLayers();
  instance.map.off();
  instance.map.remove();
}
