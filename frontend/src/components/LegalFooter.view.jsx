import React, { useRef, useState } from 'react';
import { AUTHOR_SIGNATURE, SLOGAN } from '@ramon-lapunta/shared';
import { X, Shield } from 'lucide-react';
import { useDialogLightDismiss } from '../core/hooks/useDialogFallback.js';

const LEGAL_DOCS = {
  privacidad: {
    title: 'Política de Privacidad y Ley N° 29733',
    body: 'Los datos personales proporcionados en el formulario «Hablemos» (nombres, correo electrónico y celular) se utilizan exclusivamente para mantener comunicación informativa vecinal sobre la gestión en La Punta. No se comercializan ni ceden a terceros.'
  },
  terminos: {
    title: 'Términos y Condiciones de Uso',
    body: 'Este portal reúne información documentada sobre obras, servicios municipales, Plan Verano, reconocimientos y medios vinculados al periodo 2023–2026 en el distrito de La Punta. Las imágenes ilustrativas se indican expresamente.'
  },
  arco: {
    title: 'Ejercicio de Derechos ARCO',
    body: 'Conforme a la Ley N° 29733, puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición respecto a tus datos de contacto escribiendo al canal vecinal del portal con tu nombre completo y correo registrado.'
  }
};

export function LegalFooterView() {
  const dialogRef = useRef(null);
  const [activeDoc, setActiveDoc] = useState('privacidad');

  useDialogLightDismiss(dialogRef);

  const openDoc = (key) => {
    setActiveDoc(key);
    dialogRef.current?.showModal();
  };

  const doc = LEGAL_DOCS[activeDoc];

  return (
    <footer className="bg-[#04213C] pb-24 pt-12 text-slate-200 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
          <div>
            <p className="text-xl font-extrabold text-[#F5B800]">{SLOGAN}</p>
            <p className="mt-1 text-sm text-slate-300">
              Ramón Ricardo Garay León · Gestión Municipal La Punta (2023–2026)
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <button type="button" onClick={() => openDoc('privacidad')} className="rounded-full border border-white/15 px-3.5 py-2 hover:bg-white/10">
              Política de Privacidad
            </button>
            <button type="button" onClick={() => openDoc('terminos')} className="rounded-full border border-white/15 px-3.5 py-2 hover:bg-white/10">
              Términos de Servicio
            </button>
            <button type="button" onClick={() => openDoc('arco')} className="rounded-full border border-[#14B8C4]/40 px-3.5 py-2 text-[#7DD3FC] hover:bg-[#14B8C4]/15">
              Derechos ARCO
            </button>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>Cumplimiento normativo: Ley N° 29733 (Protección de Datos Personales) · WCAG 2.1 AA/AAA.</p>
          <p>Ingeniería Web: {AUTHOR_SIGNATURE}</p>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="legal-dialog-title">
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#04213C] shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#0D5E8C]" aria-hidden="true" />
              <h1 id="legal-dialog-title" className="text-lg font-extrabold">{doc.title}</h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar ventana legal"
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{doc.body}</p>
          <form method="dialog" className="mt-6 flex justify-end">
            <button value="close" className="rounded-full bg-[#04213C] px-5 py-2 text-xs font-bold text-white hover:bg-[#073358]">
              Cerrar
            </button>
          </form>
        </div>
      </dialog>
    </footer>
  );
}
