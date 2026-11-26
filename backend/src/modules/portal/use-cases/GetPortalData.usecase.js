import {
  SLOGAN,
  MAYOR_PROFILE,
  IMPACTO_INTRO,
  IMPACTO_CATEGORIAS,
  MAPA_OBRAS_PUNTOS,
  PLAN_VERANO_INTRO,
  PLAN_VERANO_SEASONS,
  PLAN_VERANO_POINTS,
  PREVENCION_CARDS,
  RECONOCIMIENTOS_INTRO,
  RECONOCIMIENTOS_LIST,
  CIFRAS_INTRO,
  CIFRAS_TIMELINE,
  CIFRAS_RESUMEN,
  GALERIA_INTRO,
  GALERIA_ALBUMS,
  GALERIA_PHOTOS,
  MEDIOS_INTRO,
  MEDIOS_ITEMS
} from '@ramon-lapunta/shared';

export class GetPortalDataUseCase {
  execute() {
    return {
      slogan: SLOGAN,
      conoceme: MAYOR_PROFILE,
      impacto: { intro: IMPACTO_INTRO, categorias: IMPACTO_CATEGORIAS, mapaPuntos: MAPA_OBRAS_PUNTOS },
      planVerano: { intro: PLAN_VERANO_INTRO, seasons: PLAN_VERANO_SEASONS, points: PLAN_VERANO_POINTS, prevencion: PREVENCION_CARDS },
      reconocimientos: { intro: RECONOCIMIENTOS_INTRO, items: RECONOCIMIENTOS_LIST },
      cifras: { intro: CIFRAS_INTRO, timeline: CIFRAS_TIMELINE, resumen: CIFRAS_RESUMEN },
      galeria: { intro: GALERIA_INTRO, albums: GALERIA_ALBUMS, photos: GALERIA_PHOTOS },
      medios: { intro: MEDIOS_INTRO, items: MEDIOS_ITEMS }
    };
  }
}
