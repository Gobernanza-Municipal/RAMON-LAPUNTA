import React from 'react';
import { ArrowRight, Award, Sun, Users, Waves, X } from 'lucide-react';
import { MAYOR_PROFILE, SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useConoceme } from './useConoceme.hook.js';

const CARD_ICONS = {
  malecon: Waves,
  vecinos: Users,
  sello: Award,
  verano: Sun
};

export function ConocemeView() {
  const { dialogRef, openStory, closeStory } = useConoceme();

  return (
    <section id="conoceme" aria-labelledby="conoceme-title" className="relative overflow-hidden bg-[#04213C] text-white">
      <div className="absolute inset-0">
        <img
          src="/img/la-punta-hero-mar.jpg"
          alt="Malecón y mar de La Punta en un día soleado"
          width="1600"
          height="900"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="hero-ken-burns h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04213C] via-[#04213C]/85 to-[#04213C]/25" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#14B8C4]/40 bg-[#073358]/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#7DD3FC]">
              <span>01 · Conóceme</span>
            </p>
            <h1 id="conoceme-title" className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {MAYOR_PROFILE.fullName}
            </h1>
            <p className="mt-2 text-lg font-bold text-[#38BDF8] sm:text-xl">{MAYOR_PROFILE.role}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-100/95 sm:text-base">
              {MAYOR_PROFILE.heroIntro}
            </p>
            <p className="mt-5 text-lg font-extrabold text-[#F5B800] sm:text-xl">{SLOGAN}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openStory}
                className="touch-target group inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-6 py-3 text-sm font-extrabold text-[#04213C] shadow-lg transition hover:bg-[#E0A600] focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Ver mi historia completa</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <a
                href="#plan-verano"
                className="touch-target inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <span>Explorar Plan Verano</span>
              </a>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="coastal-float group relative w-full max-w-sm sm:max-w-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#14B8C4]/30 via-[#F5B800]/12 to-transparent blur-2xl"
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-[#073358]/40 to-[#04213C]/90 pt-4 shadow-2xl backdrop-blur-[2px]">
                <img
                  src="/img/candidato-ramon-recorte.png"
                  alt="Retrato recortado de Ramón Ricardo Garay León frente al mar de La Punta"
                  width="800"
                  height="763"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="img-zoom mx-auto w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(4,33,60,0.65)]"
                />
                <figcaption className="border-t border-[#F5B800]/30 bg-[#04213C]/95 px-4 py-2.5 text-center text-xs font-semibold text-[#FAF7F2]">
                  Gestión distrital {MAYOR_PROFILE.period} · Frente al mar de La Punta
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MAYOR_PROFILE.previewCards.map((card, idx) => {
            const Icon = CARD_ICONS[card.icon] || Waves;
            return (
              <Reveal key={card.id} variant="up" delay={idx * 90}>
                <a
                  href={card.targetHref}
                  className="gpu-card group flex h-full items-start gap-3.5 rounded-2xl bg-[#FAF7F2] p-4 text-[#04213C] shadow-lg ring-1 ring-[#04213C]/10 hover:ring-2 hover:ring-[#F5B800]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#04213C] text-[#F5B800] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#0D5E8C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block text-sm font-extrabold">{card.title}</strong>
                    <span className="mt-0.5 block text-xs leading-snug text-slate-600">{card.subtitle}</span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="historia-modal-title">
        <div className="w-full overflow-y-auto rounded-3xl bg-[#FAF7F2] p-6 text-[#04213C] shadow-2xl sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D5E8C]">Trayectoria y convicción</p>
              <h1 id="historia-modal-title" className="mt-1 text-xl font-extrabold sm:text-2xl">
                {MAYOR_PROFILE.headline}
              </h1>
            </div>
            <button
              type="button"
              onClick={closeStory}
              aria-label="Cerrar historia completa"
              className="touch-target flex items-center justify-center rounded-full bg-slate-200/80 text-[#04213C] hover:bg-slate-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">{MAYOR_PROFILE.subheadline}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {MAYOR_PROFILE.timelineMilestones.map((item) => (
              <article key={item.year} className="rounded-2xl border border-[#14B8C4]/30 bg-white p-4">
                <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold text-[#04213C]">
                  {item.year}
                </span>
                <h2 className="mt-2 text-sm font-extrabold">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {MAYOR_PROFILE.storySections.map((block) => (
              <article key={block.id} className="rounded-2xl bg-[#04213C] p-5 text-white">
                <h2 className="text-sm font-extrabold text-[#F5B800]">{block.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-100 sm:text-sm">{block.body}</p>
              </article>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
