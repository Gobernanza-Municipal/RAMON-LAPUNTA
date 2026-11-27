import { useMemo, useRef, useState } from 'react';
import { GALERIA_ALBUMS, GALERIA_PHOTOS } from '@ramon-lapunta/shared';
import { useDialogLightDismiss } from '../../core/hooks/useDialogFallback.js';

export function useGaleria() {
  const [activeAlbum, setActiveAlbum] = useState('Todos');
  const [showAlbums, setShowAlbums] = useState(false);
  const [activeIndex, setActiveIndex] = useState(3);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const dialogRef = useRef(null);

  const filteredPhotos = useMemo(() => {
    if (activeAlbum === 'Todos') return GALERIA_PHOTOS;
    return GALERIA_PHOTOS.filter((p) => p.album === activeAlbum);
  }, [activeAlbum]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredPhotos.length - 1));
  const currentPhoto = filteredPhotos[safeIndex] || GALERIA_PHOTOS[0];

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxPhoto(null);
  };

  useDialogLightDismiss(dialogRef, () => setLightboxPhoto(null));

  const openLightbox = (photo) => {
    setLightboxPhoto(photo);
    dialogRef.current?.showModal();
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? filteredPhotos.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev >= filteredPhotos.length - 1 ? 0 : prev + 1));
  };

  const selectAlbum = (album) => {
    setActiveAlbum(album);
    setActiveIndex(0);
  };

  return {
    albums: GALERIA_ALBUMS,
    activeAlbum,
    selectAlbum,
    showAlbums,
    setShowAlbums,
    photos: filteredPhotos,
    activeIndex: safeIndex,
    setActiveIndex,
    currentPhoto,
    goPrev,
    goNext,
    dialogRef,
    lightboxPhoto,
    openLightbox,
    closeLightbox
  };
}
