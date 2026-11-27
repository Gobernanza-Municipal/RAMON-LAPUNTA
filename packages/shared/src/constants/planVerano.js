export const PLAN_VERANO_INTRO =
  'Antes de que llegues a la playa, ya hay equipos organizando los accesos, vigilando el litoral y preparando la atención ante emergencias. Elige una temporada y descubre cómo fue el operativo.';

export const PLAN_VERANO_SEASONS = ['2023', '2024', '2025', '2026'];

export const LA_PUNTA_CENTER = [-12.0716, -77.1632];

/**
 * Perímetro real ajustado al litoral de la península de La Punta en Google Maps
 * (Malecón Figueredo / Cantolao al norte, Escuela Naval al oeste, Malecón Pardo / Wiese / Poza de la Arenilla al sur).
 */
export const LA_PUNTA_DISTRICT_BOUNDARY = [
  [-12.0693, -77.1570],
  [-12.0697, -77.1606],
  [-12.0704, -77.1646],
  [-12.0711, -77.1684],
  [-12.0719, -77.1695],
  [-12.0731, -77.1691],
  [-12.0738, -77.1670],
  [-12.0737, -77.1636],
  [-12.0732, -77.1602],
  [-12.0724, -77.1571]
];

export const PLAN_VERANO_POINTS = [
  {
    id: 'transito',
    sectorCode: 'S1',
    label: 'Tránsito',
    sector: 'Sector 1 · Ingreso Av. Grau, Bolognesi y Plaza Gálvez',
    coords: [-12.0708, -77.1588],
    color: '#F5B800',
    image: '/img/serenazgo-fronteras.jpg',
    alt: 'Control vial y desvíos de verano en el ingreso distrital de La Punta',
    polygon: [
      [-12.0693, -77.1570],
      [-12.0697, -77.1606],
      [-12.0720, -77.1604],
      [-12.0716, -77.1571]
    ],
    seasons: {
      '2023': { title: 'Ordenamiento vial costero', team: 'Inspectores de Tránsito MDLP', beneficiaries: 'Vecinos y conductores', detail: 'Control de accesos y parqueo ordenado en el ingreso distrital por Av. Grau.', badge: 'Operativo documentado' },
      '2024': { title: 'Desvíos y bus municipal', team: 'Movilidad Urbana y PNP', beneficiaries: '≈25 mil ingresos (1 de enero)', detail: 'Activación de bus municipal, control de ingreso y flujo ordenado en fechas pico.', badge: '1 de enero · 2024' },
      '2025': { title: 'Desvíos de verano', team: 'Tránsito Municipal', beneficiaries: 'Menor congestión vehicular', detail: 'La Municipalidad reportó menos congestión con los desvíos de verano implementados.', badge: 'Reporte municipal 2025' },
      '2026': { title: 'Accesos fluidos al balneario', team: 'Tránsito MDLP y PNP', beneficiaries: 'Vecinos y visitantes', detail: 'Señalización preventiva y rutas diferenciadas para residentes y veraneantes.', badge: 'Temporada 2026' }
    }
  },
  {
    id: 'vigilancia',
    sectorCode: 'S2',
    label: 'Vigilancia',
    sector: 'Sector 2 · Malecón Figueredo y Playa Cantolao Norte',
    coords: [-12.0709, -77.1631],
    color: '#38BDF8',
    image: '/img/vigilancia-verano.jpg',
    alt: 'Serenazgo de La Punta vigilando las playas y malecones durante el verano',
    polygon: [
      [-12.0697, -77.1606],
      [-12.0704, -77.1646],
      [-12.0707, -77.1660],
      [-12.0722, -77.1656],
      [-12.0720, -77.1604]
    ],
    seasons: {
      '2023': { title: 'Patrullaje en malecones', team: 'Serenazgo de La Punta', beneficiaries: 'Familias en malecón', detail: 'Presencia disuasiva en Malecón Figueredo, Malecón Pardo y accesos peatonales.', badge: 'Temporada 2023' },
      '2024': { title: 'Vigilancia integrada', team: 'Serenazgo y Central de Cámaras', beneficiaries: '≈25 mil personas en balneario', detail: 'Monitoreo continuo del litoral y zonas comerciales en coordinación con PNP.', badge: 'Temporada 2024' },
      '2025': { title: 'Vigilancia preventiva', team: 'Serenazgo y Juntas Vecinales', beneficiaries: 'Playas y zonas comerciales', detail: 'Patrullaje preventivo articulado con el programa Serenazgo sin Fronteras.', badge: 'Temporada 2025' },
      '2026': { title: 'Cobertura total en litoral', team: 'Serenazgo MDLP y PNP', beneficiaries: 'Playas y malecones seguros', detail: 'Despliegue preventivo en puntos críticos y monitoreo permanente frente al mar.', badge: 'Temporada 2026' }
    }
  },
  {
    id: 'salvataje',
    sectorCode: 'S3',
    label: 'Salvataje',
    sector: 'Sector 3 · Punta Oeste, Escuela Naval y Mirador Pardo',
    coords: [-12.0724, -77.1674],
    color: '#EF4444',
    image: '/img/mirador-pardo-mar.jpg',
    alt: 'Litoral de Playa Cantolao y Mirador Pardo con operativo de salvataje PNP',
    polygon: [
      [-12.0707, -77.1660],
      [-12.0711, -77.1684],
      [-12.0719, -77.1695],
      [-12.0731, -77.1691],
      [-12.0738, -77.1670],
      [-12.0737, -77.1654],
      [-12.0722, -77.1656]
    ],
    seasons: {
      '2023': { title: 'Rescate acuático preventivo', team: 'Salvataje PNP y Defensa Civil', beneficiaries: 'Bañistas en Cantolao', detail: 'Puestos de auxilio rápido y señalización de banderas en el litoral.', badge: 'Temporada 2023' },
      '2024': { title: 'Control sanitario y rescate', team: 'Salvataje PNP y Salud MDLP', beneficiaries: 'Vecinos y visitantes', detail: 'Puestos de primeros auxilios y vigilancia activa frente a corrientes marinas.', badge: 'Temporada 2024' },
      '2025': { title: 'Respuesta rápida en playa', team: 'Salvataje PNP y Paramédicos', beneficiaries: 'Veraneantes del litoral', detail: 'Guardia permanente en playa Cantolao y coordinación con ambulancia municipal.', badge: 'Temporada 2025' },
      '2026': { title: 'Salvataje en playa', team: 'Salvataje PNP', beneficiaries: 'Atención en playa', detail: 'Apoyo de Salvataje de la PNP en la atención de un adulto mayor arrastrado por el mar (Febrero 2026).', badge: 'Atención documentada' }
    }
  },
  {
    id: 'limpieza',
    sectorCode: 'S4',
    label: 'Limpieza',
    sector: 'Sector 4 · Malecón Pardo, Wiese y Poza de la Arenilla',
    coords: [-12.0728, -77.1624],
    color: '#14B8C4',
    image: '/img/la-punta-hero-mar.jpg',
    alt: 'Borde costero y malecones limpios frente al mar de La Punta',
    polygon: [
      [-12.0720, -77.1604],
      [-12.0722, -77.1656],
      [-12.0737, -77.1654],
      [-12.0737, -77.1636],
      [-12.0732, -77.1602],
      [-12.0724, -77.1571],
      [-12.0716, -77.1571]
    ],
    seasons: {
      '2023': { title: 'Playas limpias todo el día', team: 'Limpieza Pública MDLP', beneficiaries: 'Bañistas y ecosistema marino', detail: 'Recolección continua de residuos en playas y malecones.', badge: 'Temporada 2023' },
      '2024': { title: 'Jornadas de mantenimiento', team: 'Servicios a la Ciudad', beneficiaries: 'Litoral y espacios públicos', detail: 'Refuerzo de cuadrillas y contenedores diferenciados en días de alta afluencia.', badge: 'Temporada 2024' },
      '2025': { title: 'Cuidado del borde costero', team: 'Cuadrillas Ambientales', beneficiaries: 'Vecinos y visitantes', detail: 'Limpieza temprana antes del arribo de bañistas y cuidado de áreas verdes.', badge: 'Temporada 2025' },
      '2026': { title: 'Operativo litoral limpio', team: 'Servicios Públicos MDLP', beneficiaries: 'Playas y malecones', detail: 'Turnos rotativos de limpieza costera y sensibilización ambiental junto al mar.', badge: 'Temporada 2026' }
    }
  }
];

export const PREVENCION_CARDS = [
  {
    slug: 'oleajes-anomalos',
    title: 'Oleajes anómalos',
    subtitle: 'Prevención en Cantolao y litoral',
    description: 'Monitoreo de avisos de la Dirección de Hidrografía y Navegación (DHN), cierre preventivo de accesos a playas y colocación de barreras de contención en el borde costero.',
    actionLabel: 'Ver avisos oficiales DHN',
    actionHref: 'https://www.dhn.mil.pe/',
    external: true
  },
  {
    slug: 'sismo-y-tsunami',
    title: 'Sismo y tsunami',
    subtitle: 'Simulacros y rutas de evacuación',
    description: 'Simulacros vecinales, señalización de rutas oficiales y edificios de evacuación vertical articulados con la certificación internacional Tsunami Ready.',
    actionLabel: 'Ver reconocimiento Tsunami Ready',
    actionHref: '#reconocimientos',
    external: false
  }
];
