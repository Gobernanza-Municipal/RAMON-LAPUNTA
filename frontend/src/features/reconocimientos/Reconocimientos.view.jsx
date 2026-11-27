import React from 'react';
import { ChevronDown } from 'lucide-react';
import { RECONOCIMIENTOS_INTRO, RECONOCIMIENTOS_LIST, SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

export function ReconocimientosView() {
  return (
    <section
      id="reconocimientos"
      aria-labelledby="reconocimientos-title"
      className="below-fold-section relative overflow-hidden bg-gradient-to-br from-[#04213C] via-[#073358] to-[#04213C] py-16 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal variant="left" className="relative flex justify-center lg:col-span-5">
          {/* Tarjeta mitad fondo fotográfico del mar con degradado azul al centro como en Canva */}
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#F5B800]/40 bg-[#04213C] shadow-2xl">
            {/* Mitad izquierda: mar de La Punta */}
            <div className="absolute inset-0">
              <img
                src="/img/alcalde-sello.jpg"
                alt="Fondo del mar y malecón de La Punta"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-left"
              />
              {/* Degradado azul horizontal intenso hacia la derecha exactamente como en Canva */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#04213C]/80 to-[#04213C]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04213C] via-transparent to-transparent" />
            </div>

            {/* Recorte del personaje sosteniendo el reconocimiento y medalla */}
            <div className="relative pt-4">
              <img
                src="/img/alcalde-reconocimiento-canva.png"
                alt="Ramón Garay sosteniendo el reconocimiento Sello Municipal frente al mar de La Punta"
                loading="lazy"
                decoding="async"
                className="img-zoom mx-auto aspect-[4/5] w-full object-contain object-bottom drop-shadow-[0_20px_25px_rgba(4,33,60,0.85)]"
              />
            </div>
            <figcaption className="relative border-t border-white/10 bg-[#04213C]/95 px-4 py-2 text-center text-[11px] text-white/80">
              Distinciones institucionales 2024–2026 · La Punta
            </figcaption>
          </div>
        </Reveal>

        <Reveal variant="right" delay={100} className="lg:col-span-7">
          <span className="inline-block rounded-full border border-[#14B8C4]/40 bg-[#14B8C4]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#7DD3FC]">
            04 · Reconocimientos
          </span>
          <h2 id="reconocimientos-title" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Reconocimientos
          </h2>
          <p className="mt-1 text-base font-extrabold text-[#F5B800]">El trabajo detrás de cada distinción</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">{RECONOCIMIENTOS_INTRO}</p>

          <div className="recon-accordion relative mt-6 space-y-3 border-l-2 border-[#F5B800]/70 pl-6">
            {RECONOCIMIENTOS_LIST.map((item) => (
              <details
                key={item.slug}
                name="reconocimientos-lapunta"
                open={item.defaultOpen}
                className="group relative rounded-2xl border border-white/25 bg-[#04213C]/80 transition-all duration-300 open:border-[#F5B800] open:shadow-lg"
              >
                <summary className="touch-target flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-extrabold text-white transition group-open:rounded-b-none group-open:bg-[#F5B800] group-open:text-[#04213C]">
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-[#F5B800] bg-[#04213C] transition-colors group-open:bg-[#F5B800]"
                    />
                    <span>{item.title}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>

                <div className="rounded-b-2xl bg-[#FAF7F2] p-5 text-[#04213C]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D5E8C]">El logro</p>
                  <p className="mt-1 text-sm font-bold">{item.achievement}</p>
                  <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#0D5E8C]">¿Cómo se obtuvo?</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.howObtained}</p>
                  <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-semibold text-slate-600">
                    Entidad otorgante: <strong className="text-[#04213C]">{item.entity}</strong>
                  </p>
                </div>
              </details>
            ))}
          </div>

          <p className="mt-6 text-right text-base font-extrabold text-[#F5B800]">{SLOGAN}</p>
        </Reveal>
      </div>
    </section>
  );
}
