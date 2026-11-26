import { useRef, useState } from 'react';
import { useDialogLightDismiss } from '../../core/hooks/useDialogFallback.js';

export function useConoceme() {
  const dialogRef = useRef(null);
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const closeStory = () => {
    dialogRef.current?.close();
    setIsStoryOpen(false);
  };

  useDialogLightDismiss(dialogRef, () => setIsStoryOpen(false));

  const openStory = () => {
    setIsStoryOpen(true);
    dialogRef.current?.showModal();
  };

  return { dialogRef, isStoryOpen, openStory, closeStory };
}
