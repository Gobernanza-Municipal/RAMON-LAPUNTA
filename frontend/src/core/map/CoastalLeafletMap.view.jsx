import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Check,
  Copy,
  Crosshair,
  Grid2x2,
  Layers,
  Map as MapIcon,
  PenTool,
  Redo2,
  Trash2,
  Undo2,
  X
} from 'lucide-react';
import {
  LA_PUNTA_ARENILLA_BOUNDARY,
  LA_PUNTA_CENTER,
  LA_PUNTA_DISTRICT_BOUNDARY
} from '@ramon-lapunta/shared';
import {
  createLeafletCoastalMap,
  destroyLeafletCoastalMap,
  switchLeafletTileLayer
} from './leaflet.engine.js';
import { renderLeafletDrawnPoints, renderLeafletOverlays } from './leaflet.layers.js';

const DISTRICT_BOUNDARIES = [
  {
    id: 'la-punta',
    label: 'Distrito de La Punta',
    color: '#F5B800',
    fillOpacity: 0.08,
    coords: LA_PUNTA_DISTRICT_BOUNDARY
  },
  {
    id: 'poza-arenilla',
    label: 'Poza de la Arenilla',
    color: '#F5B800',
    fillOpacity: 0.08,
    coords: LA_PUNTA_ARENILLA_BOUNDARY
  }
];

const ALL_BOUNDARY_COORDS = [
  ...LA_PUNTA_DISTRICT_BOUNDARY,
  ...LA_PUNTA_ARENILLA_BOUNDARY
];

