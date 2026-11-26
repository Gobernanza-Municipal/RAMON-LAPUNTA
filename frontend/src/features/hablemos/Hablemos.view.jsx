import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useHablemos } from './useHablemos.hook.js';

const SOCIAL_CHANNELS = [
  { name: 'WhatsApp', short: 'WA', bg: 'bg-[#25D366]', note: 'Enlace oficial pendiente de confirmación' },
  { name: 'Instagram', short: 'IG', bg: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]', note: 'Enlace oficial pendiente de confirmación' },
  { name: 'Facebook', short: 'FB', bg: 'bg-[#1877F2]', note: 'Enlace oficial pendiente de confirmación' },
  { name: 'TikTok', short: 'TT', bg: 'bg-[#0F172A]', note: 'Enlace oficial pendiente de confirmación' }
];

export function HablemosView() {
  const { form, loading, error, success, handleChange, handleSubmit } = useHablemos();

  return (
    <section
      id="hablemos"
      aria-labelledby="hablemos-title"
      className="below-fold-section relative overflow-hidden bg-gradient-to-br from-[#EAF6FC] via-[#FAF7F2] to-[#FEF3C7]/45 pt-16 text-[#04213C]"
    >
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12">
        <Reveal variant="left" className="flex justify-center lg:col-span-5">
          <figure className="group w-full max-w-sm overflow-hidden rounded-3xl border-2 border-white bg-white shadow-2xl">
            <div className="overflow-hidden">
              <img
                src="/img/alcalde-contacto.jpg"
                alt="Ramón Garay junto al litoral marino de La Punta"
                loading="lazy"
                decoding="async"
                className="img-zoom aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            <figcaption className="bg-[#04213C] px-4 py-2.5 text-center text-[11px] font-medium text-white/85">
              Ramón Garay · Cerca de los vecinos de La Punta
            </figcaption>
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
                Sigamos en contacto
              </h2>
            </div>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-700">Déjanos tus datos para mantenernos en contacto.</p>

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
                  className="mt-1 h-4 w-4 accent-[#0D5E8C]"
                />
                <label htmlFor="accept-terms" className="text-xs leading-relaxed text-slate-700">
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
                  className="mt-1 h-4 w-4 accent-[#0D5E8C]"
                />
                <label htmlFor="accept-privacy" className="text-xs leading-relaxed text-slate-700">
                  Acepto el uso de mis datos para fines de contacto conforme a la <strong>Política de Privacidad (Ley N° 29733)</strong>.
                </label>
              </div>
            </fieldset>

            {error && (
              <p role="alert" className="animate-panel-enter rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p role="status" aria-live="polite" className="animate-panel-enter flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{success}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="touch-target w-full rounded-full bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-[#04213C] shadow-md transition hover:-translate-y-0.5 hover:bg-[#E0A600] disabled:cursor-not-allowed disabled:opacity-60"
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
                <button
                  key={social.name}
                  type="button"
                  title={`${social.name} — ${social.note}`}
                  aria-label={`${social.name}: ${social.note}`}
                  className={`touch-target flex h-12 w-12 items-center justify-center rounded-full text-xs font-extrabold text-white shadow-md transition duration-200 hover:-translate-y-1 hover:scale-105 ${social.bg}`}
                >
                  {social.short}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-500">Enlaces oficiales de perfiles pendientes de confirmación.</p>
          </div>
        </Reveal>
      </div>

      <div className="coastal-shimmer relative bg-gradient-to-r from-[#0D5E8C] via-[#14B8C4] to-[#0D5E8C] py-5 text-center text-white">
        <p className="text-lg font-extrabold italic tracking-wide sm:text-xl">{SLOGAN}</p>
      </div>
    </section>
  );
}
