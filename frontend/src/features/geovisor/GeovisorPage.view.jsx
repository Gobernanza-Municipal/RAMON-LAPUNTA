import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Box,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  Sun,
  Users
} from 'lucide-react';
import {
  MAPA_OBRAS_PUNTOS,
  PLAN_VERANO_POINTS,
  PLAN_VERANO_SEASONS,
  UNION_MALECONES_ROUTE
} from '@ramon-lapunta/shared';
import { CoastalGoogleMapView } from '../../core/map/CoastalGoogleMap.view.jsx';

function getInitialMode() {
  if (typeof window === 'undefined') return 'obras';
  const params = new URLSearchParams(window.location.search);
  return params.get('modo') === 'plan-verano' ? 'plan-verano' : 'obras';
}

export default function GeovisorPageView() {
  const [mode, setMode] = useState(getInitialMode);
  const [selectedObraId, setSelectedObraId] = useState(MAPA_OBRAS_PUNTOS[0].id);
  const [selectedVeranoId, setSelectedVeranoId] = useState(PLAN_VERANO_POINTS[2].id);
  const [selectedSeason, setSelectedSeason] = useState('2026');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.title = 'Geovisor · La Punta — Ramón Garay León';
  }, []);

  const obraMarkers = useMemo(
    () => MAPA_OBRAS_PUNTOS.map((pt) => ({ ...pt, label: pt.name, badgeText: `${pt.id}. ${pt.name}` })),
    []
  );

  const activeObra =
    MAPA_OBRAS_PUNTOS.find((p) => p.id === selectedObraId) || MAPA_OBRAS_PUNTOS[0];
  const activeVerano =
    PLAN_VERANO_POINTS.find((p) => p.id === selectedVeranoId) || PLAN_VERANO_POINTS[0];
  const activeVeranoSeason = activeVerano.seasons[selectedSeason] || activeVerano.seasons['2026'];

  return (
    <div className="flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#04213C] text-white">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#04213C] px-4 py-2.5 shadow-lg">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
            <span>Portal</span>
          </a>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5B800] text-[#04213C] shadow">
              <Box className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-sm font-extrabold leading-tight sm:text-base">
                Geovisor · La Punta 3D
              </h1>
              <p className="text-[11px] text-sky-200/85">
                Estructuras 3D con nombre de cada obra, rotación 360° y perímetros trazados
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full border border-white/20 bg-[#021426] p-1 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setMode('obras')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 transition ${
                mode === 'obras' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/80 hover:text-white'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Obras ({MAPA_OBRAS_PUNTOS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('plan-verano')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 transition ${
                mode === 'plan-verano' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/80 hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Plan Verano ({PLAN_VERANO_POINTS.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? 'Ocultar lista' : 'Mostrar lista'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
          >
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4 text-[#F5B800]" /> : <PanelLeftOpen className="h-4 w-4 text-[#F5B800]" />}
            <span className="hidden md:inline">{sidebarOpen ? 'Ocultar lista' : 'Ver lista'}</span>
          </button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {sidebarOpen && (
          <aside className="z-20 flex w-full max-w-[360px] shrink-0 flex-col border-r border-white/15 bg-[#062B4E] sm:w-[360px]">
            <div className="flex-1 overflow-y-auto p-4">
              {mode === 'obras' ? (
                <>
                  <div className="rounded-2xl bg-[#FAF7F2] p-4 text-[#04213C] shadow-lg">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[11px] font-extrabold">
                        Obra #{activeObra.id}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#0D5E8C]">
                        {activeObra.coords[0].toFixed(4)}, {activeObra.coords[1].toFixed(4)}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-extrabold leading-snug">{activeObra.name}</h2>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#0D5E8C]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeObra.sector}
                    </p>
                    <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5E8C]">
                      ¿Por qué se hizo?
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{activeObra.why}</p>
                    <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5E8C]">
                      Impacto vecinal
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{activeObra.impact}</p>
                  </div>

                  <div className="mt-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800]">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      Lista de obras y servicios 3D
                    </p>
                    <ul className="space-y-2">
                      {MAPA_OBRAS_PUNTOS.map((pt) => {
                        const isActive = pt.id === selectedObraId;
                        return (
                          <li key={pt.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedObraId(pt.id)}
                              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                                isActive
                                  ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C] shadow-md'
                                  : 'border-white/10 bg-white/5 text-white hover:bg-white/15'
                              }`}
                            >
                              <span
                                style={{ backgroundColor: isActive ? '#04213C' : pt.color }}
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                                  isActive ? 'text-[#F5B800]' : 'text-[#04213C]'
                                }`}
                              >
                                {pt.id}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-extrabold">{pt.name}</p>
                                <p className={`truncate text-[10px] ${isActive ? 'text-[#04213C]/80' : 'text-sky-200/80'}`}>
                                  {pt.sector}
                                </p>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800]">
                      Temporada
                    </span>
                    <div className="inline-flex rounded-full border border-white/20 bg-[#021426] p-0.5 text-[11px] font-extrabold">
                      {PLAN_VERANO_SEASONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedSeason(s)}
                          className={`rounded-full px-2.5 py-1 transition ${
                            selectedSeason === s ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/75 hover:text-white'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#FAF7F2] text-[#04213C] shadow-lg">
                    {activeVerano.image && (
                      <img
                        src={activeVerano.image}
                        alt={activeVerano.alt || activeVeranoSeason.title}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    )}
                    <div className="p-4">
                      <span className="inline-block rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[10px] font-extrabold">
                        {activeVerano.sectorCode} · Temporada {selectedSeason}
                      </span>
                      <h2 className="mt-1.5 text-base font-extrabold">{activeVeranoSeason.title}</h2>
                      <p className="mt-1 text-[11px] font-bold text-[#0D5E8C]">{activeVerano.sector}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700">{activeVeranoSeason.detail}</p>
                      <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-2.5 text-[11px]">
                        <p className="flex items-center gap-1.5">
                          <Shield className="h-3.5 w-3.5 text-[#0D5E8C]" />
                          <strong>Equipo:</strong> {activeVeranoSeason.team}
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[#0D5E8C]" />
                          <strong>Alcance:</strong> {activeVeranoSeason.beneficiaries}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#14B8C4]/25 px-3 py-1.5 text-[11px] font-extrabold text-[#04213C]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0D5E8C]" />
                        {activeVeranoSeason.badge}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {PLAN_VERANO_POINTS.map((pt) => {
                      const isActive = pt.id === selectedVeranoId;
                      return (
                        <li key={pt.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedVeranoId(pt.id)}
                            className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                              isActive
                                ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C] shadow-md'
                                : 'border-white/10 bg-white/5 text-white hover:bg-white/15'
                            }`}
                          >
                            <span
                              style={{ backgroundColor: isActive ? '#04213C' : pt.color }}
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                                isActive ? 'text-[#F5B800]' : 'text-[#04213C]'
                              }`}
                            >
                              {pt.sectorCode}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-extrabold">{pt.label}</p>
                              <p className={`truncate text-[10px] ${isActive ? 'text-[#04213C]/80' : 'text-sky-200/80'}`}>
                                {pt.sector}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </aside>
        )}

        <main className="relative min-h-0 min-w-0 flex-1 p-2 sm:p-3">
          <CoastalGoogleMapView
            markers={mode === 'obras' ? obraMarkers : PLAN_VERANO_POINTS}
            selectedId={mode === 'obras' ? selectedObraId : selectedVeranoId}
            onSelect={mode === 'obras' ? setSelectedObraId : setSelectedVeranoId}
            routeCoords={mode === 'obras' ? UNION_MALECONES_ROUTE : null}
            heightClass="h-full min-h-full"
          />
        </main>
      </div>
    </div>
  );
}
