import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { RECONOCIMIENTOS_INTRO, RECONOCIMIENTOS_LIST, RECONOCIMIENTOS_TITULAR, SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

export function ReconocimientosView() {
  const [openSlug, setOpenSlug] = useState('sello-municipal-platinum-2025');

  const toggleItem = (slug) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section
      id="reconocimientos"
      aria-labelledby="reconocimientos-title"
      className="below-fold-section relative overflow-hidden bg-[#03203A] py-12 text-white lg:py-16"
    >
      {/* CAPA 1 (FONDO SEPARADO): Litoral costero de La Punta desenfocado a la izquierda fundiéndose con azul marino #03203A a la derecha */}
      <div className="absolute inset-0">
        <img
          src="/img/reconocimientos-fondo-limpio.jpg"
          alt="Fondo costero y marítimo de La Punta"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 sm:px-6 lg:grid-cols-12">
        {/* CAPA 2 (PERSONAJE SEPARADO EN PNG TRANSPARENTE): Ramón Garay sosteniendo el Sello Municipal */}
        <Reveal variant="left" className="relative flex justify-center lg:col-span-5 lg:-mb-16">
          <figure className="relative w-full max-w-md lg:max-w-none">
            <img
              src="/img/alcalde-reconocimiento-cutout.png"
              alt="Ramón Garay sosteniendo el reconocimiento Sello Municipal frente al mar de La Punta"
              loading="lazy"
              decoding="async"
              className="mx-auto block w-full select-none object-contain object-bottom drop-shadow-[0_24px_34px_rgba(3,32,58,0.85)] transition-transform duration-500 hover:scale-[1.015]"
            />
          </figure>
        </Reveal>

        {/* CAPA 3 (CUADROS Y LÍNEA DE TIEMPO CON TRANSICIÓN Y ANIMACIÓN GPU FLUIDA) */}
        <Reveal variant="right" delay={100} className="lg:col-span-7 lg:pb-4">
          <h2
            id="reconocimientos-title"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Reconocimientos
          </h2>
          <p className="mt-1 text-lg font-extrabold text-[#F6C826] sm:text-2xl">
            {RECONOCIMIENTOS_TITULAR}
          </p>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            {RECONOCIMIENTOS_INTRO}
          </p>

          <div className="relative mt-7 pl-9 sm:pl-11">
            {/* Línea vertical amarilla animada entre los nodos */}
            <div
              aria-hidden="true"
              className="
                absolute bottom-6 left-[11px] top-6 w-[3px] origin-top
                bg-gradient-to-b from-[#F6C826] via-[#FDE047] to-[#F6C826]
                transition-transform duration-700
                sm:left-[13px]
              "
            />

            <div className="space-y-4">
              {RECONOCIMIENTOS_LIST.map((item, idx) => {
                const isOpen = openSlug === item.slug;
                return (
                  <div
                    key={item.slug}
                    style={{ '--stagger': idx }}
                    className="stagger-card relative"
                  >
                    {/* Nodo circular con transición suave y pulso sonar cuando está activo */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.slug)}
                      aria-label={`Alternar ${item.title}`}
                      className={`absolute -left-9 top-3.5 flex items-center justify-center rounded-full transition-all duration-300 sm:-left-11 ${isOpen
                        ? 'h-7 w-7 scale-110 border-[3px] border-[#F6C826] bg-[#FAF5E8] shadow-[0_0_0_5px_rgba(246,200,38,0.3)]'
                        : 'left-[-33px] sm:left-[-41px] h-5 w-5 border-[3px] border-[#F6C826] bg-[#FAF5E8] hover:scale-110'
                        }`}
                    >
                      <span
                        className={`rounded-full bg-[#F6C826] transition-transform duration-300 ${isOpen ? 'h-2.5 w-2.5 scale-100' : 'h-2 w-2 scale-0'
                          }`}
                      />
                    </button>

                    {/* Barra de título con transición de color, elevación y rotación de ícono */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.slug)}
                      aria-expanded={isOpen}
                      className={`touch-target m-btn flex w-full items-center justify-between gap-4 rounded-xl px-5 py-3.5 text-left text-base font-extrabold transition-all duration-300 sm:text-xl ${isOpen
                        ? 'bg-[#F6C826] text-[#04213C] shadow-lg ring-2 ring-[#F6C826]'
                        : 'border-[1.5px] border-white/85 bg-[#04213C]/75 text-white hover:translate-x-1 hover:border-[#F6C826] hover:bg-[#073358]/85'
                        }`}
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 stroke-[2.5] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#04213C]' : 'rotate-0 text-white'
                          }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Contenedor animado con transición suave CSS Grid (0fr -> 1fr) + opacidad y desplazamiento */}
                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'mt-1.5 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`relative rounded-2xl bg-[#FAF5E8] p-5 pr-12 text-[#04213C] shadow-xl transition-transform duration-350 sm:p-6 sm:pr-14 ${isOpen ? 'translate-y-0 scale-100' : '-translate-y-2 scale-[0.98]'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenSlug(null)}
                            tabIndex={isOpen ? 0 : -1}
                            aria-label={`Cerrar detalle de ${item.title}`}
                            className="
                              absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full
                              text-[#04213C] transition hover:rotate-90 hover:bg-[#04213C]/10
                            "
                          >
                            <X className="h-5 w-5 stroke-[2.4]" />
                          </button>

                          <h3 className="text-base font-extrabold text-[#04213C] sm:text-lg">El logro</h3>
                          <p className="mt-0.5 text-sm font-medium text-[#04213C]/90 sm:text-base">
                            {item.achievement}
                          </p>

                          <h3 className="mt-3.5 text-base font-extrabold text-[#04213C] sm:text-lg">
                            ¿Cómo se obtuvo?
                          </h3>
                          <p className="mt-0.5 text-sm leading-relaxed text-[#04213C]/90 sm:text-base">
                            {item.howObtained}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-7 text-xl font-extrabold text-[#F6C826] sm:text-2xl">{SLOGAN}</p>
        </Reveal>
      </div>
    </section>
  );
}
