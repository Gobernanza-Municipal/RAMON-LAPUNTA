import L from 'leaflet';

function createPinIcon(marker, isSelected) {
  const prefix = marker.sectorCode ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:9999px;background:${marker.color || '#F5B800'};color:#04213C;font-size:10px;font-weight:900;">${marker.sectorCode}</span>` : '';
  const badge = marker.badgeText ?? marker.label;
  const bg = isSelected ? '#F5B800' : '#04213C';
  const fg = isSelected ? '#04213C' : '#FFFFFF';
  const ring = isSelected
    ? 'box-shadow:0 0 0 4px #FFFFFF,0 10px 24px rgba(4,33,60,0.55);transform:scale(1.1);'
    : 'box-shadow:0 4px 12px rgba(4,33,60,0.45);';
  const pulse = isSelected ? '<span class="leaflet-pin-pulse"></span>' : '';

  return L.divIcon({
    className: 'coastal-leaflet-pin',
    html: `<div style="position:relative;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;padding:5px 11px;border-radius:9999px;background:${bg};color:${fg};border:2px solid ${marker.color || '#F5B800'};font-weight:800;font-size:12px;font-family:'Plus Jakarta Sans',sans-serif;${ring}transition:transform .2s ease;">${pulse}${prefix}<span>${badge}</span></div>`,
    iconSize: [128, 34],
    iconAnchor: [64, 17]
  });
}

export function renderCoastalOverlays({
  overlayGroup,
  markers,
  selectedId,
  routeCoords,
  districtBoundary,
  sectors,
  showSectors = true,
  drawnPoints = [],
  onSelect
}) {
  overlayGroup.clearLayers();

  // 1. Perímetro distrital de La Punta en Google Maps
  if (showSectors && Array.isArray(districtBoundary) && districtBoundary.length >= 3) {
    L.polygon(districtBoundary, {
      color: '#F5B800',
      weight: 2.5,
      dashArray: '8, 6',
      fill: false,
      opacity: 0.9,
      interactive: false
    }).addTo(overlayGroup);
  }

  // 2. Polígonos de sectorización territorial de La Punta
  const sectorList = Array.isArray(sectors) && sectors.length > 0 ? sectors : markers;
  if (showSectors) {
    sectorList.forEach((sec) => {
      if (!Array.isArray(sec.polygon) || sec.polygon.length < 3) return;
      const isSelected = sec.id === selectedId;
      const isInteractiveSector = markers.some((m) => m.id === sec.id);

      const baseWeight = isSelected ? 3.5 : 2;
      const baseFillOpacity = isSelected ? 0.36 : 0.17;

      const poly = L.polygon(sec.polygon, {
        color: sec.color || '#F5B800',
        weight: baseWeight,
        fillColor: sec.color || '#14B8C4',
        fillOpacity: baseFillOpacity,
        opacity: isSelected ? 1 : 0.85
      }).addTo(overlayGroup);

      poly.bindTooltip(
        `<div class="font-bold">${sec.sectorCode ? `${sec.sectorCode} · ` : ''}${sec.label}</div><div class="text-[10px] opacity-85">${sec.sector || ''}</div>`,
        {
          sticky: true,
          direction: 'top',
          className: 'coastal-sector-tooltip'
        }
      );

      poly.on('mouseover', () => {
        poly.setStyle({ weight: 3.5, fillOpacity: Math.min(0.45, baseFillOpacity + 0.14) });
      });
      poly.on('mouseout', () => {
        poly.setStyle({ weight: baseWeight, fillOpacity: baseFillOpacity });
      });

      if (isInteractiveSector) {
        poly.on('click', () => onSelect?.(sec.id));
      }
    });
  }

  // 3. Ruta costera (Unión de Malecones)
  if (Array.isArray(routeCoords) && routeCoords.length > 1) {
    L.polyline(routeCoords, { color: '#F5B800', weight: 9, opacity: 0.35 }).addTo(overlayGroup);
    L.polyline(routeCoords, {
      color: '#FDE047',
      weight: 3.5,
      dashArray: '8, 6',
      opacity: 0.95
    }).addTo(overlayGroup);
  }

  // 4. Pines interactivos sobre Google Maps
  markers.forEach((item) => {
    const isSelected = item.id === selectedId;
    const pin = L.marker(item.coords, {
      icon: createPinIcon(item, isSelected),
      zIndexOffset: isSelected ? 500 : 100
    }).addTo(overlayGroup);

    pin.on('click', () => onSelect?.(item.id));
  });
}

export function renderDrawnPoints(drawGroup, drawnPoints = []) {
  if (!drawGroup) return;
  drawGroup.clearLayers();
  if (!Array.isArray(drawnPoints) || drawnPoints.length === 0) return;

  if (drawnPoints.length >= 2) {
    L.polyline(drawnPoints, {
      color: '#22D3EE',
      weight: 3.5,
      opacity: 0.95,
      interactive: false
    }).addTo(drawGroup);
  }

  if (drawnPoints.length >= 3) {
    L.polyline([drawnPoints[drawnPoints.length - 1], drawnPoints[0]], {
      color: '#22D3EE',
      weight: 2,
      dashArray: '5, 5',
      opacity: 0.7,
      interactive: false
    }).addTo(drawGroup);
  }

  drawnPoints.forEach((pt, idx) => {
    L.marker(pt, {
      interactive: false,
      zIndexOffset: 700,
      icon: L.divIcon({
        className: 'coastal-leaflet-pin',
        html: `<div style="display:flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:9999px;background:#22D3EE;color:#04213C;border:2px solid #04213C;font-size:10px;font-weight:900;box-shadow:0 2px 6px rgba(0,0,0,0.45);">${idx + 1}</div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      })
    }).addTo(drawGroup);
  });
}
