import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Hand, MapPin, Calendar, X } from 'lucide-react';
import { GALERIA_INTRO } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useGaleria } from './useGaleria.hook.js';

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

  // Damping past boundaries (Emil Kowalski RECIPES.md: Drag to dismiss / Friction, not a wall)
  const dampDelta = (delta) => {
    const sign = Math.sign(delta);
    const abs = Math.abs(delta);
    const damped = abs <= 120 ? abs : 120 + (abs - 120) * 0.35;
    return sign * Math.min(220, damped);
  };

  const handlePointerDown = (e) => {
    if (dragStateRef.current.active) return; // Multi-touch protection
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
      className="below-fold-section bg-gradient-to-b from-white via-[#F0F9FF] to-[#FAF7F2] py-16 text-[#04213C]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">06 · Galería</p>
          <h2 id="galeria-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            La Punta en imágenes
          </h2>
          <p className="mt-1 text-sm font-semibold text-slate-600">Ramón Garay y los vecinos de La Punta</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{GALERIA_INTRO}</p>

          <button
            type="button"
            onClick={() => setShowAlbums((prev) => !prev)}
            aria-expanded={showAlbums}
            className="touch-target group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-5 py-2.5 text-xs font-extrabold text-[#04213C] shadow-sm transition hover:bg-[#E0A600]"
          >
            <span>{showAlbums ? 'Ocultar álbumes' : 'Ver álbumes'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>

          {showAlbums && (
            <div className="animate-panel-enter mt-4 flex flex-wrap justify-center gap-2">
              {albums.map((album) => (
                <button
                  key={album}
                  type="button"
                  onClick={() => selectAlbum(album)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${activeAlbum === album
                    ? 'scale-105 bg-[#04213C] text-white shadow'
                    : 'border border-[#04213C]/20 bg-white text-[#04213C] hover:bg-slate-100'
                    }`}
                >
                  {album}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal variant="scale" delay={100} className="mt-8">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{ touchAction: 'pan-y' }}
            className={`relative mx-auto h-[230px] w-full overflow-hidden select-none [perspective:1200px] sm:h-[300px] md:h-[340px] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
          >
            {photos.map((photo, idx) => {
              let offset = idx - activeIndex;
              if (photos.length > 2) {
                const half = Math.floor(photos.length / 2);
                if (offset > half) offset -= photos.length;
                if (offset < -half) offset += photos.length;
              }
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const stepPx = 230;
              const xPos = offset * stepPx + dragOffset * 0.85;
              const rotateY = offset * -28 + dragOffset / 20;
              const scale = isCenter ? 1 : Math.max(0.68, 1 - absOffset * 0.16);
              const opacity = absOffset > 3 ? 0 : isCenter ? 1 : absOffset === 1 ? 0.92 : 0.65;
              const zIndex = 30 - absOffset * 8;

              // Trapezoidal perspective clip like the Canva whiteboard mockup
              let clipPath = 'none';
              if (offset === -2) {
                clipPath = 'polygon(0% 12%, 100% 28%, 100% 72%, 0% 88%)';
              } else if (offset === -1) {
                clipPath = 'polygon(0% 6%, 100% 16%, 100% 84%, 0% 94%)';
              } else if (offset === 0) {
                clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
              } else if (offset === 1) {
                clipPath = 'polygon(0% 16%, 100% 6%, 100% 94%, 0% 84%)';
              } else if (offset === 2) {
                clipPath = 'polygon(0% 28%, 100% 12%, 100% 88%, 0% 72%)';
              }

              return (
                <button
                  key={photo.slug}
                  type="button"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${photos.length}: ${photo.title}`}
                  onClick={() => handleCardClick(photo, idx, isCenter)}
                  style={{
                    zIndex,
                    opacity,
                    clipPath,
                    pointerEvents: absOffset > 3 ? 'none' : 'auto',
                    transform: `translate3d(calc(-50% + ${xPos}px), -50%, 0) rotateY(${rotateY}deg) scale(${scale})`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, clip-path 420ms ease'
                  }}
                  className={`group absolute left-1/2 top-1/2 w-[72vw] max-w-[340px] overflow-hidden rounded-xl shadow-2xl focus-visible:outline-2 focus-visible:outline-[#0D5E8C] sm:w-[320px] md:w-[350px] ${
                    isCenter ? 'ring-4 ring-[#F5B800]' : 'ring-1 ring-black/20'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="img-zoom pointer-events-none aspect-[16/10] w-full object-cover object-center"
                  />
                  {isCenter && (
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#04213C]/85 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                      Ampliar foto
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <Hand className="h-3.5 w-3.5 text-[#0D5E8C]" aria-hidden="true" />
            <span>Arrastra con el mouse o desliza para recorrer la galería</span>
          </p>
        </Reveal>

        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Fotografía anterior"
            className="touch-target flex items-center justify-center rounded-full border border-[#04213C]/20 bg-white text-[#04213C] shadow-sm transition hover:scale-105 hover:bg-[#F5B800]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar fotografía">
            {photos.map((photo, idx) => (
              <button
                key={photo.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ir a ${photo.title}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-3 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-7 bg-[#F5B800]' : 'w-3 bg-slate-300 hover:bg-slate-400'
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente fotografía"
            className="touch-target flex items-center justify-center rounded-full border border-[#04213C]/20 bg-white text-[#04213C] shadow-sm transition hover:scale-105 hover:bg-[#F5B800]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div key={currentPhoto.slug} className="animate-panel-enter mt-5 text-center" role="status" aria-live="polite">
          <h3 className="text-base font-extrabold text-[#04213C]">{currentPhoto.title}</h3>
          <p className="mt-1 text-xs font-medium text-slate-600">
            {currentPhoto.date} · {currentPhoto.location}
          </p>
          <p className="mt-2 text-[11px] text-slate-500">Fotografías · {currentPhoto.credit}</p>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="galeria-lightbox-title">
        {lightboxPhoto && (
          <div className="w-full overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
            <div className="relative">
              <img src={lightboxPhoto.image} alt={lightboxPhoto.alt} className="max-h-[60dvh] w-full object-cover" />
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