export function CoastalLeafletMapView({
  markers,
  selectedId,
  onSelect,
  routeCoords = null,
  heightClass = 'h-full min-h-[380px]',
  onSwitchEngine
}) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const prevSelectedIdRef = useRef(selectedId);
  const isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    if (containerRef.current) {
      containerRef.current.style.cursor = isDrawing ? 'crosshair' : '';
    }
  }, [isDrawing]);

  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const instance = createLeafletCoastalMap(el, {
      center: LA_PUNTA_CENTER,
      zoom: 15,
      initialLayer: 'roads'
    });
    instanceRef.current = instance;

    if (ALL_BOUNDARY_COORDS.length >= 3) {
      instance.map.fitBounds(ALL_BOUNDARY_COORDS, { padding: [14, 14], maxZoom: 16 });
    }

    const handleMapClick = (e) => {
      if (!isDrawingRef.current) return;
      const lat = Number(e.latlng.lat.toFixed(6));
      const lng = Number(e.latlng.lng.toFixed(6));
      setDrawnPoints((prev) => [...prev, [lat, lng]]);
      setRedoStack([]);
    };

    instance.map.on('click', handleMapClick);

    const refreshSize = () => {
      instance.map.invalidateSize({ animate: false });
    };

    const timer1 = setTimeout(refreshSize, 180);
    const timer2 = setTimeout(refreshSize, 550);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(refreshSize);
      resizeObserver.observe(el);
    }

    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) refreshSize();
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(el);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      destroyLeafletCoastalMap(instance);
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.tileLayer = switchLeafletTileLayer(inst.map, inst.tileLayer, layerMode);
  }, [layerMode]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    renderLeafletOverlays({
      overlayGroup: inst.overlayGroup,
      markers,
      selectedId,
      routeCoords,
      boundaries: DISTRICT_BOUNDARIES,
      showBoundaries,
      onSelect
    });

    if (prevSelectedIdRef.current !== selectedId && selectedMarker?.coords) {
      prevSelectedIdRef.current = selectedId;
      inst.map.flyTo(selectedMarker.coords, 16.5, { duration: 0.65 });
    }
  }, [markers, selectedId, routeCoords, showBoundaries, onSelect, selectedMarker]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    renderLeafletDrawnPoints(inst.drawGroup, drawnPoints);
  }, [drawnPoints]);

  const handleToggleSectors = () => {
    const next = !showBoundaries;
    setShowBoundaries(next);
    if (next && instanceRef.current && ALL_BOUNDARY_COORDS.length >= 3) {
      instanceRef.current.map.fitBounds(ALL_BOUNDARY_COORDS, { padding: [14, 14], maxZoom: 16 });
    }
  };

  const handleRecenter = () => {
    instanceRef.current?.map.fitBounds(ALL_BOUNDARY_COORDS, { padding: [14, 14], maxZoom: 16 });
  };

  const handleUndo = () => {
    if (!drawnPoints.length) return;
    const last = drawnPoints[drawnPoints.length - 1];
    setDrawnPoints((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, last]);
  };

  const handleRedo = () => {
    if (!redoStack.length) return;
    const nextPt = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setDrawnPoints((prev) => [...prev, nextPt]);
  };

  const handleRemovePoint = (indexToRemove) => {
    setDrawnPoints((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleClearPoints = () => {
    setDrawnPoints([]);
    setRedoStack([]);
  };

  const formattedCoords =
    drawnPoints.length === 0
      ? ''
      : `[\n${drawnPoints.map(([lat, lng]) => `  [${lat}, ${lng}]`).join(',\n')}\n]`;

  const handleCopyCoords = async () => {
    if (!drawnPoints.length) return;
    try {
      await navigator.clipboard.writeText(formattedCoords);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl ${heightClass}`}
    >
      <div
        ref={containerRef}
        aria-label="Mapa 2D Leaflet del distrito de La Punta"
        className="z-0 h-full min-h-[380px] w-full flex-1"
      />

      <div className="absolute right-3 top-3 z-[400] flex max-w-[calc(100%-3.5rem)] flex-wrap items-center justify-end gap-1.5">
        <div
          role="group"
          aria-label="Selector de motor de mapa"
          className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md"
        >
          <button
            type="button"
            aria-pressed="true"
            className="inline-flex items-center gap-1 rounded-full bg-[#F5B800] px-2.5 py-1 text-[#04213C] transition"
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>2D Leaflet</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchEngine?.('maplibre')}
            aria-pressed="false"
            title="Cambiar a MapLibre 3D con edificios 3D"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-white/85 transition hover:text-white"
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3D MapLibre</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleToggleSectors}
          aria-pressed={showBoundaries}
          title={showBoundaries ? 'Ocultar perímetros trazados' : 'Mostrar perímetros trazados'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showBoundaries
              ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sectores</span>
        </button>

        <button
          type="button"
          onClick={() => setIsDrawing((prev) => !prev)}
          aria-pressed={isDrawing}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            isDrawing
              ? 'border-[#22D3EE] bg-[#22D3EE] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isDrawing ? 'Trazando...' : 'Trazar puntos'}</span>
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

      {showBoundaries && (
        <div
          aria-label="Leyenda de perímetros trazados"
          className="absolute bottom-14 left-3 z-[400] hidden rounded-xl border border-white/20 bg-[#04213C]/90 p-2.5 text-[10px] text-white shadow-lg backdrop-blur-md sm:block"
        >
          <p className="mb-1.5 font-extrabold uppercase tracking-wider text-[#F5B800]">Perímetros trazados</p>
          <div className="space-y-1 text-white/90">
            {DISTRICT_BOUNDARIES.map((b) => (
              <div key={b.id} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  style={{ borderColor: b.color }}
                  className="h-0 w-4 shrink-0 border-t-2 border-dashed"
                />
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(isDrawing || drawnPoints.length > 0) && (
        <div className="absolute bottom-14 right-3 z-[400] w-80 max-w-[calc(100%-1.5rem)] rounded-xl border border-[#22D3EE]/50 bg-[#04213C]/95 p-3 text-[11px] text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-[#22D3EE]">Puntos ({drawnPoints.length})</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={handleUndo} disabled={!drawnPoints.length} title="Retroceder un punto" aria-label="Retroceder un punto" className="rounded-md bg-white/10 p-1 text-white transition hover:bg-white/20 disabled:opacity-35">
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button type="button" onClick={handleRedo} disabled={!redoStack.length} title="Avanzar un punto" aria-label="Avanzar un punto" className="rounded-md bg-white/10 p-1 text-white transition hover:bg-white/20 disabled:opacity-35">
                <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button type="button" onClick={handleClearPoints} disabled={!drawnPoints.length && !redoStack.length} title="Limpiar todo" aria-label="Limpiar todo" className="rounded-md bg-white/10 p-1 text-white transition hover:bg-red-500/80 disabled:opacity-35">
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button type="button" onClick={handleCopyCoords} disabled={!drawnPoints.length} className="inline-flex items-center gap-1 rounded-md bg-[#F5B800] px-2.5 py-1 text-[10px] font-extrabold text-[#04213C] transition hover:bg-[#E0A600] disabled:opacity-35">
                {copied ? <Check className="h-3 w-3" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
              </button>
            </div>
          </div>

          {drawnPoints.length === 0 ? (
            <p className="mt-2 rounded-lg border border-white/10 bg-[#021426] px-2.5 py-2 text-[10px] text-slate-300">
              Haz clic en el mapa para ir agregando puntos uno por uno.
            </p>
          ) : (
            <ol className="mt-2 max-h-32 space-y-1 overflow-y-auto rounded-lg border border-white/15 bg-[#021426] p-2 font-mono text-[10px] text-[#7DD3FC]">
              {drawnPoints.map(([lat, lng], idx) => (
                <li key={`${idx}-${lat}-${lng}`} className="flex items-center justify-between gap-2 rounded px-1 py-0.5 hover:bg-white/5">
                  <span className="truncate">
                    <strong className="text-[#F5B800]">{idx + 1}.</strong> [{lat}, {lng}]
                  </span>
                  <button type="button" onClick={() => handleRemovePoint(idx)} title={`Quitar punto ${idx + 1}`} aria-label={`Quitar punto ${idx + 1}`} className="shrink-0 rounded p-0.5 text-slate-400 transition hover:bg-red-500/20 hover:text-red-300">
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-start gap-2">
        <button
          type="button"
          onClick={handleRecenter}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#04213C]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur-sm transition hover:bg-[#0D5E8C]"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
          <span>Ver toda La Punta</span>
        </button>
      </div>
    </div>
  );
}
