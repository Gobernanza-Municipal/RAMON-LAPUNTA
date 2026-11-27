import React from 'react';
import { Award, Briefcase, Sun, X } from 'lucide-react';
import { MAYOR_PROFILE } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { AnimatedMetric } from '../../components/AnimatedMetric.view.jsx';
import { useConoceme } from './useConoceme.hook.js';

function HandUsersIcon() {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0 text-[#1E293B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="15" cy="10" r="2.6" />
      <circle cx="21.5" cy="11" r="2.2" />
      <circle cx="9.5" cy="11.5" r="2" />
      <path d="M11 17.5c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5" strokeLinecap="round" />
      <path d="M19.5 17.5c.3-1.5 1.5-2.6 3-2.6 1.6 0 2.8 1.2 2.8 2.8" strokeLinecap="round" />
      <path d="M6.5 17.5c.2-1.4 1.3-2.4 2.7-2.4" strokeLinecap="round" />
      <path
        d="M5 24.5h9.5c1.8 0 3.2.8 4.2 1.8l4.8-1.6c1.4-.5 2.8.4 3 1.7l-9.2 3.6c-1.8.6-3.7.5-5.5-.2L5 27.5v-3Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CardIcon({ type }) {
  if (type === 'briefcase') return <Briefcase className="h-8 w-8 shrink-0 stroke-[1.7] text-[#1E293B]" aria-hidden="true" />;
  if (type === 'handUsers') return <HandUsersIcon />;
  if (type === 'award') return <Award className="h-8 w-8 shrink-0 stroke-[1.7] text-[#1E293B]" aria-hidden="true" />;
  return <Sun className="h-8 w-8 shrink-0 stroke-[1.7] text-[#1E293B]" aria-hidden="true" />;
}

export function ConocemeView() {
  const { dialogRef, openStory, closeStory } = useConoceme();

  return (
    <section
      id="conoceme"
      aria-labelledby="conoceme-title"
      className="relative overflow-hidden bg-white text-white"
    >
      {/* CAPA 1 (FONDO SEPARADO): Vista aérea de la bahía y malecón de La Punta al atardecer */}
      <div className="relative">
        <div className="absolute inset-0 bottom-14">
          <img
            src="/img/hero-avanza-fondo.jpg"
            alt="Vista aérea del malecón y bahía de La Punta al atardecer con botes en el mar"
            width="1920"
            height="1080"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="hero-ken-burns h-full w-full object-cover object-center"
          />
          {/* Sombreado atmosférico sutil a la izquierda para contraste de la tipografía como en el Canva */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0 bg-gradient-to-r from-[#0B253E]/55 via-[#0B253E]/25 via-55% to-transparent
            "
          />
        </div>

        {/* Franja inferior blanca donde se apoyan las 4 tarjetas como en la portada de Canva */}
        <div aria-hidden="true" className=" pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-white" />

        <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 lg:pt-8">
          {/* CAPA 2 (LOGO Y NOMBRE EN LA ESQUINA SUPERIOR IZQUIERDA): Municipalidad de La Punta + Escudo Oficial */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/30 px-3.5 py-2 backdrop-blur-md ring-1 ring-white/40">
              <div className="leading-none text-[#0F253E]">
                <span className="block text-xs font-semibold tracking-wide sm:text-sm">
                  Municipalidad de
                </span>
                <span className="mt-0.5 block text-xl font-extrabold tracking-tight sm:text-2xl">
                  La Punta
                </span>
              </div>
              <img
                src="/img/escudo-la-punta.png"
                alt="Escudo Oficial de la Municipalidad Distrital de La Punta"
                width="46"
                height="48"
                className="h-11 w-auto object-contain drop-shadow"
              />
            </div>

            <a
              href="#cifras"
              className="m-btn hidden rounded-full bg-[#F6C915] px-5 py-2 text-xs font-extrabold text-[#0F253E] shadow-md hover:bg-[#E5B80B] sm:inline-flex"
            >
              Ver Memoria y Cifras 2023–2026
            </a>
          </div>

          <div className="grid items-end gap-6 lg:grid-cols-12">
            {/* CAPA 3 (PALABRAS Y BOTONES SEPARADOS): Textos y CTAs independientes con animación por capas */}
            <div className="pb-6 pt-2 lg:col-span-7 lg:pb-20">
              <p
                style={{ '--delay': '0ms' }}
                className="hero-stagger-item inline-block rounded-lg bg-white/35 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F253E] backdrop-blur-sm sm:text-sm"
              >
                {MAYOR_PROFILE.heroEyebrow}
              </p>

              <h1
                id="conoceme-title"
                className="mt-3 text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white drop-shadow-[0_3px_14px_rgba(4,33,60,0.45)] sm:text-5xl lg:text-[3.65rem]"
              >
                <span className="block">
                  {MAYOR_PROFILE.heroHeadlineLine1.split(' ').map((word, idx) => (
                    <React.Fragment key={word}>
                      <span className="hero-word-mask">
                        <span style={{ '--word-delay': `${idx * 65}ms` }} className="hero-word-inner">
                          {word}
                        </span>
                      </span>{' '}
                    </React.Fragment>
                  ))}
                </span>
                <span className="block">
                  {MAYOR_PROFILE.heroHeadlineLine2.split(' ').map((word, idx) => (
                    <React.Fragment key={word}>
                      <span className="hero-word-mask">
                        <span style={{ '--word-delay': `${(idx + 3) * 65}ms` }} className="hero-word-inner">
                          {word}
                        </span>
                      </span>{' '}
                    </React.Fragment>
                  ))}
                </span>
              </h1>

              <p
                style={{ '--delay': '220ms' }}
                className="hero-stagger-item mt-4 max-w-xl text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_8px_rgba(4,33,60,0.55)] sm:text-xl"
              >
                {MAYOR_PROFILE.heroSubtext}
              </p>

              <p
                style={{ '--delay': '290ms' }}
                className="hero-stagger-item mt-3 max-w-xl text-xs leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(4,33,60,0.65)] sm:text-sm"
              >
                <strong className="text-[#F6C915]">{MAYOR_PROFILE.role}:</strong> {MAYOR_PROFILE.heroIntro}
              </p>

              {/* Dos botones píldora independientes idénticos a Canva: "Ver los Resultados" y "Conoce mi Historia" */}
              <div
                style={{ '--delay': '360ms' }}
                className="hero-stagger-item mt-6 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#impacto"
                  className="touch-target m-btn inline-flex items-center justify-center rounded-full bg-[#F6C915] px-7 py-3.5 text-sm font-extrabold text-[#0F253E] shadow-xl hover:bg-[#E5B80B] sm:text-base"
                >
                  Ver los Resultados
                </a>

                <button
                  type="button"
                  onClick={openStory}
                  className="touch-target m-btn inline-flex items-center justify-center rounded-full border-[1.5px] border-white bg-[#0F253E]/55 px-7 py-3.5 text-sm font-bold text-white shadow-lg backdrop-blur-md hover:bg-[#0F253E]/75 sm:text-base"
                >
                  Conoce mi Historia
                </button>
              </div>
            </div>

            {/* CAPA 4 (PERSONAJE SEPARADO): Retrato PNG transparente de Ramón Garay con camisa blanca */}
            <div className="hero-photo-settle relative z-10 flex items-end justify-center self-end lg:col-span-5 lg:-mb-12 lg:justify-end">
              <div className="relative w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[490px]">
                <img
                  src="/img/candidato-ramon-recorte.png"
                  alt="Ramón Ricardo Garay León, Alcalde distrital de La Punta"
                  width="800"
                  height="763"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="relative mx-auto block w-full select-none object-contain object-bottom drop-shadow-[0_20px_32px_rgba(4,33,60,0.45)] transition-transform duration-500 hover:scale-[1.015]"
                />
              </div>
            </div>
          </div>

          {/* CAPA 5 (4 TARJETAS BLANCAS DE ESTADÍSTICAS SUPERPUESTAS EN LA BASE): +50 Obras, +15,000 Vecinos, 7 Reconocimientos, Plan Verano */}
          <div className="relative z-20 -mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MAYOR_PROFILE.previewCards.map((card, idx) => (
              <Reveal key={card.id} variant="up" delay={idx * 75}>
                <a
                  href={card.targetHref}
                  className="gpu-card group flex h-full items-center gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 text-[#0F253E] shadow-[0_10px_28px_-8px_rgba(4,33,60,0.22)] hover:border-[#F6C915] hover:ring-2 hover:ring-[#F6C915]"
                >
                  <CardIcon type={card.icon} />
                  <div className="min-w-0 leading-tight">
                    {card.metric ? (
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <strong className="text-2xl font-extrabold tracking-tight text-[#0F253E]">
                          <AnimatedMetric value={card.metric} />
                        </strong>
                        {card.inlineLabel && (
                          <span className="text-sm font-medium text-slate-700">{card.inlineLabel}</span>
                        )}
                      </div>
                    ) : null}
                    <span className="block text-sm font-medium text-slate-700">{card.line1}</span>
                    {card.line2 && (
                      <span className="block text-sm font-medium text-slate-700">{card.line2}</span>
                    )}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="historia-modal-title">
        <div className="w-full overflow-y-auto rounded-3xl bg-[#FAF7F2] p-6 text-[#04213C] shadow-2xl sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D5E8C]">
                {MAYOR_PROFILE.fullName} · {MAYOR_PROFILE.role}
              </p>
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
          <p className="mt-4 text-sm font-semibold leading-relaxed text-[#0D5E8C]">{MAYOR_PROFILE.heroIntro}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{MAYOR_PROFILE.subheadline}</p>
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
