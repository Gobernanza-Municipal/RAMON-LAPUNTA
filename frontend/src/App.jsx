import React, { Suspense, lazy } from 'react';
import { PreloaderView } from './components/Preloader.view.jsx';
import { NavbarView } from './components/Navbar.view.jsx';
import { OceanWaveDivider } from './components/OceanWaveDivider.view.jsx';
import { CookieBannerView } from './components/CookieBanner.view.jsx';
import { LegalFooterView } from './components/LegalFooter.view.jsx';
import { ConocemeView } from './features/conoceme/index.js';
import { ImpactoView } from './features/impacto/index.js';
import { PlanVeranoView } from './features/plan-verano/index.js';
import { ReconocimientosView } from './features/reconocimientos/index.js';
import { CifrasView } from './features/cifras/index.js';
import { GaleriaView } from './features/galeria/index.js';
import { MediosView } from './features/medios/index.js';
import { HablemosView } from './features/hablemos/index.js';

const GeovisorPageView = lazy(() => import('./features/geovisor/GeovisorPage.view.jsx'));

function isGeovisorRoute() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const vista = params.get('vista');
  return (
    vista === 'geovisor' ||
    vista === 'mapa-3d' ||
    window.location.pathname === '/geovisor' ||
    window.location.pathname === '/mapa-3d'
  );
}

export default function App() {
  if (isGeovisorRoute()) {
    return (
      <Suspense
        fallback={
          <div className="flex h-[100dvh] w-screen items-center justify-center bg-[#04213C] text-sm font-extrabold text-[#F5B800]">
            Cargando Geovisor 3D de La Punta...
          </div>
        }
      >
        <GeovisorPageView />
      </Suspense>
    );
  }

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <PreloaderView />
      <NavbarView />
      <main id="contenido-principal">
        <ConocemeView />
        <OceanWaveDivider topColor="#FFFFFF" bottomColor="#072642" />
        <ImpactoView />
        <OceanWaveDivider topColor="#04213C" bottomColor="#FAF7F2" />
        <PlanVeranoView />
        <OceanWaveDivider topColor="#FAF7F2" bottomColor="#04213C" />
        <ReconocimientosView />
        <OceanWaveDivider topColor="#04213C" bottomColor="#FAF7F2" />
        <CifrasView />
        <GaleriaView />
        <MediosView />
        <HablemosView />
      </main>
      <LegalFooterView />
      <CookieBannerView />
    </>
  );
}
