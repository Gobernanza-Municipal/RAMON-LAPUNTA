import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar, X } from 'lucide-react';
import { GALERIA_INTRO, GALERIA_TITULAR } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useGaleria } from './useGaleria.hook.js';

// Geometría 3D en abanico equilibrado: las tarjetas respetan la proporción real de cada foto sin recorte extremo.
const SLOT_LAYOUT = {
  '-3': { x: -510, w: 185, h: 255, rotateY: 32, scale: 0.9, z: 10 },
  '-2': { x: -355, w: 200, h: 270, rotateY: 22, scale: 0.94, z: 15 },
  '-1': { x: -195, w: 215, h: 285, rotateY: 12, scale: 0.97, z: 20 },
  '0': { x: 0, w: 265, h: 320, rotateY: 0, scale: 1.0, z: 30 },
  '1': { x: 195, w: 215, h: 285, rotateY: -12, scale: 0.97, z: 20 },
  '2': { x: 355, w: 200, h: 270, rotateY: -22, scale: 0.94, z: 15 },
  '3': { x: 510, w: 185, h: 255, rotateY: -32, scale: 0.9, z: 10 }
};

export function GaleriaView() {
  const {
    albums,
    activeAlbum,
    selectAlbum,
    showAlbums,
    setShowAlbums,
    photos,
    activeIndex,
    setActiveIndex,
    currentPhoto,
    goPrev,
    goNext,
    dialogRef,
    lightboxPhoto,
    openLightbox,
    closeLightbox
  } = useGaleria();

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef({ active: false, startX: 0, startTime: 0, moved: false });

  const dampDelta = (delta) => {
    const sign = Math.sign(delta);
    const abs = Math.abs(delta);
    const damped = abs <= 120 ? abs : 120 + (abs - 120) * 0.35;
    return sign * Math.min(220, damped);
  };

  const handlePointerDown = (e) => {
    if (dragStateRef.current.active) return;
    if (e.button !== undefined && e.button !== 0) return;
    dragStateRef.current = { active: true, startX: e.clientX, startTime: Date.now(), moved: false };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const delta = e.clientX - dragStateRef.current.startX;
    if (Math.abs(delta) > 8) {
      dragStateRef.current.moved = true;
    }
    setDragOffset(dampDelta(delta));
  };

  const finishDrag = (e) => {
    if (!dragStateRef.current.active) return;
    const delta = e.clientX - dragStateRef.current.startX;
    const elapsed = Math.max(1, Date.now() - dragStateRef.current.startTime);
    const velocity = Math.abs(delta) / elapsed;
    dragStateRef.current.active = false;
    setIsDragging(false);
    setDragOffset(0);

    if (delta <= -45 || (delta < -18 && velocity > 0.14)) {
      goNext();
    } else if (delta >= 45 || (delta > 18 && velocity > 0.14)) {
      goPrev();
    }
  };

  const handleCardClick = (photo, idx, isCenter) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    if (isCenter) {
      openLightbox(photo);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      aria-roledescription="carousel"
      className="below-fold-section border-t-4 border-[#F6C826] bg-white py-14 text-[#04213C]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0F2C4C] sm:text-sm">GALERÍA</p>
          <h2
            id="galeria-title"
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#04213C] sm:text-5xl"
          >
            {GALERIA_TITULAR}
          </h2>
          <p className="mt-2 text-sm font-medium text-[#415A77] sm:text-base">
            {GALERIA_INTRO}
          </p>

          <button
            type="button"
            onClick={() => setShowAlbums((prev) => !prev)}
            aria-expanded={showAlbums}
            className="touch-target m-btn group mt-4 inline-flex items-center gap-2 rounded-full bg-[#FAD046] px-6 py-2 text-xs font-extrabold text-[#04213C] shadow-sm hover:bg-[#F5B800] sm:text-sm"
          >
            <span>{showAlbums ? 'Ocultar álbumes' : 'Ver álbumes'}</span>
            <ArrowRight className="m-arrow-icon h-4 w-4" aria-hidden="true" />
          </button>

          {showAlbums && (
            <div className="animate-panel-enter mt-4 flex flex-wrap justify-center gap-2">
              {albums.map((album) => (
                <button
                  key={album}
                  type="button"
                  onClick={() => selectAlbum(album)}
                  className={`m-btn rounded-full px-3.5 py-1.5 text-xs font-bold ${activeAlbum === album
                    ? 'bg-[#04213C] text-white shadow'
                    : 'border border-[#04213C]/20 bg-white text-[#04213C] hover:bg-slate-100'
                    }`}
                >
                  {album}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {/* Carrusel 3D en abanico cóncavo donde cada elemento mantiene siempre su marco y bordes redondeados de tarjeta al moverse */}
        <Reveal variant="scale" delay={90} className="mt-4">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{ touchAction: 'pan-y' }}
            className={`relative mx-auto h-[355px] w-full max-w-[1280px] overflow-hidden select-none [perspective:1100px] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
          >
            {photos.map((photo, idx) => {
              let offset = idx - activeIndex;
              if (photos.length > 2) {
                const half = Math.floor(photos.length / 2);
                if (offset > half) offset -= photos.length;
                if (offset < -half) offset += photos.length;
              }

              const clampedKey = String(Math.max(-3, Math.min(3, offset)));
              const slot = SLOT_LAYOUT[clampedKey];
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 3;
              const isWide = Boolean(photo.featured);
              const cardW = isCenter && isWide ? 390 : slot.w;
              const cardH = isCenter && isWide ? 245 : slot.h;
              const xPos = slot.x + dragOffset * 0.72;
              const dynRotateY = slot.rotateY - dragOffset * 0.06;

              return (
                <button
                  key={photo.slug}
                  type="button"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${photos.length}: ${photo.title}`}
                  onClick={() => handleCardClick(photo, idx, isCenter)}
                  style={{
                    width: `${cardW}px`,
                    height: `${cardH}px`,
                    zIndex: slot.z,
                    opacity: isVisible ? 1 : 0,
                    pointerEvents: isVisible ? 'auto' : 'none',
                    transformStyle: 'preserve-3d',
                    transform: `translate3d(calc(-50% + ${xPos}px), -50%, 0) rotateY(${dynRotateY}deg) scale(${slot.scale})`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), width 480ms cubic-bezier(0.22, 1, 0.36, 1), height 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease, box-shadow 380ms ease'
                  }}
                  className={`group absolute left-1/2 top-1/2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_18px_38px_-12px_rgba(4,33,60,0.32)] ring-1 focus-visible:outline-2 focus-visible:outline-[#0D5E8C] ${isCenter ? 'ring-2 ring-[#F6C826]' : 'ring-slate-200/90'
                    }`}
                >
                  <div className="h-full w-full overflow-hidden rounded-xl bg-slate-900">
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="img-zoom pointer-events-none h-full w-full object-cover object-top"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Controles inferiores (<  • • •  >) */}
        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Fotografía anterior"
            className="touch-target m-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF2F7] text-[#04213C] hover:bg-[#FAD046]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar fotografía">
            {photos.map((photo, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={photo.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ir a ${photo.title}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`rounded-full transition-all duration-300 ${isSelected ? 'h-3 w-3 bg-[#F5B800] scale-110' : 'h-2.5 w-2.5 bg-slate-400/70 hover:bg-slate-500'
                    }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente fotografía"
            className="touch-target m-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF2F7] text-[#04213C] hover:bg-[#FAD046]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div key={currentPhoto.slug} className="animate-panel-enter mt-4 text-center" role="status" aria-live="polite">
          <h3 className="text-lg font-extrabold text-[#04213C] sm:text-xl">{currentPhoto.title}</h3>
          <p className="mt-1 text-xs font-medium text-[#415A77] sm:text-sm">
            {currentPhoto.date} · {currentPhoto.location}
          </p>
          <p className="mt-4 text-xs text-[#415A77]">Fotografías · {currentPhoto.credit}</p>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="galeria-lightbox-title">
        {lightboxPhoto && (
          <div className="w-full overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
            <div className="relative">
              <img src={lightboxPhoto.image} alt={lightboxPhoto.alt} className="max-h-[65dvh] w-full object-contain bg-[#04213C]" />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Cerrar foto ampliada"
                className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-[#04213C]/85 text-white hover:bg-[#04213C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold">
                {lightboxPhoto.album}
              </span>
              <h1 id="galeria-lightbox-title" className="mt-2 text-xl font-extrabold">{lightboxPhoto.title}</h1>
              <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#0D5E8C]" aria-hidden="true" />
                  {lightboxPhoto.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#0D5E8C]" aria-hidden="true" />
                  {lightboxPhoto.location}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-500">Crédito: {lightboxPhoto.credit}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
