import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { RECONOCIMIENTOS_LIST, SLOGAN } from '@ramon-lapunta/shared';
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
      className="below-fold-section relative overflow-hidden bg-[#04213C] py-12 text-white lg:py-16"
    >
      {/* Fondo marino desenfocado a la izquierda que se funde con azul marino profundo #04213C a la derecha como en Canva */}
      <div className="absolute inset-0">
        <img
          src="/img/alcalde-sello.jpg"
          alt="Fondo del mar y malecón de La Punta"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left opacity-45 blur-[2px] lg:w-3/5"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04213C]/35 via-[#04213C]/90 via-46% to-[#04213C]"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 sm:px-6 lg:grid-cols-12">
        {/* Columna izquierda: Ramón Garay sosteniendo el Sello Municipal sin caja que lo encierre, igual a Canva */}
        <Reveal variant="left" className="relative flex justify-center lg:col-span-5 lg:-mb-16">
          <figure className="relative w-full max-w-md lg:max-w-none">
            <img
              src="/img/alcalde-reconocimiento-canva.png"
              alt="Ramón Garay sosteniendo el reconocimiento Sello Municipal frente al mar de La Punta"
              loading="lazy"
              decoding="async"
              className="mx-auto block w-full object-contain object-bottom drop-shadow-[0_24px_32px_rgba(4,33,60,0.85)]"
            />
            <figcaption className="absolute bottom-4 left-6 text-xs italic text-white/90 lg:bottom-20">
              Imagen ilustrativa
            </figcaption>
          </figure>
        </Reveal>

        {/* Columna derecha: Título grande, subtítulo amarillo, línea de tiempo amarilla con nodos y acordeón fiel a Canva */}
        <Reveal variant="right" delay={100} className="lg:col-span-7 lg:pb-4">
          <h2
            id="reconocimientos-title"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Reconocimientos
          </h2>
          <p className="mt-1 text-lg font-extrabold text-[#F6C826] sm:text-2xl">
            El trabajo detrás de cada distinción
          </p>

          <div className="relative mt-7 pl-9 sm:pl-11">
            {/* Línea vertical amarilla continua entre los nodos */}
            <div
              aria-hidden="true"
              className="
                absolute bottom-6 left-[11px] top-6 w-[3px] bg-[#F6C826]
                sm:left-[13px]
              "
            />

            <div className="space-y-4">
              {RECONOCIMIENTOS_LIST.map((item) => {
                const isOpen = openSlug === item.slug;
                return (
                  <div key={item.slug} className="relative">
                    {/* Nodo circular en la línea de tiempo (doble aro amarillo cuando está activo) */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-9 top-3.5 flex items-center justify-center rounded-full transition-all sm:-left-11 ${
                        isOpen
                          ? 'h-7 w-7 border-[3px] border-[#F6C826] bg-[#FAF5E8] shadow-[0_0_0_4px_rgba(246,200,38,0.28)]'
                          : 'left-[-33px] sm:left-[-41px] h-5 w-5 border-[3px] border-[#F6C826] bg-[#FAF5E8]'
                      }`}
                    >
                      {isOpen && <span className="h-2.5 w-2.5 rounded-full bg-[#F6C826]" />}
                    </span>

                    {/* Barra de título de cada distinción */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.slug)}
                      aria-expanded={isOpen}
                      className={`touch-target m-btn flex w-full items-center justify-between gap-4 rounded-xl px-5 py-3.5 text-left text-base font-extrabold transition-all sm:text-xl ${
                        isOpen
                          ? 'bg-[#F6C826] text-[#04213C] shadow-lg'
                          : 'border-[1.5px] border-white/85 bg-[#04213C]/75 text-white hover:border-[#F6C826]'
                      }`}
                    >
                      <span>{item.title}</span>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                      )}
                    </button>

                    {/* Tarjeta crema desplegable con botón X en la esquina superior derecha como en Canva */}
                    {isOpen && (
                      <div className="animate-panel-enter relative mt-1.5 rounded-2xl bg-[#FAF5E8] p-5 pr-12 text-[#04213C] shadow-xl sm:p-6 sm:pr-14">
                        <button
                          type="button"
                          onClick={() => setOpenSlug(null)}
                          aria-label={`Cerrar detalle de ${item.title}`}
                          className="
                            absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full
                            text-[#04213C] transition hover:bg-[#04213C]/10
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
                    )}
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
