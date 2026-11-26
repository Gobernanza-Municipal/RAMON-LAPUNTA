import { useState } from 'react';
import { IMPACTO_CATEGORIAS, MAPA_OBRAS_PUNTOS } from '@ramon-lapunta/shared';

export function useImpacto() {
  const [activeCategoryId, setActiveCategoryId] = useState(IMPACTO_CATEGORIAS[0].id);
  const [viewMode, setViewMode] = useState('cards');
  const [selectedPointId, setSelectedPointId] = useState(5);

  const activeCategory =
    IMPACTO_CATEGORIAS.find((cat) => cat.id === activeCategoryId) || IMPACTO_CATEGORIAS[0];
  const selectedPoint =
    MAPA_OBRAS_PUNTOS.find((pt) => pt.id === selectedPointId) || MAPA_OBRAS_PUNTOS[4];

  return {
    categorias: IMPACTO_CATEGORIAS,
    activeCategory,
    activeCategoryId,
    setActiveCategoryId,
    viewMode,
    setViewMode,
    mapaPuntos: MAPA_OBRAS_PUNTOS,
    selectedPoint,
    setSelectedPointId
  };
}
