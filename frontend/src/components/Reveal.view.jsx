import React from 'react';
import { useReveal } from '../core/hooks/useReveal.hook.js';

export function Reveal({ children, variant = 'up', delay = 0, className = '' }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
