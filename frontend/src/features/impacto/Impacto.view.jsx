import React, { useMemo } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { IMPACTO_INTRO, PLAN_VERANO_POINTS, UNION_MALECONES_ROUTE } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { CoastalGoogleMapView } from '../../core/map/CoastalGoogleMap.view.jsx';
import { useImpacto } from './useImpacto.hook.js';

export function ImpactoView() {
  const {
    categorias,
    activeCategory,
    activeCategoryId,
    setActiveCategoryId,
    viewMode,
    setViewMode,
    mapaPuntos,
    selectedPoint,
    setSelectedPointId
  } = useImpacto();

  const mapMarkers = useMemo(
    () => mapaPuntos.map((pt) => ({ ...pt, label: pt.name, badgeText: `${pt.id}. ${pt.name}` })),
    [mapaPuntos]
  );

  return (
    <section id="impacto" aria-labelledby="impacto-title" className="below-fold-section relative overflow-hidden bg-[#072642] py-16 text-white">
      <div className="absolute inset-0">
        <img
          src="/img/malecon-pardo-noche.jpg"
          alt="Fondo del Malecón Pardo iluminado sobre el mar de La Punta"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04213C]/90 via-[#04213C]/70 to-[#04213C]/95" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#F5B800]/40 bg-[#F5B800]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#F5B800]">
            02 · Impacto en la comunidad
          </span>
          <h2 id="impacto-title" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Impacto en la comunidad
          </h2>
          <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-[#F5B800]" />
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
            La Punta · Resultados documentados de 2025
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">{IMPACTO_INTRO}</p>

          <div className="mt-5 inline-flex rounded-full border border-white/20 bg-[#04213C]/75 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${viewMode === 'cards' ? 'bg-[#F5B800] text-[#04213C] shadow' : 'text-white/85 hover:text-white'
                }`}
            >
              Acciones por categoría
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${viewMode === 'map' ? 'bg-[#F5B800] text-[#04213C] shadow' : 'text-white/85 hover:text-white'
                }`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mapa georreferenciado de obras</span>
            </button>
          </div>
        </Reveal>

        {viewMode === 'cards' ? (
          <>
            <div role="tablist" aria-label="Categorías de impacto" className="mt-8 flex flex-wrap justify-center gap-2">
              {categorias.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`touch-target rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all duration-200 ${isActive
                      ? 'scale-105 bg-[#F5B800] text-[#04213C] shadow-lg'
                      : 'border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div key={activeCategoryId} className="mt-8 grid gap-6 md:grid-cols-3">
              {activeCategory.cards.map((card, idx) => (
                <article
                  key={card.slug}
                  style={{ '--stagger': idx }}
                  className="stagger-card gpu-card group flex flex-col justify-between rounded-2xl border border-white/20 bg-[#0D3554]/80 p-5 shadow-xl backdrop-blur-md hover:border-[#F5B800]/60"
                >
                  <div>
                    <h3 className="text-lg font-extrabold text-white">{card.title}</h3>
                    <p className="mt-1 text-base font-extrabold text-[#F5B800]">{card.result}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">{card.benefit}</p>
                  </div>
                  <div className="mt-4">
                    <div className="overflow-hidden rounded-xl ring-1 ring-white/20">
                      <img
                        src={card.image}
                        alt={card.alt}
                        loading="lazy"
                        decoding="async"
                        className="img-zoom aspect-[4/3] w-full object-cover object-top"
                      />
                    </div>
                    {card.linkHref && (
                      <a
                        href={card.linkHref}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#7DD3FC] transition hover:text-[#F5B800]"
                      >
                        <span>{card.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="animate-panel-enter mt-8 grid items-stretch gap-6 rounded-3xl border border-white/20 bg-[#04213C]/85 p-5 backdrop-blur-md lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-7">
              <CoastalGoogleMapView
                markers={mapMarkers}
                selectedId={selectedPoint.id}
                onSelect={setSelectedPointId}
                sectors={PLAN_VERANO_POINTS}
                routeCoords={UNION_MALECONES_ROUTE}
                heightClass="min-h-[380px] lg:min-h-full"
              />
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div key={selectedPoint.id} className="animate-panel-enter rounded-2xl bg-[#FAF7F2] p-5 text-[#04213C] shadow-lg">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold">
                    Punto {selectedPoint.id}
                  </span>
                  <span className="text-[11px] font-bold text-[#0D5E8C]">{selectedPoint.sector}</span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold">{selectedPoint.name}</h3>
                <p className="mt-2 text-xs font-bold text-[#0D5E8C]">¿Por qué se hizo?</p>
                <p className="text-xs leading-relaxed text-slate-700">{selectedPoint.why}</p>
                <p className="mt-2 text-xs font-bold text-[#0D5E8C]">¿Qué aporta a la comunidad?</p>
                <p className="text-xs leading-relaxed text-slate-700">{selectedPoint.impact}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {mapaPuntos.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedPointId(pt.id)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${pt.id === selectedPoint.id
                      ? 'bg-[#F5B800] text-[#04213C]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#04213C] text-[10px] text-white">
                      {pt.id}
                    </span>
                    <span className="truncate">{pt.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <p className="mt-6 text-center text-[11px] text-white/65">
          Imágenes editoriales referenciales · Mapa georreferenciado de Google Maps — Distrito de La Punta, Callao
        </p>
      </div>
    </section>
  );
}
