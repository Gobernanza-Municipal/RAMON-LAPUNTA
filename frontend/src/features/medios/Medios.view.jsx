import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MoveVertical, Play, X } from 'lucide-react';
import { calculateReadingTime } from '@ramon-lapunta/shared';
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
    <section
      id="medios"
      aria-labelledby="medios-title"
      className="below-fold-section relative overflow-hidden bg-[#E7F4FC] py-14 text-[#04213C]"
    >
      {/* Fondo costero luminoso de La Punta como en Canva */}
      <div className="absolute inset-0">
        <img
          src="/img/alcalde-retrato.jpg"
          alt="Cielo y litoral marino de La Punta"
          loading="lazy"
          className="h-full w-full object-cover object-right opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#E6F4FC]/95 via-[#EBF6FC]/80 to-[#FAF7F2]/95" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <h2
            id="medios-title"
            className="text-4xl font-extrabold tracking-tight text-[#081F3F] sm:text-5xl"
          >
            Blog y medios
          </h2>
          <p className="mt-2 text-base font-semibold text-[#081F3F] sm:text-xl">
            Entrevistas y presentaciones de Ramón Garay
          </p>
          <div className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-[#F6C826]" />
        </Reveal>

        <Reveal variant="scale" delay={100} className="mt-9 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-7">
          {/* Botón circular blanco izquierdo (<) */}
          <button
            type="button"
            onClick={prev}
            aria-label="Publicación anterior"
            className="touch-target m-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#04213C] shadow-lg hover:bg-[#F6C826] lg:flex"
          >
            <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
          </button>

          {/* Tarjeta lateral izquierda idéntica a Canva */}
          <article
            key={`left-${leftItem.slug}`}
            className="animate-panel-enter gpu-card group hidden w-full max-w-[335px] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_40px_-15px_rgba(4,33,60,0.18)] lg:block"
          >
            <div className="m-zoom overflow-hidden">
              <img
                src={leftItem.image}
                alt={leftItem.title}
                loading="lazy"
                className="img-zoom aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-extrabold leading-tight text-[#081F3F]">{leftItem.title}</h3>
              <p className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#1E3A5F]">
                <span aria-hidden="true" className="inline-block h-4 w-[3px] rounded-full bg-[#F6C826]" />
                <span>{leftItem.category}</span>
              </p>
              <button
                type="button"
                onClick={() => openItem(leftItem)}
                className="touch-target m-btn mt-4 inline-flex items-center gap-2 rounded-full bg-[#F6C826] px-5 py-2 text-xs font-extrabold text-[#04213C] hover:bg-[#E5B716] sm:text-sm"
              >
                <span>{leftItem.ctaLabel}</span>
                <ArrowRight className="m-arrow-icon h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* iPhone central realista idéntico a Canva */}
          <div
            onPointerDown={handlePointerDownY}
            onPointerMove={handlePointerMoveY}
            onPointerUp={handlePointerUpY}
            onPointerCancel={handlePointerUpY}
            style={{ touchAction: 'none' }}
            className={`relative mx-auto w-full max-w-[300px] select-none ${
              isDraggingY ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Chasis de titanio azul oscuro del iPhone con bisel fino y lente frontal centrado como en Canva */}
            <div className="relative overflow-hidden rounded-[2.9rem] border-[7px] border-[#1A2E52] bg-[#0B1930] p-[4px] shadow-[0_28px_55px_-12px_rgba(4,33,60,0.65)] ring-1 ring-white/25">
              {/* Cámara punch-hole superior central exactamente como en Canva */}
              <div className="pointer-events-none absolute inset-x-0 top-3.5 z-30 flex justify-center">
                <div className="h-3.5 w-3.5 rounded-full bg-[#070B12] ring-1 ring-slate-700/80" />
              </div>

              {/* Pantalla del iPhone */}
              <div
                style={{
                  transform: `translate3d(0, ${dragY * 0.75}px, 0)`,
                  transition: isDraggingY ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                className="relative h-[515px] overflow-hidden rounded-[2.45rem] bg-[#04213C] text-white"
              >
                <img
                  src={centerItem.image}
                  alt={centerItem.title}
                  draggable={false}
                  loading="lazy"
                  className="img-zoom pointer-events-none h-full w-full object-cover object-top"
                />
                {/* Degradado oscuro suave en la mitad inferior para legibilidad del titular */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#031528]/95 via-[#04213C]/45 via-48% to-transparent" />

                {/* Botón Play amarillo circular en el centro-bajo del pecho y textos exactamente como en Canva */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-4 pt-8 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (!movedYRef.current) openItem(centerItem);
                    }}
                    aria-label={`${centerItem.ctaLabel}: ${centerItem.title}`}
                    className="maritime-ripple m-btn relative mb-3.5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F6C826] text-[#04213C] shadow-2xl"
                  >
                    <Play className="ml-1 h-7 w-7 fill-[#04213C] text-[#04213C]" aria-hidden="true" />
                  </button>

                  <h3 className="text-2xl font-extrabold leading-[1.12] tracking-tight text-white">
                    {centerItem.title}
                  </h3>

                  <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-white/95 sm:text-sm">
                    <span aria-hidden="true" className="inline-block h-4 w-[3px] rounded-full bg-[#F6C826]" />
                    <span>{centerItem.category}</span>
                  </p>

                  <span className="mt-4 block text-[11px] italic text-white/80">Vista ilustrativa</span>
                </div>
              </div>
            </div>

            <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-semibold text-slate-600 lg:hidden">
              <MoveVertical className="h-3.5 w-3.5 text-[#0D5E8C]" aria-hidden="true" />
              <span>Desliza arriba o abajo para cambiar publicación</span>
            </p>
          </div>

          {/* Tarjeta lateral derecha idéntica a Canva */}
          <article
            key={`right-${rightItem.slug}`}
            className="animate-panel-enter gpu-card group hidden w-full max-w-[335px] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_40px_-15px_rgba(4,33,60,0.18)] lg:block"
          >
            <div className="m-zoom overflow-hidden">
              <img
                src={rightItem.image}
                alt={rightItem.title}
                loading="lazy"
                className="img-zoom aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-extrabold leading-tight text-[#081F3F]">{rightItem.title}</h3>
              <p className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#1E3A5F]">
                <span aria-hidden="true" className="inline-block h-4 w-[3px] rounded-full bg-[#F6C826]" />
                <span>{rightItem.category}</span>
              </p>
              <button
                type="button"
                onClick={() => openItem(rightItem)}
                className="touch-target m-btn mt-4 inline-flex items-center gap-2 rounded-full bg-[#F6C826] px-5 py-2 text-xs font-extrabold text-[#04213C] hover:bg-[#E5B716] sm:text-sm"
              >
                <span>{rightItem.ctaLabel}</span>
                <ArrowRight className="m-arrow-icon h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Botón circular blanco derecho (>) */}
          <button
            type="button"
            onClick={next}
            aria-label="Siguiente publicación"
            className="touch-target m-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#04213C] shadow-lg hover:bg-[#F6C826] lg:flex"
          >
            <ChevronRight className="h-6 w-6 stroke-[2.5]" />
          </button>
        </Reveal>

        {/* 3 puntos paginadores debajo del iPhone como en Canva */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Destacar ${item.title}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`rounded-full transition-all duration-300 ${
                  isSelected ? 'h-3.5 w-3.5 bg-[#F6C826] scale-110' : 'h-2.5 w-2.5 bg-slate-400/75 hover:bg-slate-500'
                }`}
              />
            );
          })}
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
