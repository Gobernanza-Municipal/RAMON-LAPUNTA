import React from 'react';

export function OceanWaveDivider({ topColor = '#04213C', bottomColor = '#FAF7F2', flip = false }) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className={`relative -my-px w-full overflow-hidden leading-none select-none ${flip ? 'scale-y-[-1]' : ''}`}
    >
      <svg
        viewBox="0 0 1440 88"
        preserveAspectRatio="none"
        className="relative block h-10 w-[106%] -ml-[3%] sm:h-14 md:h-16"
      >
        <path
          className="ocean-wave-back"
          d="M0,38 C240,78 480,6 720,42 C960,78 1200,14 1440,46 L1440,88 L0,88 Z"
          fill={bottomColor}
          fillOpacity="0.32"
        />
        <path
          className="ocean-wave-mid"
          d="M0,50 C280,14 520,76 820,44 C1080,18 1260,68 1440,38 L1440,88 L0,88 Z"
          fill={bottomColor}
          fillOpacity="0.58"
        />
        <path
          className="ocean-wave-front"
          d="M0,60 C260,30 520,82 780,54 C1060,26 1260,72 1440,52 L1440,88 L0,88 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
