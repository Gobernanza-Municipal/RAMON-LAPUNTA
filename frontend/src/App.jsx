import React from 'react';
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

export default function App() {
  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <PreloaderView />
      <NavbarView />
      <main id="contenido-principal">
        <ConocemeView />
        <OceanWaveDivider topColor="#04213C" bottomColor="#072642" />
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
