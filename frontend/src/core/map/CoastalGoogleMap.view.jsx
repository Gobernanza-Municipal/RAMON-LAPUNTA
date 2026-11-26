import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, ExternalLink, Layers } from 'lucide-react';
import { LA_PUNTA_CENTER } from '@ramon-lapunta/shared';
import { createCoastalMap, destroyCoastalMap, switchGoogleTileLayer } from './map.engine.js';
import { renderCoastalOverlays } from './map.layers.js';

export function CoastalGoogleMapView({
  markers,
  selectedId,
  onSelect,
  routeCoords = null,
  heightClass = 'h-[360px] sm:h-[420px]'
}) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const [layerMode, setLayerMode] = useState('hybrid');

  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];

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
      routeCoords,
      onSelect
    });

    if (selectedMarker?.coords) {
      inst.map.flyTo(selectedMarker.coords, 16, { duration: 0.65 });
    }
  }, [markers, selectedId, routeCoords, onSelect, selectedMarker]);

  const handleRecenter = () => {
    instanceRef.current?.map.flyTo(LA_PUNTA_CENTER, 15, { duration: 0.6 });
  };

  const gmapsUrl = selectedMarker?.coords
    ? `https://www.google.com/maps/search/?api=1&query=${selectedMarker.coords[0]},${selectedMarker.coords[1]}`
    : `https://www.google.com/maps/search/?api=1&query=${LA_PUNTA_CENTER[0]},${LA_PUNTA_CENTER[1]}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl">
      <div
        ref={containerRef}
        aria-label="Mapa georreferenciado de Google Maps del distrito de La Punta"
        className={`w-full ${heightClass} z-0`}
      />

      <div className="absolute right-3 top-3 z-[400] flex items-center gap-1.5 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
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

      <div className="absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={handleRecenter}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#04213C]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur-sm hover:bg-[#0D5E8C]"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
          <span>Ver toda La Punta</span>
        </button>

        <a
          href={gmapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold text-[#04213C] shadow-md hover:bg-[#F5B800]"
        >
          <span>Abrir en Google Maps</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
