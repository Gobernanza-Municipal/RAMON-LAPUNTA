import React, { useState } from 'react';
import { CoastalLeafletMapView } from './CoastalLeafletMap.view.jsx';
import { CoastalMapLibreView } from './CoastalMapLibre.view.jsx';

export function CoastalGoogleMapView(props) {
  const [engine, setEngine] = useState('leaflet');

  if (engine === 'maplibre') {
    return <CoastalMapLibreView {...props} onSwitchEngine={setEngine} />;
  }

  return <CoastalLeafletMapView {...props} onSwitchEngine={setEngine} />;
}
