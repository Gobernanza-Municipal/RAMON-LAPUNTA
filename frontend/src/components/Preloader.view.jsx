import React, { useEffect, useState } from 'react';
import { Waves } from 'lucide-react';

export function PreloaderView() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 420);
    const hideTimer = setTimeout(() => setVisible(false), 820);
    const failSafe = setTimeout(() => setVisible(false), 2600);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      clearTimeout(failSafe);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04213C] transition-all duration-400 ease-out ${
        fading ? 'scale-105 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
      }`}
    >
      <div className="maritime-ripple relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#14B8C4]/50 bg-[#073358] shadow-2xl">
        <Waves className="h-9 w-9 text-[#F5B800]" />
      </div>
      <p className="mt-5 text-sm font-bold tracking-wide text-[#FAF7F2]">
        Cuidamos La Punta, cerca de ti.
      </p>
      <span className="mt-2 h-1 w-24 overflow-hidden rounded-full bg-white/15">
        <span className="block h-full w-full origin-left animate-pulse bg-gradient-to-r from-[#14B8C4] to-[#F5B800]" />
      </span>
    </div>
  );
}
