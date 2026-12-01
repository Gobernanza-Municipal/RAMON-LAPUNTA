import React from 'react';
import { ArrowRight, HardHat, HeartPulse, MapPin, Shield, TrendingUp, Users, CircleDot } from 'lucide-react';
import { IMPACTO_INTRO, IMPACTO_TITULAR } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { GeovisorPreviewCard } from '../../components/GeovisorPreviewCard.view.jsx';
import { useImpacto } from './useImpacto.hook.js';

const CATEGORY_ICONS = {
  seguridad: Shield,
  infraestructura: HardHat,
  educacion: TrendingUp,
  salud: HeartPulse,
  proteccion: Users,
  deporte: CircleDot
};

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

  return (
    <section
      id="impacto"
      aria-labelledby="impacto-title"
      className="below-fold-section relative overflow-hidden bg-[#072642] py-14 text-white"
    >
      {/* Fondo fotográfico del Mirador y Malecón Pardo iluminado de noche exactamente igual al Canva */}
      <div className="absolute inset-0">
        <img
          src="/img/impacto-fondo-limpio.jpg"
          alt="Fondo del Mirador y Malecón Pardo iluminado sobre el mar de La Punta"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04213C]/35 via-[#04213C]/25 to-[#04213C]/65" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <h2 id="impacto-title" className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Impacto en la comunidad
          </h2>
          <div className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-[#FBC91B]" />
          <p className="mt-3 text-base font-extrabold text-[#FBC91B] sm:text-lg">
            {IMPACTO_TITULAR}
          </p>
          <p className="mt-1.5 text-sm font-medium text-white/90 sm:text-base">
            {IMPACTO_INTRO}
          </p>

          <div className="mt-4 inline-flex rounded-full border border-white/25 bg-[#04213C]/70 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`m-btn rounded-full px-4 py-1.5 text-xs font-bold ${
                viewMode === 'cards' ? 'bg-[#FBC91B] text-[#04213C] shadow' : 'text-white/90 hover:text-white'
              }`}
            >
              Acciones por categoría
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`m-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold ${
                viewMode === 'map' ? 'bg-[#FBC91B] text-[#04213C] shadow' : 'text-white/90 hover:text-white'
              }`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mapa georreferenciado de obras</span>
            </button>
          </div>
        </Reveal>

        {viewMode === 'cards' ? (
          <>
            {/* 6 pestañas horizontales glassmorphic con íconos a la izquierda como en Canva */}
            <div
              role="tablist"
              aria-label="Categorías de impacto"
              className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
            >
              {categorias.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                const CatIcon = CATEGORY_ICONS[cat.id] || Shield;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`touch-target m-btn inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm ${
                      isActive
                        ? 'bg-[#FBC91B] text-[#04213C] shadow-lg ring-1 ring-[#FBC91B]'
                        : 'border border-white/45 bg-[#2A435E]/75 text-white backdrop-blur-md hover:bg-[#345373]/85'
                    }`}
                  >
                    <CatIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 3 tarjetas verticales translúcidas con borde blanco, texto arriba y foto grande abajo como en Canva */}
            <div key={activeCategoryId} className="mt-8 grid gap-6 md:grid-cols-3">
              {activeCategory.cards.map((card, idx) => (
                <article
                  key={card.slug}
                  style={{ '--stagger': idx }}
                  className="stagger-card gpu-card group flex flex-col justify-between rounded-[1.35rem] border-[1.5px] border-white/50 bg-[#3B556E]/80 p-5 shadow-2xl backdrop-blur-md hover:border-[#FBC91B]"
                >
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">{card.title}</h3>
                    <p className="mt-1.5 text-xl font-extrabold leading-snug text-[#FBC91B] sm:text-2xl">
                      {card.result}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white/95 sm:text-base">{card.benefit}</p>
                  </div>
                  <div className="mt-4">
                    <div className="m-zoom overflow-hidden rounded-2xl">
                      <img
                        src={card.image}
                        alt={card.alt}
                        loading="lazy"
                        decoding="async"
                        className="img-zoom aspect-[16/13] w-full object-cover object-top"
                      />
                    </div>
                    {card.linkHref && (
                      <a
                        href={card.linkHref}
                        className="m-link-draw mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#7DD3FC] hover:text-[#FBC91B]"
                      >
                        <span>{card.linkLabel}</span>
                        <ArrowRight className="m-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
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
              <GeovisorPreviewCard
                title="Geovisor · Obras en La Punta"
                subtitle="Abre el Geovisor en una ventana independiente para explorar las obras georreferenciadas, los sectores trazados y la ruta Unión de Malecones."
                activeLabel={`Punto ${selectedPoint.id} · ${selectedPoint.name}`}
                activeSector={selectedPoint.sector}
                coords={selectedPoint.coords}
                image="/img/impacto-fondo-limpio.jpg"
                href="/?vista=geovisor&modo=obras"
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
                {selectedPoint.period && (
                  <p className="mt-1 text-[11px] font-bold text-slate-600">{selectedPoint.period}</p>
                )}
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
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                      pt.id === selectedPoint.id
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

        <p className="mt-6 text-center text-xs italic text-white/90">
          Imágenes de tarjetas ilustrativas · Fondo: Malecón Pardo
        </p>
      </div>
    </section>
  );
}
