import React from 'react';
import { Car, CheckCircle2, ExternalLink, LifeBuoy, MapPin, Shield, Sparkles, Users, Waves } from 'lucide-react';
import {
  PLAN_VERANO_INTRO,
  PLAN_VERANO_SEASON_HIGHLIGHTS,
  PLAN_VERANO_TITULAR,
  PREVENCION_CARDS
} from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { GeovisorPreviewCard } from '../../components/GeovisorPreviewCard.view.jsx';
import { usePlanVerano } from './usePlanVerano.hook.js';

const POINT_ICONS = {
  transito: Car,
  vigilancia: Shield,
  salvataje: LifeBuoy,
  limpieza: Sparkles
};

export function PlanVeranoView() {
  const {
    seasons,
    points,
    selectedSeason,
    setSelectedSeason,
    selectedPointId,
    setSelectedPointId,
    activePoint,
    activeDetail
  } = usePlanVerano();

  const ActiveIcon = POINT_ICONS[activePoint.id] || LifeBuoy;
  const seasonHighlight = PLAN_VERANO_SEASON_HIGHLIGHTS[selectedSeason];

  return (
    <section id="plan-verano" aria-labelledby="plan-verano-title" className="below-fold-section bg-[#FAF7F2] py-16 text-[#04213C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#F5B800] px-3 py-1 text-lg font-extrabold text-[#04213C]">03.</span>
              <h2 id="plan-verano-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Plan Verano y prevención
              </h2>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#0D5E8C] sm:text-base">{PLAN_VERANO_TITULAR}</p>
            <div className="mt-2 h-1.5 w-44 rounded-full bg-[#14B8C4]" />
          </div>

          <div
            role="group"
            aria-label="Selector de temporada Plan Verano"
            className="relative inline-grid rounded-full border border-[#04213C]/20 bg-white p-1 shadow-sm"
            style={{ gridTemplateColumns: `repeat(${seasons.length}, minmax(0, 1fr))` }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-full bg-[#F5B800] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `calc((100% - 0.5rem) / ${seasons.length})`,
                transform: `translate3d(${Math.max(0, seasons.indexOf(selectedSeason)) * 100}%, 0, 0)`
              }}
            />
            {seasons.map((season) => {
              const isActive = selectedSeason === season;
              return (
                <button
                  key={season}
                  type="button"
                  onClick={() => setSelectedSeason(season)}
                  aria-pressed={isActive}
                  className={`touch-target relative z-10 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors duration-300 ${
                    isActive ? 'text-[#04213C]' : 'text-[#04213C]/75 hover:text-[#04213C]'
                  }`}
                >
                  {season}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700">{PLAN_VERANO_INTRO}</p>

        {seasonHighlight && (
          <div
            key={selectedSeason}
            className="animate-panel-enter mt-4 flex flex-col justify-between gap-2 rounded-2xl border border-[#0D5E8C]/20 bg-white px-5 py-3.5 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <span className="inline-block rounded-full bg-[#F5B800]/25 px-2.5 py-0.5 text-[11px] font-extrabold text-[#04213C]">
                Temporada {selectedSeason} · {seasonHighlight.metric}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">{seasonHighlight.summary}</p>
            </div>
            <span className="shrink-0 text-[11px] font-bold text-[#0D5E8C]">{seasonHighlight.source}</span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {points.map((pt) => {
            const Icon = POINT_ICONS[pt.id] || LifeBuoy;
            const isSelected = pt.id === selectedPointId;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedPointId(pt.id)}
                className={`touch-target m-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold ${isSelected
                  ? 'bg-[#04213C] text-[#F5B800] shadow-md ring-2 ring-[#F5B800]'
                  : 'border border-[#04213C]/15 bg-white text-[#04213C] hover:bg-slate-100'
                  }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{pt.label}</span>
              </button>
            );
          })}
        </div>

        <Reveal variant="scale" delay={100} className="mt-5 grid items-stretch gap-6 rounded-3xl border-2 border-[#0D5E8C]/20 bg-gradient-to-br from-[#064E77] via-[#0B6E99] to-[#084469] p-4 shadow-2xl sm:p-6 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <GeovisorPreviewCard
              title="Geovisor · Plan Verano"
              subtitle="Abre el Geovisor en pantalla completa para recorrer los 4 sectores del operativo costero, el perímetro de La Punta y Poza de la Arenilla."
              activeLabel={`${activePoint.sectorCode} · ${activePoint.label} (${selectedSeason})`}
              activeSector={activePoint.sector}
              coords={activePoint.coords}
              image={activePoint.image || '/img/la-punta-hero-mar.jpg'}
              href="/?vista=geovisor&modo=plan-verano"
            />
          </div>

          <article
            key={`${selectedSeason}-${selectedPointId}`}
            className="animate-panel-enter group flex flex-col justify-between overflow-hidden rounded-2xl bg-[#FAF7F2] text-[#04213C] shadow-xl lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between bg-[#F5B800] px-5 py-3.5">
                <h3 className="text-lg font-extrabold">{activeDetail.title}</h3>
                <ActiveIcon className="h-6 w-6 text-[#04213C]" aria-hidden="true" />
              </div>
              {activePoint.image && (
                <div className="relative overflow-hidden bg-[#04213C]">
                  <img
                    src={activePoint.image}
                    alt={activePoint.alt || activeDetail.title}
                    loading="lazy"
                    decoding="async"
                    className="img-zoom aspect-[16/9] w-full object-cover object-center"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#04213C]/85 px-3 py-1 text-[11px] font-extrabold text-[#F5B800] backdrop-blur-sm">
                    Temporada {selectedSeason}
                  </span>
                </div>
              )}
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#04213C]/10 px-3 py-1 text-[11px] font-bold text-[#04213C]">
                    <MapPin className="h-3 w-3 text-[#0D5E8C]" aria-hidden="true" />
                    {activePoint.sector}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{activeDetail.detail}</p>
                <dl className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-xs">
                  <div className="flex items-center gap-2.5">
                    <Shield className="h-4 w-4 shrink-0 text-[#0D5E8C]" aria-hidden="true" />
                    <dt className="font-extrabold">Equipo:</dt>
                    <dd className="text-slate-700">{activeDetail.team}</dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 shrink-0 text-[#0D5E8C]" aria-hidden="true" />
                    <dt className="font-extrabold">Alcance:</dt>
                    <dd className="text-slate-700">{activeDetail.beneficiaries}</dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#0D5E8C]" aria-hidden="true" />
                    <dt className="font-extrabold">Coordenadas:</dt>
                    <dd className="font-mono text-[11px] text-slate-600">
                      {activePoint.coords[0].toFixed(4)}, {activePoint.coords[1].toFixed(4)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="px-5 pb-5">
              <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14B8C4]/25 px-4 py-2 text-xs font-extrabold text-[#04213C]">
                <CheckCircle2 className="h-4 w-4 text-[#0D5E8C]" aria-hidden="true" />
                <span>{activeDetail.badge}</span>
              </span>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PREVENCION_CARDS.map((card, idx) => (
            <Reveal key={card.slug} variant="up" delay={idx * 90}>
              <article className="gpu-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#14B8C4]/30 bg-white shadow-sm">
                <div>
                  {card.image && (
                    <div className="relative overflow-hidden bg-[#04213C]">
                      <img
                        src={card.image}
                        alt={card.alt || card.title}
                        loading="lazy"
                        decoding="async"
                        className="img-zoom aspect-[16/10] w-full object-cover object-center"
                      />
                      {card.metric && (
                        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#04213C]/90 px-3 py-1 text-[10px] font-extrabold text-[#F5B800] backdrop-blur-sm">
                          {card.metric}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[#0D5E8C]">
                      <Waves className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider">{card.subtitle}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-extrabold text-[#04213C]">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{card.description}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <a
                    href={card.actionHref}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="m-link-draw inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D5E8C] hover:text-[#04213C]"
                  >
                    <span>{card.actionLabel}</span>
                    {card.external && <ExternalLink className="m-arrow-icon h-3.5 w-3.5" aria-hidden="true" />}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
