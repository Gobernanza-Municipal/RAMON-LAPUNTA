import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MoveVertical, Play, X } from 'lucide-react';
import { MEDIOS_INTRO, calculateReadingTime } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useMedios } from './useMedios.hook.js';

export function MediosView() {
  const {
    items,
    activeIndex,
    setActiveIndex,
    centerItem,
    leftItem,
    rightItem,
    prev,
    next,
    dialogRef,
    selectedItem,
    openItem,
    closeItem
  } = useMedios();

  // Vertical drag state for mobile phone view with velocity flick & damping (Emil Kowalski RECIPES.md)
  const [dragY, setDragY] = useState(0);
  const [isDraggingY, setIsDraggingY] = useState(false);
  const dragStartYRef = useRef(0);
  const dragStartTimeRef = useRef(0);
  const movedYRef = useRef(false);

  const handlePointerDownY = (e) => {
    if (isDraggingY) return;
    dragStartYRef.current = e.clientY;
    dragStartTimeRef.current = Date.now();
    movedYRef.current = false;
    setIsDraggingY(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMoveY = (e) => {
    if (!isDraggingY) return;
    const dy = e.clientY - dragStartYRef.current;
    if (Math.abs(dy) > 6) movedYRef.current = true;
    const sign = Math.sign(dy);
    const abs = Math.abs(dy);
    const damped = abs <= 90 ? abs : 90 + (abs - 90) * 0.35;
    setDragY(sign * Math.min(145, damped));
  };

  const handlePointerUpY = (e) => {
    if (!isDraggingY) return;
    const dy = (e?.clientY ?? dragStartYRef.current) - dragStartYRef.current;
    const elapsed = Math.max(1, Date.now() - dragStartTimeRef.current);
    const velocity = Math.abs(dy) / elapsed;
    setIsDraggingY(false);
    if (dragY < -40 || (dy < -16 && velocity > 0.14)) {
      next();
    } else if (dragY > 40 || (dy > 16 && velocity > 0.14)) {
      prev();
    }
    setDragY(0);
  };

  return (
    <section id="medios" aria-labelledby="medios-title" className="below-fold-section relative overflow-hidden bg-[#E7F4FC] py-16 text-[#04213C]">
      <div className="absolute inset-0">
        <img
          src="/img/la-punta-hero-mar.jpg"
          alt="Cielo y litoral marino de La Punta"
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#E7F4FC]/90 via-[#E7F4FC]/70 to-[#FAF7F2]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">07 · Blog y medios</p>
          <h2 id="medios-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Blog y medios
          </h2>
          <p className="mt-1 text-sm font-bold text-[#073358]">Entrevistas y presentaciones de Ramón Garay</p>
          <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-[#F5B800]" />
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{MEDIOS_INTRO}</p>
        </Reveal>

        <Reveal variant="scale" delay={100} className="mt-10 flex flex-col items-center justify-center gap-6 lg:flex-row">
          {/* Botón previo en escritorio */}
          <button
            type="button"
            onClick={prev}
            aria-label="Publicación anterior"
            className="touch-target hidden items-center justify-center rounded-full bg-white text-[#04213C] shadow-md transition hover:scale-105 hover:bg-[#F5B800] lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Tarjeta lateral izquierda (visible solo en pantallas grandes) */}
          <article
            key={`left-${leftItem.slug}`}
            className="animate-panel-enter gpu-card group hidden w-full max-w-xs overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 lg:block"
          >
            <div className="overflow-hidden">
              <img src={leftItem.image} alt={leftItem.title} loading="lazy" className="img-zoom aspect-[16/9] w-full object-cover object-top" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-extrabold leading-snug">{leftItem.title}</h3>
              <p className="mt-1 border-l-4 border-[#F5B800] pl-2.5 text-xs font-semibold text-slate-600">{leftItem.category}</p>
              <button
                type="button"
                onClick={() => openItem(leftItem)}
                className="touch-target mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-4 py-2 text-xs font-extrabold text-[#04213C] transition hover:bg-[#E0A600]"
              >
                <span>{leftItem.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Smartphone realista central */}
          <div
            onPointerDown={handlePointerDownY}
            onPointerMove={handlePointerMoveY}
            onPointerUp={handlePointerUpY}
            onPointerCancel={handlePointerUpY}
            style={{ touchAction: 'none' }}
            className={`relative mx-auto w-full max-w-[310px] select-none ${isDraggingY ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {/* Chasis exterior del teléfono (Bisel metálico, botones y reflejos) */}
            <div className="relative overflow-hidden rounded-[3.2rem] border-[10px] border-[#1e293b] bg-slate-900 shadow-[0_25px_60px_-15px_rgba(4,33,60,0.6),0_0_0_1px_rgba(255,255,255,0.15)] ring-2 ring-slate-800">
              {/* Botón de encendido y volumen en el borde simulado */}
              <div className="pointer-events-none absolute -left-3 top-24 h-12 w-1 rounded-l-md bg-slate-600" />
              <div className="pointer-events-none absolute -left-3 top-40 h-16 w-1 rounded-l-md bg-slate-600" />
              <div className="pointer-events-none absolute -right-3 top-28 h-14 w-1 rounded-r-md bg-slate-600" />

              {/* Dynamic Island / Cámara frontal punch-hole */}
              <div className="absolute inset-x-0 top-3 z-30 flex justify-center">
                <div className="flex h-4 w-20 items-center justify-center rounded-full bg-black px-2 shadow-sm">
                  <div className="h-2 w-2 rounded-full bg-[#0a192f] ring-1 ring-slate-700" />
                  <div className="ml-2 h-1.5 w-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
                </div>
              </div>

              {/* Pantalla del teléfono */}
              <div
                style={{
                  transform: `translate3d(0, ${dragY * 0.75}px, 0)`,
                  transition: isDraggingY ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                className="relative h-[490px] overflow-hidden bg-[#04213C] text-white"
              >
                <img
                  src={centerItem.image}
                  alt={centerItem.title}
                  draggable={false}
                  loading="lazy"
                  className="img-zoom pointer-events-none h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04213C] via-[#04213C]/50 to-transparent" />

                {/* Contenido en la pantalla del celular */}
                <div className="absolute inset-x-0 bottom-0 p-5 pt-8 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (!movedYRef.current) openItem(centerItem);
                    }}
                    aria-label={`${centerItem.ctaLabel}: ${centerItem.title}`}
                    className="maritime-ripple relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5B800] text-[#04213C] shadow-xl transition-transform hover:scale-110 active:scale-95"
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                  </button>
                  <span className="inline-block rounded-full bg-[#F5B800]/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FDE047]">
                    {centerItem.category}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold leading-tight">{centerItem.title}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      if (!movedYRef.current) openItem(centerItem);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-[#F5B800] hover:text-[#04213C]"
                  >
                    <span>{centerItem.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Barra inferior de inicio (Home indicator) */}
              <div className="absolute inset-x-0 bottom-2 z-30 flex justify-center pointer-events-none">
                <div className="h-1 w-28 rounded-full bg-white/60" />
              </div>
            </div>

            {/* Indicador para móvil de arrastre vertical */}
            <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-semibold text-slate-500 lg:hidden">
              <MoveVertical className="h-3.5 w-3.5 text-[#0D5E8C]" aria-hidden="true" />
              <span>Desliza arriba o abajo para cambiar publicación</span>
            </p>
          </div>

          {/* Tarjeta lateral derecha (visible solo en pantallas grandes) */}
          <article
            key={`right-${rightItem.slug}`}
            className="animate-panel-enter gpu-card group hidden w-full max-w-xs overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 lg:block"
          >
            <div className="overflow-hidden">
              <img src={rightItem.image} alt={rightItem.title} loading="lazy" className="img-zoom aspect-[16/9] w-full object-cover object-top" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-extrabold leading-snug">{rightItem.title}</h3>
              <p className="mt-1 border-l-4 border-[#F5B800] pl-2.5 text-xs font-semibold text-slate-600">{rightItem.category}</p>
              <button
                type="button"
                onClick={() => openItem(rightItem)}
                className="touch-target mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-4 py-2 text-xs font-extrabold text-[#04213C] transition hover:bg-[#E0A600]"
              >
                <span>{rightItem.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Botón siguiente en escritorio */}
          <button
            type="button"
            onClick={next}
            aria-label="Siguiente publicación"
            className="touch-target hidden items-center justify-center rounded-full bg-white text-[#04213C] shadow-md transition hover:scale-105 hover:bg-[#F5B800] lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </Reveal>

        {/* Paginadores inferiores */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Destacar ${item.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={`h-3 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-7 bg-[#F5B800]' : 'w-3 bg-[#04213C]/25'
              }`}
            />
          ))}
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="medio-modal-title">
        {selectedItem && (
          <div className="w-full overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
            <div className="relative">
              <img src={selectedItem.image} alt={selectedItem.title} className="max-h-64 w-full object-cover object-top" />
              <button
                type="button"
                onClick={closeItem}
                aria-label="Cerrar publicación"
                className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-[#04213C]/85 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0D5E8C]">
                <span className="rounded-full bg-[#F5B800] px-3 py-0.5 text-[#04213C]">{selectedItem.outlet}</span>
                <span>{selectedItem.date}</span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {calculateReadingTime(selectedItem.body)} min de lectura
                </span>
              </div>
              <h1 id="medio-modal-title" className="mt-3 text-2xl font-extrabold">{selectedItem.title}</h1>
              <p className="mt-3 text-sm font-semibold text-slate-700">{selectedItem.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{selectedItem.body}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
