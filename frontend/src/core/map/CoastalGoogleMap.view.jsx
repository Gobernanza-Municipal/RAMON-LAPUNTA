import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, ExternalLink, Grid2x2, Layers } from 'lucide-react';
import { LA_PUNTA_CENTER, LA_PUNTA_DISTRICT_BOUNDARY } from '@ramon-lapunta/shared';
import { createCoastalMap, destroyCoastalMap, switchGoogleTileLayer } from './map.engine.js';
import { renderCoastalOverlays } from './map.layers.js';

export function CoastalGoogleMapView({
  markers,
  selectedId,
  onSelect,
  sectors = null,
  routeCoords = null,
  heightClass = 'h-[360px] sm:h-[420px]'
}) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const [layerMode, setLayerMode] = useState('hybrid');
  const [showSectors, setShowSectors] = useState(true);

  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];
  const legendSectors = (Array.isArray(sectors) && sectors.length > 0 ? sectors : markers).filter(
    (s) => Array.isArray(s.polygon) && s.polygon.length >= 3
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const instance = createCoastalMap(el, {
      center: LA_PUNTA_CENTER,
      zoom: 15,
      initialLayer: 'hybrid'
    });
    instanceRef.current = instance;

    const refreshSize = () => {
      instance.map.invalidateSize({ animate: false });
    };

    const timer = setTimeout(refreshSize, 220);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(refreshSize);
      resizeObserver.observe(el);
    }

    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            refreshSize();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(el);
    }

    return () => {
      clearTimeout(timer);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      destroyCoastalMap(instance);
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.tileLayer = switchGoogleTileLayer(inst.map, inst.tileLayer, layerMode);
  }, [layerMode]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    renderCoastalOverlays({
      overlayGroup: inst.overlayGroup,
      markers,
      selectedId,
      sectors,
      routeCoords,
      districtBoundary: LA_PUNTA_DISTRICT_BOUNDARY,
      showSectors,
      onSelect
    });

    if (selectedMarker?.coords) {
      inst.map.flyTo(selectedMarker.coords, 16, { duration: 0.65 });
    }
  }, [markers, selectedId, sectors, routeCoords, showSectors, onSelect, selectedMarker]);

  const handleRecenter = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.map.fitBounds(LA_PUNTA_DISTRICT_BOUNDARY, { padding: [26, 26], maxZoom: 16 });
  };

  const gmapsUrl = selectedMarker?.coords
    ? `https://www.google.com/maps/search/?api=1&query=${selectedMarker.coords[0]},${selectedMarker.coords[1]}`
    : `https://www.google.com/maps/search/?api=1&query=${LA_PUNTA_CENTER[0]},${LA_PUNTA_CENTER[1]}`;

  return (
    <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl">
      <div
        ref={containerRef}
        aria-label="Mapa sectorizado de Google Maps del distrito de La Punta"
        className={`w-full flex-1 ${heightClass} z-0`}
      />

      <div className="absolute right-3 top-3 z-[400] flex flex-wrap items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => setShowSectors((prev) => !prev)}
          aria-pressed={showSectors}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showSectors
              ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sectores</span>
        </button>

        <div className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
          <Layers className="ml-1.5 h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setLayerMode('hybrid')}
            className={`rounded-full px-2.5 py-1 transition ${
              layerMode === 'hybrid' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'
            }`}
          >
            Satélite
          </button>
          <button
            type="button"
            onClick={() => setLayerMode('roads')}
            className={`rounded-full px-2.5 py-1 transition ${
              layerMode === 'roads' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'
            }`}
          >
            Mapa
          </button>
        </div>
      </div>

      {showSectors && legendSectors.length > 0 && (
        <div
          aria-label="Leyenda de sectores de La Punta"
          className="absolute bottom-14 left-3 z-[400] hidden max-w-[235px] rounded-xl border border-white/20 bg-[#04213C]/90 p-2.5 text-[10px] text-white shadow-lg backdrop-blur-md sm:block"
        >
          <p className="mb-1.5 font-extrabold uppercase tracking-wider text-[#F5B800]">
            Sectores · La Punta
          </p>
          <ul className="space-y-1">
            {legendSectors.map((sec) => {
              const isSelectable = markers.some((m) => m.id === sec.id);
              const isActive = sec.id === selectedId;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    disabled={!isSelectable}
                    onClick={() => isSelectable && onSelect?.(sec.id)}
                    className={`flex w-full items-center gap-1.5 rounded-md px-1.5 py-0.5 text-left transition ${
                      isActive
                        ? 'bg-white/15 font-extrabold text-white'
                        : isSelectable
                          ? 'text-white/85 hover:bg-white/10'
                          : 'cursor-default text-white/80'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: sec.color || '#F5B800' }}
                      className="h-2.5 w-2.5 shrink-0 rounded-sm ring-1 ring-white/50"
                    />
                    <span className="truncate">
                      {sec.sectorCode ? `${sec.sectorCode} · ` : ''}
                      {sec.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleRecenter}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#04213C]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur-sm transition hover:bg-[#0D5E8C]"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
          <span>Ver toda La Punta</span>
        </button>

        <a
          href={gmapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold text-[#04213C] shadow-md transition hover:bg-[#F5B800]"
        >
          <span>Abrir en Google Maps</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
