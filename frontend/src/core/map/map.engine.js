import { Map as MapLibreMap, NavigationControl, Marker, LngLatBounds } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { getMapStyle } from './map.tiles.js';
import {
  buildBoundariesGeoJSON,
  buildRouteGeoJSON,
  buildDrawnGeoJSON,
  buildMarkers3DHitboxGeoJSON,
  createCoastalPinElement
} from './map.layers.js';
import { createCoastalThreeLayer } from './three/threeLayer.js';

export function createCoastalMap(
  container,
  { center, zoom = 15.2, initialLayer = 'roads', initial3D = true, onMapClick } = {}
) {
  let layerMode = initialLayer;
  let fellBack = false;
  let styleReady = false;
  let is3D = Boolean(initial3D);
  let showNames = true;
  let showTopo = true;
  let showLiving = true;
  let orbitRaf = null;
  let threeLayer = null;
  let lastOverlayArgs = null;
  let lastDrawnPoints = [];
  const pinMarkers = [];
  const drawMarkers = [];

  const map = new MapLibreMap({
    container,
    center: [center[1], center[0]],
    zoom,
    minZoom: 13,
    maxZoom: 20,
    pitch: is3D ? 56 : 0,
    bearing: is3D ? -16 : 0,
    maxPitch: 75,
    antialias: true,
    trackResize: true,
    style: getMapStyle(layerMode, false)
  });

  map.addControl(new NavigationControl({ visualizePitch: true }), 'top-left');

  map.on('error', () => {
    if (!styleReady && !fellBack) {
      fellBack = true;
      map.setStyle(getMapStyle(layerMode, true));
    }
  });

  map.on('click', (e) => {
    onMapClick?.({ lat: e.lngLat.lat, lng: e.lngLat.lng });
  });

  const sync3DVisibility = () => {
    const vis = is3D ? 'visible' : 'none';
    if (map.getLayer('coastal-3d-hitbox')) map.setLayoutProperty('coastal-3d-hitbox', 'visibility', vis);
    if (map.getLayer('coastal-three-pbr')) map.setLayoutProperty('coastal-three-pbr', 'visibility', vis);
  };

  const ensureSourcesAndLayers = () => {
    if (!map.getSource('coastal-boundaries-src')) {
      map.addSource('coastal-boundaries-src', { type: 'geojson', data: buildBoundariesGeoJSON([]) });
      map.addLayer({
        id: 'coastal-boundaries-fill',
        type: 'fill',
        source: 'coastal-boundaries-src',
        paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.1 }
      });
      map.addLayer({
        id: 'coastal-boundaries-casing',
        type: 'line',
        source: 'coastal-boundaries-src',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#04213C', 'line-width': 5.5, 'line-opacity': 0.85 }
      });
      map.addLayer({
        id: 'coastal-boundaries-line',
        type: 'line',
        source: 'coastal-boundaries-src',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': ['get', 'color'], 'line-width': 3, 'line-dasharray': [4, 2.5], 'line-opacity': 1 }
      });
    }

    if (!map.getSource('coastal-route-src')) {
      map.addSource('coastal-route-src', { type: 'geojson', data: buildRouteGeoJSON(null) });
      map.addLayer({
        id: 'coastal-route-glow',
        type: 'line',
        source: 'coastal-route-src',
        paint: { 'line-color': '#F5B800', 'line-width': 9, 'line-opacity': 0.35 }
      });
      map.addLayer({
        id: 'coastal-route-dash',
        type: 'line',
        source: 'coastal-route-src',
        paint: { 'line-color': '#FDE047', 'line-width': 3.5, 'line-dasharray': [3, 2], 'line-opacity': 0.98 }
      });
    }

    if (!map.getSource('coastal-drawn-src')) {
      map.addSource('coastal-drawn-src', { type: 'geojson', data: buildDrawnGeoJSON([]) });
      map.addLayer({
        id: 'coastal-drawn-line',
        type: 'line',
        source: 'coastal-drawn-src',
        paint: {
          'line-color': '#22D3EE',
          'line-width': ['case', ['==', ['get', 'kind'], 'close'], 2, 3.5],
          'line-opacity': ['case', ['==', ['get', 'kind'], 'close'], 0.7, 0.95]
        }
      });
    }

    if (!map.getSource('coastal-3d-hitbox-src')) {
      map.addSource('coastal-3d-hitbox-src', { type: 'geojson', data: buildMarkers3DHitboxGeoJSON([]) });
      map.addLayer({
        id: 'coastal-3d-hitbox',
        type: 'fill-extrusion',
        source: 'coastal-3d-hitbox-src',
        paint: {
          'fill-extrusion-color': ['get', 'color'],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': ['get', 'base'],
          'fill-extrusion-opacity': 0.01
        }
      });
    }

    if (!threeLayer) {
      threeLayer = createCoastalThreeLayer(lastOverlayArgs?.markers || []);
    }
    if (!map.getLayer('coastal-three-pbr')) {
      map.addLayer(threeLayer);
    }
    threeLayer.setNamesVisible(showNames);
    threeLayer.setTopoVisible(showTopo);
    threeLayer.setLivingVisible(showLiving);
    sync3DVisibility();
  };

  map.on('click', 'coastal-3d-hitbox', (e) => {
    const id = e.features?.[0]?.properties?.markerId;
    if (!id || !lastOverlayArgs?.onSelect) return;
    const match = (lastOverlayArgs.markers || []).find((m) => String(m.id) === String(id));
    if (match) lastOverlayArgs.onSelect(match.id);
  });

  map.on('mouseenter', 'coastal-3d-hitbox', () => { map.getCanvas().style.cursor = 'pointer'; });
  map.on('mouseleave', 'coastal-3d-hitbox', () => { map.getCanvas().style.cursor = ''; });

  const syncOverlays = (args) => {
    lastOverlayArgs = args;
    if (!styleReady && map.isStyleLoaded()) styleReady = true;
    if (!styleReady) return;
    ensureSourcesAndLayers();

    const { markers = [], selectedId, routeCoords, boundaries = [], showBoundaries = true, onSelect } = args;

    map.getSource('coastal-boundaries-src')?.setData(buildBoundariesGeoJSON(showBoundaries ? boundaries : []));
    map.getSource('coastal-route-src')?.setData(buildRouteGeoJSON(routeCoords));
    map.getSource('coastal-3d-hitbox-src')?.setData(buildMarkers3DHitboxGeoJSON(markers));
    threeLayer?.setItems(markers);

    while (pinMarkers.length) pinMarkers.pop().remove();
    markers.forEach((item) => {
      if (!Array.isArray(item.coords) || item.coords.length < 2) return;
      const isSelected = String(item.id) === String(selectedId);
      const el = createCoastalPinElement(item, isSelected);
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelect?.(item.id);
      });
      const mk = new Marker({ element: el, anchor: 'bottom' })
        .setLngLat([item.coords[1], item.coords[0]])
        .addTo(map);
      pinMarkers.push(mk);
    });
    sync3DVisibility();
    map.triggerRepaint();
  };

  const syncDrawnPoints = (drawnPoints = []) => {
    lastDrawnPoints = drawnPoints;
    if (styleReady && map.getSource('coastal-drawn-src')) {
      map.getSource('coastal-drawn-src').setData(buildDrawnGeoJSON(drawnPoints));
    }
    while (drawMarkers.length) drawMarkers.pop().remove();
    drawnPoints.forEach(([lat, lng], idx) => {
      const el = document.createElement('div');
      el.className = 'coastal-draw-pin';
      el.textContent = String(idx + 1);
      drawMarkers.push(new Marker({ element: el, anchor: 'center' }).setLngLat([lng, lat]).addTo(map));
    });
  };

  map.on('style.load', () => {
    styleReady = true;
    ensureSourcesAndLayers();
    if (lastOverlayArgs) syncOverlays(lastOverlayArgs);
    if (lastDrawnPoints.length) syncDrawnPoints(lastDrawnPoints);
  });

  const stopOrbit = () => {
    if (orbitRaf) {
      cancelAnimationFrame(orbitRaf);
      orbitRaf = null;
    }
  };

  const toggleOrbit = () => {
    if (orbitRaf) {
      stopOrbit();
      return false;
    }
    const step = () => {
      map.rotateTo((map.getBearing() + 0.35) % 360, { duration: 0 });
      orbitRaf = requestAnimationFrame(step);
    };
    orbitRaf = requestAnimationFrame(step);
    return true;
  };

  const set3D = (next) => {
    stopOrbit();
    is3D = Boolean(next);
    sync3DVisibility();
    map.easeTo({ pitch: is3D ? 56 : 0, bearing: is3D ? -16 : 0, duration: 650 });
    return is3D;
  };

  const setNamesVisible = (vis) => {
    showNames = Boolean(vis);
    map.getContainer().classList.toggle('hide-coastal-names', !showNames);
    threeLayer?.setNamesVisible(showNames);
    map.triggerRepaint();
    return showNames;
  };

  const setTopoVisible = (vis) => {
    const next = Boolean(vis);
    showTopo = next;
    if (next && !is3D) {
      is3D = true;
      sync3DVisibility();
      map.easeTo({ pitch: 56, bearing: -16, duration: 650 });
    }
    threeLayer?.setTopoVisible(next);
    map.triggerRepaint();
    return next;
  };

  const setLivingVisible = (vis) => {
    const next = Boolean(vis);
    showLiving = next;
    if (next && !is3D) {
      is3D = true;
      sync3DVisibility();
      map.easeTo({ pitch: 56, bearing: -16, duration: 650 });
    }
    threeLayer?.setLivingVisible(next);
    map.triggerRepaint();
    return next;
  };

  const setLayerMode = (nextMode) => {
    if (nextMode === layerMode) return;
    layerMode = nextMode;
    fellBack = false;
    styleReady = false;
    map.setStyle(getMapStyle(layerMode, false));
  };

  const flyToMarker = (marker) => {
    if (!marker?.coords) return;
    stopOrbit();
    map.flyTo({
      center: [marker.coords[1], marker.coords[0]],
      zoom: is3D ? 16.8 : 16.4,
      pitch: is3D ? 62 : 0,
      bearing: is3D ? -18 : 0,
      duration: 850,
      essential: true
    });
  };

  const fitBoundaries = (boundaries = []) => {
    stopOrbit();
    const bounds = new LngLatBounds();
    let count = 0;
    boundaries.forEach((entry) => {
      const coords = Array.isArray(entry?.coords) ? entry.coords : entry;
      if (!Array.isArray(coords)) return;
      coords.forEach(([lat, lng]) => {
        bounds.extend([lng, lat]);
        count += 1;
      });
    });
    if (!count) return;
    map.fitBounds(bounds, {
      padding: { top: 44, bottom: 54, left: 32, right: 32 },
      maxZoom: 15.8,
      pitch: is3D ? 54 : 0,
      bearing: is3D ? -16 : 0,
      duration: 800
    });
  };

  const destroy = () => {
    stopOrbit();
    while (pinMarkers.length) pinMarkers.pop().remove();
    while (drawMarkers.length) drawMarkers.pop().remove();
    map.remove();
  };

  return {
    map,
    syncOverlays,
    syncDrawnPoints,
    setLayerMode,
    set3D,
    setTopoVisible,
    setLivingVisible,
    toggleOrbit,
    stopOrbit,
    setNamesVisible,
    flyToMarker,
    fitBoundaries,
    resize: () => map.resize(),
    destroy
  };
}
