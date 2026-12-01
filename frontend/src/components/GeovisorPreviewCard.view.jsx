import React from 'react';
import { Compass, ExternalLink, Grid2x2, Layers, MapPin } from 'lucide-react';

export function GeovisorPreviewCard({
  title = 'Geovisor de La Punta',
  subtitle = 'Explora en una ventana dedicada el mapa interactivo con los sectores del distrito, el perímetro de Poza de la Arenilla y la lista georreferenciada de obras.',
  activeLabel,
  activeSector,
  coords,
  href = '/?vista=geovisor',
  image = '/img/la-punta-hero-mar.jpg'
}) {
  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] p-6 text-white shadow-xl">
      <div className="absolute inset-0">
        <img
          src={image}
          alt="Vista costera del distrito de La Punta para el Geovisor"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#04213C]/95 via-[#07345A]/85 to-[#0D5E8C]/75"
        />
      </div>

      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#04213C] shadow">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Geovisor · La Punta</span>
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-sky-100/90">{subtitle}</p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <Grid2x2 className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
            <p className="mt-1.5 text-xs font-extrabold">Sectores trazados</p>
            <p className="text-[11px] text-sky-100/80">La Punta y Humedal Poza de la Arenilla</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-[#14B8C4]" aria-hidden="true" />
            <p className="mt-1.5 text-xs font-extrabold">Lista de obras</p>
            <p className="text-[11px] text-sky-100/80">Puntos georreferenciados y Plan Verano</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <Layers className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
            <p className="mt-1.5 text-xs font-extrabold">Satélite y Mapa</p>
            <p className="text-[11px] text-sky-100/80">Trazado de coordenadas en vivo</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
        {activeLabel && (
          <div className="min-w-0 text-xs">
            <p className="font-extrabold text-[#F5B800]">{activeLabel}</p>
            {activeSector && (
              <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-sky-100/85">
                <MapPin className="h-3 w-3 shrink-0 text-[#14B8C4]" aria-hidden="true" />
                <span className="truncate">{activeSector}</span>
              </p>
            )}
            {Array.isArray(coords) && coords.length >= 2 && (
              <p className="mt-0.5 font-mono text-[10px] text-sky-200/75">
                {coords[0].toFixed(4)}, {coords[1].toFixed(4)}
              </p>
            )}
          </div>
        )}

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-target m-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F5B800] px-5 py-3 text-xs font-extrabold text-[#04213C] shadow-xl ring-2 ring-white/80 hover:bg-[#E0A600] sm:text-sm"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Abrir Geovisor</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
