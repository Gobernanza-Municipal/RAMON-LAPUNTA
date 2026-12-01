import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useHablemos } from './useHablemos.hook.js';

const SOCIAL_CHANNELS = [
  {
    name: 'WhatsApp',
    color: '#25D366',
    hoverBg: 'hover:bg-[#20bd5a]',
    href: 'https://wa.me/51999999999?text=Hola%20Alcalde%20Ram%C3%B3n%20Garay,%20le%20escribo%20desde%20la%20web',
    svg: (
      <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    color: 'bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]',
    hoverBg: 'hover:opacity-90',
    href: 'https://www.instagram.com/munilapunta/',
    svg: (
      <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    )
  },
  {
    name: 'Facebook',
    color: '#1877F2',
    hoverBg: 'hover:bg-[#166fe5]',
    href: 'https://www.facebook.com/MuniLaPuntaOficial/',
    svg: (
      <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  },
  {
    name: 'TikTok',
    color: '#000000',
    hoverBg: 'hover:bg-[#222]',
    href: 'https://www.tiktok.com/@munilapunta',
    svg: (
      <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.34 0 .67.06.98.17v-3.5a6.37 6.37 0 00-.98-.08A6.34 6.34 0 003 15.28 6.34 6.34 0 009.34 21.6 6.34 6.34 0 0015.68 15.3V8.76a8.28 8.28 0 004.91 1.6V6.9a4.86 4.86 0 01-1-.21z" />
      </svg>
    )
  }
];

export function HablemosView() {
  const { form, loading, error, success, handleChange, handleSubmit } = useHablemos();

  return (
    <section
      id="hablemos"
      aria-labelledby="hablemos-title"
      className="below-fold-section relative overflow-hidden bg-[#EAF6FC] pt-16 text-[#04213C]"
    >
      {/* CAPA 1 (FONDO SEPARADO EN BUENA CALIDAD): Litoral costero de La Punta con degradado luminoso */}
      <div className="absolute inset-0">
        <img
          src="/img/la-punta-hero-mar.jpg"
          alt="Litoral costero y mar de La Punta"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#EAF6FC]/65 via-[#FAF7F2]/92 via-45% to-[#FEF3C7]/90"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12">
        {/* CAPA 2 (PERSONAJE RECORTADO EN PNG TRANSPARENTE): Ramón Garay sin marco */}
        <Reveal variant="left" className="relative flex justify-center lg:col-span-5 lg:-mb-16">
          <figure className="relative w-full max-w-md lg:max-w-none">
            <img
              src="/img/alcalde-contacto-cutout.png"
              alt="Ramón Garay junto al litoral marino de La Punta"
              width="896"
              height="1200"
              loading="lazy"
              decoding="async"
              className="mx-auto block w-full select-none object-contain object-bottom drop-shadow-[0_18px_28px_rgba(4,33,60,0.28)] transition-transform duration-500 hover:scale-[1.015]"
            />
          </figure>
        </Reveal>

        <Reveal variant="right" delay={100} className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5B800] text-[#04213C] shadow">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">08 · Hablemos</p>
              <h2 id="hablemos-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Vecino, sigamos en contacto
              </h2>
            </div>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-700">
            Gracias por recorrer conmigo el legado de La Punta. Si quieres que sigamos en contacto, déjame tus datos.
          </p>

          <form
            onSubmit={handleSubmit}
            method="POST"
            action="/api/contacto"
            aria-labelledby="hablemos-title"
            className="mt-6 space-y-4 rounded-3xl border border-[#04213C]/10 bg-white/95 p-6 shadow-xl"
          >
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="visually-hidden"
            />

            <div>
              <label htmlFor="contact-fullname" className="block text-xs font-extrabold text-[#04213C]">
                Nombres y apellidos <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <input
                id="contact-fullname"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Ej. María Elena Torres Quispe"
                className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-[#04213C] transition focus-visible:outline-2 focus-visible:outline-[#0D5E8C]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className="block text-xs font-extrabold text-[#04213C]">
                  Correo electrónico <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="vecino@correo.pe"
                  className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-[#04213C] transition focus-visible:outline-2 focus-visible:outline-[#0D5E8C]"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-extrabold text-[#04213C]">
                  Celular (9 dígitos) <span aria-hidden="true" className="text-red-600">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="999888777"
                  className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-[#04213C] transition focus-visible:outline-2 focus-visible:outline-[#0D5E8C]"
                />
              </div>
            </div>

            <fieldset className="space-y-2.5 pt-1">
              <legend className="visually-hidden">Autorizaciones legales obligatorias</legend>
              <div className="flex items-start gap-2.5">
                <input
                  id="accept-terms"
                  name="acceptTerms"
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={handleChange}
                  className="m-check mt-0.5"
                />
                <label htmlFor="accept-terms" className="cursor-pointer text-xs leading-relaxed text-slate-700">
                  He leído y acepto los <strong>Términos y Condiciones del Servicio</strong>.
                </label>
              </div>
              <div className="flex items-start gap-2.5">
                <input
                  id="accept-privacy"
                  name="acceptPrivacy"
                  type="checkbox"
                  checked={form.acceptPrivacy}
                  onChange={handleChange}
                  className="m-check mt-0.5"
                />
                <label htmlFor="accept-privacy" className="cursor-pointer text-xs leading-relaxed text-slate-700">
                  Acepto el uso de mis datos para fines de contacto conforme a la <strong>Política de Privacidad (Ley N° 29733)</strong>.
                </label>
              </div>
            </fieldset>

            {error && (
              <p role="alert" className="coastal-toast rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p role="status" aria-live="polite" className="coastal-toast flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{success}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="touch-target m-btn w-full rounded-full bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-[#04213C] shadow-md hover:bg-[#E0A600] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Registrando tus datos...' : 'Registrar mis datos'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-0.5 w-12 bg-[#F5B800]" aria-hidden="true" />
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#04213C]">Sígueme en redes sociales</p>
              <span className="h-0.5 w-12 bg-[#F5B800]" aria-hidden="true" />
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguir en ${social.name}`}
                  style={!social.color.startsWith('bg-') ? { backgroundColor: social.color } : undefined}
                  className={`touch-target flex h-13 w-13 items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#F5B800] ${social.color.startsWith('bg-') ? social.color : ''
                    } ${social.hoverBg}`}
                >
                  {social.svg}
                </a>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500">Conéctate con los canales y redes oficiales de Ramón Garay.</p>
          </div>
        </Reveal>
      </div>

      <div className="coastal-shimmer relative bg-gradient-to-r from-[#0D5E8C] via-[#14B8C4] to-[#0D5E8C] py-5 text-center text-white">
        <p className="text-lg font-extrabold italic tracking-wide sm:text-xl">{SLOGAN}</p>
      </div>
    </section>
  );
}
