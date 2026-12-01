export function toClosedLngLatRing(latLngCoords = []) {
  if (!Array.isArray(latLngCoords) || latLngCoords.length < 3) return null;
  const ring = latLngCoords.map(([lat, lng]) => [lng, lat]);
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([first[0], first[1]]);
  }
  return ring;
}

export function buildBoundariesGeoJSON(boundaries = []) {
  const features = [];
  boundaries.forEach((entry, idx) => {
    const coords = Array.isArray(entry?.coords) ? entry.coords : entry;
    const ring = toClosedLngLatRing(coords);
    if (!ring) return;
    features.push({
      type: 'Feature',
      id: entry?.id || `boundary-${idx}`,
      properties: {
        id: entry?.id || `boundary-${idx}`,
        label: entry?.label || (idx === 0 ? 'Distrito de La Punta' : 'Poza de la Arenilla'),
        color: entry?.color || (idx === 0 ? '#F5B800' : '#14B8C4')
      },
      geometry: {
        type: 'Polygon',
        coordinates: [ring]
      }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function buildRouteGeoJSON(routeCoords = null) {
  if (!Array.isArray(routeCoords) || routeCoords.length < 2) {
    return { type: 'FeatureCollection', features: [] };
  }
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: routeCoords.map(([lat, lng]) => [lng, lat])
        }
      }
    ]
  };
}

export function buildDrawnGeoJSON(drawnPoints = []) {
  const features = [];
  if (drawnPoints.length >= 2) {
    features.push({
      type: 'Feature',
      properties: { kind: 'path' },
      geometry: {
        type: 'LineString',
        coordinates: drawnPoints.map(([lat, lng]) => [lng, lat])
      }
    });
  }
  if (drawnPoints.length >= 3) {
    const first = drawnPoints[0];
    const last = drawnPoints[drawnPoints.length - 1];
    features.push({
      type: 'Feature',
      properties: { kind: 'close' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [last[1], last[0]],
          [first[1], first[0]]
        ]
      }
    });
  }
  return { type: 'FeatureCollection', features };
}

function toLocalLngLat(lat, lng, dx, dy) {
  const mLat = 1 / 111320;
  const mLng = 1 / (111320 * Math.cos((lat * Math.PI) / 180));
  return [lng + dx * mLng, lat + dy * mLat];
}

export function buildMarkers3DHitboxGeoJSON(markers = []) {
  const features = [];
  markers.forEach((m) => {
    if (!Array.isArray(m.coords) || m.coords.length < 2) return;
    const [lat, lng] = m.coords;
    const hw = 34;
    const hd = 27;
    const ring = [
      [-hw, -hd],
      [hw, -hd],
      [hw, hd],
      [-hw, hd],
      [-hw, -hd]
    ].map(([x, y]) => toLocalLngLat(lat, lng, x, y));

    features.push({
      type: 'Feature',
      properties: {
        markerId: String(m.id),
        base: 0,
        height: 24,
        color: m.color || '#F5B800'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [ring]
      }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function createCoastalPinElement(marker, isSelected) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `coastal-pin3d${isSelected ? ' is-active' : ''}`;
  btn.style.setProperty('--pin-c', marker.color || '#F5B800');
  btn.setAttribute('aria-label', marker.name || marker.label || 'Obra en La Punta');

  const prefix = marker.sectorCode
    ? `<span class="coastal-pin3d-code">${marker.sectorCode}</span>`
    : `<span class="coastal-pin3d-code">${marker.id}</span>`;
  const title = marker.name ?? marker.label ?? '';

  btn.innerHTML = `<span class="coastal-pin3d-card">${prefix}<span class="coastal-pin3d-text">${title}</span></span><span class="coastal-pin3d-stem"></span><span class="coastal-pin3d-dot"></span>`;
  return btn;
}
