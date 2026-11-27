import React, { useEffect, useState } from 'react';
import { Anchor, Compass, Award, Images, MessageCircle } from 'lucide-react';

const DESKTOP_LINKS = [
  { id: 'conoceme', href: '#conoceme', label: 'Conóceme' },
  { id: 'impacto', href: '#impacto', label: 'Impacto' },
  { id: 'plan-verano', href: '#plan-verano', label: 'Plan Verano' },
  { id: 'reconocimientos', href: '#reconocimientos', label: 'Reconocimientos' },
  { id: 'cifras', href: '#cifras', label: 'Cifras' },
  { id: 'galeria', href: '#galeria', label: 'Galería' },
  { id: 'medios', href: '#medios', label: 'Blog y medios' }
];

const MOBILE_NAV = [
  { id: 'conoceme', href: '#conoceme', label: 'Inicio', Icon: Anchor },
  { id: 'impacto', href: '#impacto', label: 'Impacto', Icon: Compass },
  { id: 'plan-verano', href: '#plan-verano', label: 'Verano', Icon: Award },
  { id: 'galeria', href: '#galeria', label: 'Galería', Icon: Images },
  { id: 'hablemos', href: '#hablemos', label: 'Hablemos', Icon: MessageCircle }
];

export function NavbarView() {
  const [activeId, setActiveId] = useState('conoceme');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = [...DESKTOP_LINKS.map((l) => l.id), 'hablemos'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? 'border-white/15 bg-[#04213C]/95 shadow-xl'
            : 'border-white/10 bg-[#04213C]/85'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a
            href="#conoceme"
            className="group flex items-center gap-3 text-white focus-visible:outline-2 focus-visible:outline-[#F5B800]"
          >
            <div className="leading-none">
              <span className="block text-[11px] font-semibold tracking-wide text-slate-200 sm:text-xs">
                Municipalidad de
              </span>
              <span className="mt-0.5 block text-lg font-extrabold tracking-tight text-white sm:text-xl">
                La Punta
              </span>
            </div>
            <img
              src="/img/escudo-la-punta.png"
              alt="Escudo de la Municipalidad Distrital de La Punta"
              width="38"
              height="40"
              className="h-10 w-auto object-contain drop-shadow transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
            {DESKTOP_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`m-btn rounded-full px-3.5 py-2 text-xs font-semibold ${
                    isActive
                      ? 'bg-white/15 text-[#F5B800] ring-1 ring-[#F5B800]/50'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#hablemos"
              className={`m-btn ml-2 rounded-full px-4 py-2 text-xs font-extrabold ${
                activeId === 'hablemos'
                  ? 'bg-[#FAF7F2] text-[#04213C] ring-2 ring-[#F5B800]'
                  : 'bg-[#F5B800] text-[#04213C] hover:bg-[#E0A600]'
              }`}
            >
              Hablemos
            </a>
          </nav>
        </div>
      </header>

      <nav
        aria-label="Navegación rápida móvil"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/15 bg-[#04213C]/95 px-2 py-1 backdrop-blur-md lg:hidden"
      >
        {MOBILE_NAV.map(({ id, href, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={href}
              href={href}
              className={`touch-target flex flex-col items-center justify-center rounded-xl px-2 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#F5B800]' : 'text-slate-200 hover:text-[#F5B800]'
              }`}
            >
              <Icon className={`h-5 w-5 transition-transform ${isActive ? 'scale-110' : ''}`} aria-hidden="true" />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
