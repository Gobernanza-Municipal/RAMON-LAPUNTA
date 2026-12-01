import React from 'react';
import { ArrowDown, Bus, ExternalLink, HeartPulse, LifeBuoy, Umbrella } from 'lucide-react';
import { CIFRAS_INTRO, CIFRAS_RESUMEN, CIFRAS_TIMELINE, SLOGAN } from '@ramon-lapunta/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { AnimatedMetric } from '../../components/AnimatedMetric.view.jsx';

const TIMELINE_ICONS = {
  umbrella: Umbrella,
  bus: Bus,
  medical: HeartPulse,
  lifebuoy: LifeBuoy
};

export function CifrasView() {
  return (
    <section id="cifras" aria-labelledby="cifras-title" className="below-fold-section bg-[#FAF7F2] py-16 text-[#04213C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-[#04213C]/10 bg-white shadow-2xl lg:grid lg:grid-cols-12">
          <Reveal variant="left" className="flex flex-col justify-between bg-[#04213C] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full border border-[#14B8C4]/40 bg-[#14B8C4]/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#7DD3FC]">
                05 · Infografías
              </span>
              <h2 id="cifras-title" className="mt-4 text-4xl font-extrabold leading-tight">
                La Punta <span className="block text-[#F5B800]">en cifras</span>
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#7DD3FC]">Servicios e impacto · 2023–2026</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-200">{CIFRAS_INTRO}</p>

              <figure className="group mt-5 overflow-hidden rounded-2xl border border-white/15">
                <div className="overflow-hidden">
                  <img
                    src="/img/mirador-pardo-mar.jpg"
                    alt="Mirador Pardo sobre las olas del mar de La Punta"
                    loading="lazy"
                    decoding="async"
                    className="img-zoom aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="bg-[#073358] px-3 py-1.5 text-center text-[11px] text-slate-300">
                  Mirador Pardo · La Punta frente al mar
                </figcaption>
              </figure>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {CIFRAS_RESUMEN.map((stat) => (
                  <div key={stat.value} className="rounded-xl bg-white/10 p-2.5 text-center transition hover:bg-white/15">
                    <strong className="block text-sm font-extrabold text-[#F5B800]">
                      <AnimatedMetric value={stat.value} />
                    </strong>
                    <span className="mt-0.5 block text-[10px] leading-tight text-slate-200">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="#galeria"
                className="m-btn group inline-flex items-center justify-center gap-2 rounded-full border border-[#F5B800] px-4 py-2 text-xs font-bold text-[#F5B800] hover:bg-[#F5B800] hover:text-[#04213C]"
              >
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                <span>Desplázate para explorar</span>
              </a>
              <p className="text-center text-sm font-extrabold italic text-white/90">{SLOGAN}</p>
            </div>
          </Reveal>

          <div className="bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-7">
            <ol className="relative space-y-5 border-l-2 border-[#F5B800] pl-6">
              {CIFRAS_TIMELINE.map((item, idx) => {
                const Icon = TIMELINE_ICONS[item.icon] || Umbrella;
                return (
                  <li key={item.slug} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-4 h-4 w-4 rounded-full border-2 border-[#F5B800] ${item.highlight ? 'bg-[#F5B800] ring-4 ring-[#F5B800]/25' : 'bg-white'
                        }`}
                    />
                    <Reveal variant="up" delay={idx * 90}>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                        <span className="w-16 shrink-0 pt-2 text-xl font-extrabold text-[#04213C]">{item.year}</span>
                        <article
                          className={`gpu-card flex-1 rounded-2xl p-4 shadow-sm ${item.highlight
                            ? 'bg-[#FDE047] text-[#04213C] ring-2 ring-[#F5B800]'
                            : 'bg-white text-[#04213C] ring-1 ring-slate-200'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#04213C] text-[#F5B800]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="text-base font-extrabold">{item.title}</h3>
                              <p className="text-xs text-slate-700">{item.subtitle}</p>
                            </div>
                          </div>

                          <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            {item.metrics.map((metric) => (
                              <div key={metric.label} className="rounded-xl bg-white/85 p-3">
                                <strong className="block text-lg font-extrabold text-[#04213C]">
                                  <AnimatedMetric value={metric.value} />
                                </strong>
                                <span className="block text-xs font-bold text-[#0D5E8C]">{metric.label}</span>
                                <span className="mt-1 block text-[10px] text-slate-600">
                                  {metric.unit} · {metric.period} · {metric.source}
                                </span>
                              </div>
                            ))}
                          </div>

                          {item.mobilityNote && (
                            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#22D3EE] px-3.5 py-2 text-xs font-bold text-[#04213C]">
                              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>
                                <strong>{item.mobilityNote.title}:</strong> {item.mobilityNote.detail}
                              </span>
                            </div>
                          )}

                          {item.sourceUrl && (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="m-link-draw mt-3 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0D5E8C] hover:text-[#04213C]"
                            >
                              <span>{item.sourceLabel || 'Ver audiencia oficial'}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </article>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
