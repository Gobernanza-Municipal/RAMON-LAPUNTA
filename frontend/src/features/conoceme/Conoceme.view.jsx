import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { MAYOR_PROFILE, SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useConoceme } from './useConoceme.hook.js';

function IconObras() {
  return (
    <svg viewBox="0 0 64 64" className="h-13 w-13 shrink-0" fill="none" aria-hidden="true">
      {/* Sol naciente amarillo en el horizonte */}
      <path d="M10 38a12 12 0 0 1 24 0H10Z" fill="#F5B800" />
      <line x1="6" y1="38" x2="38" y2="38" stroke="#04213C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Farol del malecón */}
      <path d="M44 16l3-3 3 3-1 5h-4l-1-5Z" fill="#FAF7F2" stroke="#04213C" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="47" y1="21" x2="47" y2="49" stroke="#04213C" strokeWidth="2.6" strokeLinecap="round" />
      {/* Baranda curva de la Unión de Malecones */}
      <path d="M12 56C22 44 37 40 54 40" stroke="#04213C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 48C21 37 36 33 54 33" stroke="#04213C" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="20" y1="42" x2="20" y2="50" stroke="#04213C" strokeWidth="2.3" />
      <line x1="31" y1="37" x2="31" y2="45" stroke="#04213C" strokeWidth="2.3" />
      <line x1="42" y1="34" x2="42" y2="41" stroke="#04213C" strokeWidth="2.3" />
    </svg>
  );
}

