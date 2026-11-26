import { useState } from 'react';
import { PLAN_VERANO_POINTS, PLAN_VERANO_SEASONS } from '@ramon-lapunta/shared';

export function usePlanVerano() {
  const [selectedSeason, setSelectedSeason] = useState('2026');
  const [selectedPointId, setSelectedPointId] = useState('salvataje');

  const activePoint =
    PLAN_VERANO_POINTS.find((point) => point.id === selectedPointId) || PLAN_VERANO_POINTS[2];
  const activeDetail = activePoint.seasons[selectedSeason] || activePoint.seasons['2026'];

  return {
    seasons: PLAN_VERANO_SEASONS,
    points: PLAN_VERANO_POINTS,
    selectedSeason,
    setSelectedSeason,
    selectedPointId,
    setSelectedPointId,
    activePoint,
    activeDetail
  };
}
