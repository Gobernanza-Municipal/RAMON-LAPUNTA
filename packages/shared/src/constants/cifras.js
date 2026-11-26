export const CIFRAS_INTRO =
  '¿A cuántas personas llegaron los servicios? Recorre los hitos de 2023 a 2026 y conoce qué se hizo y qué cambió para la comunidad.';

export const CIFRAS_TIMELINE = [
  {
    slug: 'hito-2023-plan-verano',
    year: '2023',
    icon: 'umbrella',
    title: 'Plan Verano',
    subtitle: 'Seguridad y servicios de temporada',
    highlight: false,
    metrics: [
      { value: 'OMAPED y Plan Verano', label: 'Inicio de gestión ordenada', unit: 'Servicios activos', period: 'Temporada 2023', source: 'Municipalidad Distrital de La Punta' }
    ]
  },
  {
    slug: 'hito-2024-movilidad-prevencion',
    year: '2024',
    icon: 'bus',
    title: 'Movilidad y prevención',
    subtitle: 'Control de accesos, bus municipal y CIAM activo',
    highlight: false,
    metrics: [
      { value: '≈25 mil ingresos', label: 'Jornada pico de verano', unit: 'Ingresos estimados', period: '1 de enero de 2024', source: 'Reporte operativo MDLP' }
    ]
  },
  {
    slug: 'hito-2025-salud-movilidad',
    year: '2025',
    icon: 'medical',
    title: 'Salud y movilidad',
    subtitle: 'Resultados documentados de servicios municipales',
    highlight: true,
    metrics: [
      { value: '1 171 personas', label: 'Campañas de salud', unit: 'Personas únicas atendidas', period: 'Año 2025', source: 'Gerencia de Desarrollo Humano MDLP' },
      { value: '38 721 atenciones', label: 'Centro Médico Municipal', unit: 'Atenciones médicas registradas', period: 'Año 2025', source: 'Centro Médico Municipal de La Punta' }
    ],
    mobilityNote: {
      title: 'Menos congestión',
      detail: 'Reportada con los desvíos de verano (sin porcentaje especificado por la fuente municipal).'
    }
  },
  {
    slug: 'hito-2026-salvataje-playa',
    year: '2026',
    icon: 'lifebuoy',
    title: 'Salvataje en playa',
    subtitle: 'Atención a un adulto mayor · Febrero',
    highlight: false,
    metrics: [
      { value: 'Respuesta inmediata', label: 'Apoyo de Salvataje PNP en litoral', unit: 'Intervención documentada', period: 'Febrero 2026', source: 'Operativo Plan Verano 2026' }
    ]
  }
];

export const CIFRAS_RESUMEN = [
  { value: '6 puntos', label: 'Obras y servicios clave en el distrito' },
  { value: '2 sellos', label: 'Sello Municipal Platinum (2024 y 2025)' },
  { value: '85 al mes', label: 'Vecinos atendidos en el CIAM' }
];
