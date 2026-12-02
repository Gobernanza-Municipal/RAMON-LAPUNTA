import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Building2,
  Car,
  Check,
  Copy,
  Crosshair,
  Eye,
  EyeOff,
  Grid2x2,
  Layers,
  Map as MapIcon,
  PenTool,
  Redo2,
  RotateCw,
  Trash2,
  Undo2,
  X
} from 'lucide-react';
import {
  LA_PUNTA_ARENILLA_BOUNDARY,
  LA_PUNTA_CENTER,
  LA_PUNTA_DISTRICT_BOUNDARY
} from '@ramon-lapunta/shared';
import { createCoastalMap } from './map.engine.js';

const DISTRICT_BOUNDARIES = [
  { id: 'la-punta', label: 'Distrito de La Punta', color: '#F5B800', coords: LA_PUNTA_DISTRICT_BOUNDARY },
  { id: 'poza-arenilla', label: 'Poza de la Arenilla', color: '#F5B800', coords: LA_PUNTA_ARENILLA_BOUNDARY }
];

export function CoastalMapLibreView({
  markers,
  selectedId,
  onSelect,
  routeCoords = null,
  heightClass = 'h-full min-h-[380px]',
  onSwitchEngine
}) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const prevSelectedIdRef = useRef(selectedId);
  const isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [is3D, setIs3D] = useState(true);
  const [showTopo, setShowTopo] = useState(true);
  const [showLiving, setShowLiving] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [showNames, setShowNames] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    if (containerRef.current) {
      containerRef.current.classList.toggle('is-coord-mode', isDrawing);
    }
  }, [isDrawing]);

  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];

  useEffect(() => {
    const el = containerRef.current;
    const wrap = wrapperRef.current;
    if (!el) return undefined;

    const instance = createCoastalMap(el, {
      center: LA_PUNTA_CENTER,
      zoom: 15.2,
      initialLayer: 'roads',
      initial3D: true,
      onMapClick: ({ lat, lng }) => {
        if (!isDrawingRef.current) return;
        setDrawnPoints((prev) => [...prev, [Number(lat.toFixed(6)), Number(lng.toFixed(6))]]);
        setRedoStack([]);
      }
    });
    instanceRef.current = instance;
    instance.fitBoundaries(DISTRICT_BOUNDARIES);

    let rafId = null;
    const scheduleResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!instanceRef.current || !el.offsetWidth || !el.offsetHeight) return;
        instanceRef.current.resize();
      });
    };

    const timer1 = setTimeout(scheduleResize, 180);
    const timer2 = setTimeout(scheduleResize, 550);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleResize);
      resizeObserver.observe(el);
      if (wrap) resizeObserver.observe(wrap);
    }

    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) scheduleResize();
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(el);
    }

    window.addEventListener('resize', scheduleResize, { passive: true });
    window.addEventListener('orientationchange', scheduleResize, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      clearTimeout(timer2);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', scheduleResize);
      window.removeEventListener('orientationchange', scheduleResize);
      window.visualViewport?.removeEventListener('resize', scheduleResize);
      instance.destroy();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    instanceRef.current?.setLayerMode(layerMode);
  }, [layerMode]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.syncOverlays({
      markers,
      selectedId,
      routeCoords,
      boundaries: DISTRICT_BOUNDARIES,
      showBoundaries,
      onSelect
    });

    if (prevSelectedIdRef.current !== selectedId && selectedMarker?.coords) {
      prevSelectedIdRef.current = selectedId;
      setIsOrbiting(false);
      inst.flyToMarker(selectedMarker);
    }
  }, [markers, selectedId, routeCoords, showBoundaries, onSelect, selectedMarker]);

  useEffect(() => {
    instanceRef.current?.syncDrawnPoints(drawnPoints);
  }, [drawnPoints]);

  const handleToggle3D = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    const next = inst.set3D(!is3D);
    setIs3D(next);
    setIsOrbiting(false);
  };

  const handleToggleTopo = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    const next = inst.setTopoVisible(!showTopo);
    setShowTopo(next);
    if (next && !is3D) setIs3D(true);
  };

  const handleToggleLiving = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    const next = inst.setLivingVisible(!showLiving);
    setShowLiving(next);
    if (next && !is3D) setIs3D(true);
  };

  const handleToggleOrbit = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    if (!is3D) {
      inst.set3D(true);
      setIs3D(true);
    }
    setIsOrbiting(inst.toggleOrbit());
  };

  const handleToggleNames = () => {
    const inst = instanceRef.current;
    if (!inst) return;
    setShowNames(inst.setNamesVisible(!showNames));
  };

  const handleToggleSectors = () => {
    const next = !showBoundaries;
    setShowBoundaries(next);
    if (next) {
      setIsOrbiting(false);
      instanceRef.current?.fitBoundaries(DISTRICT_BOUNDARIES);
    }
  };

  const handleRecenter = () => {
    setIsOrbiting(false);
    instanceRef.current?.fitBoundaries(DISTRICT_BOUNDARIES);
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
      ref={wrapperRef}
      className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl ${heightClass}`}
    >
      <div
        ref={containerRef}
        aria-label="Geovisor 3D MapLibre interactivo del distrito de La Punta"
        className="coastal-map-canvas absolute inset-0 h-full w-full z-0"
      />

      <div className="absolute right-3 top-3 z-[400] flex max-w-[calc(100%-3.5rem)] flex-wrap items-center justify-end gap-1.5">
        <div
          role="group"
          aria-label="Selector de motor de mapa"
          className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => onSwitchEngine?.('leaflet')}
            aria-pressed="false"
            title="Cambiar a Leaflet 2D con perímetros trazados"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-white/85 transition hover:text-white"
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>2D Leaflet</span>
          </button>
          <button
            type="button"
            aria-pressed="true"
            className="inline-flex items-center gap-1 rounded-full bg-[#F5B800] px-2.5 py-1 text-[#04213C] transition"
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3D MapLibre</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleToggle3D}
          aria-pressed={is3D}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            is3D
              ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{is3D ? 'Vista 3D' : 'Vista 2D'}</span>
        </button>

        <button
          type="button"
          onClick={handleToggleTopo}
          aria-pressed={showTopo && is3D}
          title="Mostrar u ocultar casas, árboles, pistas y veredas 3D"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showTopo && is3D
              ? 'border-[#14B8C4] bg-[#14B8C4] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edificios 3D</span>
        </button>

        <button
          type="button"
          onClick={handleToggleLiving}
          aria-pressed={showLiving && is3D}
          title="Mostrar u ocultar vehículos en pistas, peatones en veredas, aves marinas y embarcaciones"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showLiving && is3D
              ? 'border-[#14B8C4] bg-[#14B8C4] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <Car className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Vida 3D</span>
        </button>

        <button
          type="button"
          onClick={handleToggleOrbit}
          aria-pressed={isOrbiting}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            isOrbiting
              ? 'coastal-orbit-active border-[#14B8C4] bg-[#14B8C4] text-[#04213C]'
              : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
          }`}
        >
          <RotateCw className={`h-3.5 w-3.5 ${isOrbiting ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Rotar 360°</span>
        </button>

        <button
          type="button"
          onClick={handleToggleNames}
          aria-pressed={showNames}
          title={showNames ? 'Ocultar nombres de obras' : 'Mostrar nombres de obras'}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showNames
              ? 'border-white/30 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'
              : 'border-white/20 bg-[#04213C]/70 text-white/65 hover:text-white'
          }`}
        >
          {showNames ? <Eye className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
          <span className="hidden sm:inline">Nombres</span>
        </button>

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
          <span>{isDrawing ? 'Trazando...' : 'Trazar'}</span>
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
