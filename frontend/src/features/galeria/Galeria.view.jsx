import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar, X } from 'lucide-react';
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeAlbum === album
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

        <Reveal variant="scale" delay={100} className="mt-10 flex items-center justify-center gap-3 overflow-hidden py-6 [perspective:1200px]">
          {photos.map((photo, idx) => {
            const offset = idx - activeIndex;
            const isCenter = offset === 0;
            const rotateY = offset * -14;
            const scale = isCenter ? 1 : Math.max(0.78, 1 - Math.abs(offset) * 0.11);

            return (
              <button
                key={photo.slug}
                type="button"
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} de ${photos.length}: ${photo.title}`}
                onClick={() => (isCenter ? openLightbox(photo) : setActiveIndex(idx))}
                style={{ transform: `rotateY(${rotateY}deg) scale(${scale})` }}
                className={`group relative shrink-0 overflow-hidden rounded-2xl shadow-xl transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-[#0D5E8C] ${
                  isCenter
                    ? 'z-20 w-72 ring-4 ring-[#F5B800] sm:w-[26rem]'
                    : 'z-10 hidden w-44 opacity-75 hover:opacity-100 md:block lg:w-52'
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom aspect-[16/10] w-full object-cover object-center"
                />
                {isCenter && (
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#04213C]/85 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    Ampliar foto
                  </span>
                )}
              </button>
            );
          })}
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
                className={`h-3 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-7 bg-[#F5B800]' : 'w-3 bg-slate-300 hover:bg-slate-400'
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
