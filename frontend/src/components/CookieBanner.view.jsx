import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'lp_cookie_notice_ack_2026';

export function CookieBannerView() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(STORAGE_KEY) === '1');
    } catch {
      setDismissed(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* almacenamiento técnico no disponible */
    }
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <aside
      aria-label="Aviso de privacidad y almacenamiento técnico"
      className="fixed bottom-16 right-4 left-4 z-40 mx-auto max-w-xl rounded-2xl border border-[#14B8C4]/30 bg-[#04213C]/95 p-4 text-slate-100 shadow-2xl backdrop-blur-md lg:bottom-5 lg:left-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8C4]" aria-hidden="true" />
          <p>
            Este portal utiliza únicamente almacenamiento técnico esencial para tu navegación y protege tus datos conforme a la <strong>Ley N° 29733</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAccept}
          className="touch-target shrink-0 rounded-full bg-[#F5B800] px-4 py-2 text-xs font-extrabold text-[#04213C] hover:bg-[#E0A600]"
        >
          Entendido
        </button>
      </div>
    </aside>
  );
}