function IconVecinos() {
  return (
    <svg viewBox="0 0 64 64" className="h-13 w-13 shrink-0" fill="none" aria-hidden="true">
      {/* Persona izquierda */}
      <circle cx="17" cy="27" r="5.5" stroke="#04213C" strokeWidth="2.4" />
      <path d="M8 47v-4a8 8 0 0 1 8-8h3" stroke="#04213C" strokeWidth="2.4" strokeLinecap="round" />
      {/* Persona derecha */}
      <circle cx="47" cy="27" r="5.5" stroke="#04213C" strokeWidth="2.4" />
      <path d="M56 47v-4a8 8 0 0 0-8-8h-3" stroke="#04213C" strokeWidth="2.4" strokeLinecap="round" />
      {/* Vecino central relleno amarillo como en Canva */}
      <circle cx="32" cy="21" r="6.5" fill="#F5B800" stroke="#04213C" strokeWidth="2.4" />
      <path d="M20 49v-6a11 11 0 0 1 24 0v6H20Z" fill="#F5B800" stroke="#04213C" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

function IconSello() {
  return (
    <svg viewBox="0 0 64 64" className="h-13 w-13 shrink-0" fill="none" aria-hidden="true">
      {/* Cintas inferiores amarillas */}
      <path d="M25 40l-5 15 8-4 4 5 3-14" fill="#F5B800" stroke="#04213C" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M39 40l5 15-8-4-4 5-3-14" fill="#F5B800" stroke="#04213C" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Roseta exterior */}
      <circle cx="32" cy="26" r="15" fill="#FAF7F2" stroke="#04213C" strokeWidth="2.5" strokeDasharray="5 2.5" />
      <circle cx="32" cy="26" r="11" fill="#FAF7F2" stroke="#04213C" strokeWidth="2.3" />
      {/* Estrella central amarilla */}
      <path
        d="M32 18.5l2.3 4.6 5.1.7-3.7 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.7-3.6 5.1-.7L32 18.5Z"
        fill="#F5B800"
      />
    </svg>
  );
}

function IconVerano() {
  return (
    <svg viewBox="0 0 64 64" className="h-13 w-13 shrink-0" fill="none" aria-hidden="true">
      {/* Sombrilla de playa amarilla */}
      <path d="M10 29c2-11 11-17 20-17s18 6 20 17H10Z" fill="#F5B800" stroke="#04213C" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M30 12c-5 4-8 10-8 17M30 12c5 4 8 10 8 17" stroke="#04213C" strokeWidth="2.2" />
      <line x1="30" y1="29" x2="30" y2="45" stroke="#04213C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Olas del mar */}
      <path d="M8 46c4-2 8-2 12 0s8 2 12 0" stroke="#04213C" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M8 52c4-2 8-2 12 0s8 2 12 0" stroke="#04213C" strokeWidth="2.3" strokeLinecap="round" />
      {/* Salvavidas circular amarillo y azul */}
      <circle cx="46" cy="44" r="10" fill="#F5B800" stroke="#04213C" strokeWidth="2.4" />
      <circle cx="46" cy="44" r="4.5" fill="#FAF7F2" stroke="#04213C" strokeWidth="2.2" />
      <line x1="39" y1="37" x2="42.5" y2="40.5" stroke="#04213C" strokeWidth="2.4" />
      <line x1="53" y1="37" x2="49.5" y2="40.5" stroke="#04213C" strokeWidth="2.4" />
      <line x1="39" y1="51" x2="42.5" y2="47.5" stroke="#04213C" strokeWidth="2.4" />
      <line x1="53" y1="51" x2="49.5" y2="47.5" stroke="#04213C" strokeWidth="2.4" />
    </svg>
  );
}

const CARD_ICONS = {
  malecon: IconObras,
  vecinos: IconVecinos,
  sello: IconSello,
  verano: IconVerano
};

export function ConocemeView() {
  const { dialogRef, openStory, closeStory } = useConoceme();

  return (
    <section id="conoceme" aria-labelledby="conoceme-title" className="relative overflow-hidden bg-[#04213C] text-white">
      {/* Fotografía panorámica de fondo del malecón con Ramón Garay y medalla municipal como en Canva */}
      <div className="absolute inset-0">
        <img
          src="/img/hero-alcalde-malecon.jpg"
          alt="Ramón Ricardo Garay León con la medalla municipal frente al malecón y el mar de La Punta"
          width="1600"
          height="900"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-right-top lg:w-[66%] lg:ml-auto"
        />
        {/* Degradado marino profundo a la izquierda que se funde con el mar y el malecón a la derecha */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04213C] from-32% via-[#062C50]/90 via-48% to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#04213C] via-[#04213C]/85 to-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="pb-4 lg:col-span-6 lg:pb-12">
            <p
              style={{ '--delay': '0ms' }}
              className="hero-stagger-item text-sm font-bold uppercase tracking-[0.26em] text-white/95 sm:text-base"
            >
              CONÓCEME
            </p>

            <h1
              id="conoceme-title"
              className="mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]"
            >
              <span className="block">
                <span className="hero-word-mask">
                  <span style={{ '--word-delay': '0ms' }} className="hero-word-inner">
                    Ramón
                  </span>
                </span>{' '}
                <span className="hero-word-mask">
                  <span style={{ '--word-delay': '70ms' }} className="hero-word-inner">
                    Ricardo
                  </span>
                </span>
              </span>
              <span className="block">
                <span className="hero-word-mask">
                  <span style={{ '--word-delay': '140ms' }} className="hero-word-inner">
                    Garay
                  </span>
                </span>{' '}
                <span className="hero-word-mask">
                  <span style={{ '--word-delay': '210ms' }} className="hero-word-inner">
                    León
                  </span>
                </span>
              </span>
            </h1>

            <p
              style={{ '--delay': '180ms' }}
              className="hero-stagger-item mt-3 text-xl font-bold text-[#66B8E8] sm:text-2xl"
            >
              {MAYOR_PROFILE.role}
            </p>

            <p
              style={{ '--delay': '260ms' }}
              className="hero-stagger-item mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-[1.08rem]"
            >
              {MAYOR_PROFILE.heroIntro}
            </p>

            <p
              style={{ '--delay': '330ms' }}
              className="hero-stagger-item mt-5 text-xl font-extrabold text-[#F6C826] sm:text-2xl"
            >
              {SLOGAN}
            </p>

            <div style={{ '--delay': '400ms' }} className="hero-stagger-item mt-6">
              <button
                type="button"
                onClick={openStory}
                className="touch-target m-btn group inline-flex items-center gap-3 rounded-2xl bg-[#F6C826] px-7 py-3.5 text-base font-extrabold text-[#04213C] shadow-xl hover:bg-[#E5B716] focus-visible:outline-2 focus-visible:outline-white sm:text-lg"
              >
                <span>Ver mi historia completa</span>
                <ArrowRight className="m-arrow-icon h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* En móvil mostramos la imagen completa para que siempre se vea el alcalde con la medalla */}
          <div className="hero-photo-settle lg:col-span-6 lg:min-h-[430px]">
            <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl lg:hidden">
              <img
                src="/img/hero-alcalde-malecon.jpg"
                alt="Ramón Ricardo Garay León, Alcalde distrital de La Punta"
                width="798"
                height="600"
                className="h-72 w-full object-cover object-top sm:h-88"
              />
            </div>
          </div>
        </div>

        {/* 4 Tarjetas inferiores crema (#FAF7F0) con ícono lineal + línea divisoria amarilla vertical como en Canva */}
        <div className="relative z-10 mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MAYOR_PROFILE.previewCards.map((card, idx) => {
            const IconComponent = CARD_ICONS[card.icon] || IconObras;
            return (
              <Reveal key={card.id} variant="up" delay={idx * 80}>
                <a
                  href={card.targetHref}
                  className="gpu-card group flex h-full items-center gap-3.5 rounded-[1.25rem] bg-[#FAF7F0] px-4 py-4 text-[#04213C] shadow-xl ring-1 ring-[#04213C]/10 hover:ring-2 hover:ring-[#F6C826]"
                >
                  <IconComponent />
                  <span aria-hidden="true" className="h-14 w-[2px] shrink-0 rounded-full bg-[#F6C826]" />
                  <span className="min-w-0">
                    <strong className="block text-[15px] font-extrabold leading-tight text-[#04213C]">
                      {card.title}
                    </strong>
                    <span className="mt-1 block text-xs leading-snug text-[#04213C]/85">
                      {card.line1 || card.subtitle}
                    </span>
                    {card.line2 && (
                      <span className="block text-xs leading-snug text-[#04213C]/85">{card.line2}</span>
                    )}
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
