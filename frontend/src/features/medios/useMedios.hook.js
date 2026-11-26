import { useRef, useState } from 'react';
import { MEDIOS_ITEMS } from '@ramon-lapunta/shared';
import { useDialogLightDismiss } from '../../core/hooks/useDialogFallback.js';

export function useMedios() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const dialogRef = useRef(null);

  const closeItem = () => {
    dialogRef.current?.close();
    setSelectedItem(null);
  };

  useDialogLightDismiss(dialogRef, () => setSelectedItem(null));

  const openItem = (item) => {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  };

  const prev = () => setActiveIndex((i) => (i <= 0 ? MEDIOS_ITEMS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i >= MEDIOS_ITEMS.length - 1 ? 0 : i + 1));

  const leftIndex = (activeIndex - 1 + MEDIOS_ITEMS.length) % MEDIOS_ITEMS.length;
  const rightIndex = (activeIndex + 1) % MEDIOS_ITEMS.length;

  return {
    items: MEDIOS_ITEMS,
    activeIndex,
    setActiveIndex,
    centerItem: MEDIOS_ITEMS[activeIndex],
    leftItem: MEDIOS_ITEMS[leftIndex],
    rightItem: MEDIOS_ITEMS[rightIndex],
    prev,
    next,
    dialogRef,
    selectedItem,
    openItem,
    closeItem
  };
}
