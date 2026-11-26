import L from 'leaflet';

function createPinIcon(marker, isSelected) {
  const badge = marker.badgeText ?? marker.label;
  const bg = isSelected ? '#F5B800' : '#04213C';
  const fg = isSelected ? '#04213C' : '#FFFFFF';
  const ring = isSelected ? 'box-shadow:0 0 0 4px #FFFFFF,0 8px 20px rgba(4,33,60,0.45);transform:scale(1.12);' : 'box-shadow:0 4px 12px rgba(4,33,60,0.4);';
  const pulse = isSelected ? '<span class="leaflet-pin-pulse"></span>' : '';

  return L.divIcon({
    className: 'coastal-leaflet-pin',
    html: `<div style="position:relative;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:6px 12px;border-radius:9999px;background:${bg};color:${fg};border:2px solid ${marker.color || '#F5B800'};font-weight:800;font-size:12px;font-family:'Plus Jakarta Sans',sans-serif;${ring}transition:transform .2s ease;">${pulse}<span>${badge}</span></div>`,
    iconSize: [110, 34],
    iconAnchor: [55, 17]
  });
}

export function renderCoastalOverlays({ overlayGroup, markers, selectedId, routeCoords, onSelect }) {
  overlayGroup.clearLayers();

  if (Array.isArray(routeCoords) && routeCoords.length > 1) {
    L.polyline(routeCoords, { color: '#F5B800', weight: 9, opacity: 0.35 }).addTo(overlayGroup);
    L.polyline(routeCoords, {
      color: '#FDE047',
      weight: 3.5,
      dashArray: '8, 6',
      opacity: 0.95
    }).addTo(overlayGroup);
  }

  markers.forEach((item) => {
    const isSelected = item.id === selectedId;

    if (Array.isArray(item.polygon) && item.polygon.length >= 3) {
      const poly = L.polygon(item.polygon, {
        color: item.color || '#F5B800',
        weight: isSelected ? 3 : 1.5,
        fillColor: item.color || '#14B8C4',
        fillOpacity: isSelected ? 0.32 : 0.14
      }).addTo(overlayGroup);
      poly.on('click', () => onSelect?.(item.id));
    }

    const pin = L.marker(item.coords, {
      icon: createPinIcon(item, isSelected),
      zIndexOffset: isSelected ? 500 : 100
    }).addTo(overlayGroup);

    pin.on('click', () => onSelect?.(item.id));
  });
}
