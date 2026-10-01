'use client';

import React from 'react';

interface VMonogramProps {
  size?: number;
  className?: string;
}

export const VMonogram: React.FC<VMonogramProps> = ({
  size = 24,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Premium Gradient */}
        <linearGradient
          id="vGradient"
          x1="8"
          y1="8"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>

        {/* Glow */}
        <filter
          id="vGlow"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.5"
            floodColor="#6366f1"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      {/* Luxury Geometric V */}
      <path
        d="M10 10 L20 30 L30 10"
        stroke="url(#vGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#vGlow)"
      />

      {/* Inner Accent Cut */}
      <path
        d="M16 10 L20 19 L24 10"
        stroke="url(#vGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
};

export default VMonogram;