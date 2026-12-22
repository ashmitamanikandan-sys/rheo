import React from 'react';

/**
 * Pure #000000 editorial spectral orbital & coordinate grid backdrop.
 * Strictly non-interactive, static, faint (~4-6% opacity), and masked clear
 * across the central academic reading region to avoid any visual collision.
 */
export const SpectralBackdrop: React.FC = () => (
  <div className="spectral-backdrop" aria-hidden="true">
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      style={{ display: 'block' }}
    >
      <defs>
        <pattern id="rheo-coord-grid" width="160" height="160" patternUnits="userSpaceOnUse">
          <path
            d="M 160 0 L 0 0 0 160"
            fill="none"
            stroke="rgba(229, 220, 255, 0.042)"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="0" r="1.4" fill="rgba(229, 220, 255, 0.09)" />
        </pattern>
        <radialGradient id="rheo-spectral-rim-left" cx="12%" cy="62%" r="48%">
          <stop offset="0%" stopColor="rgba(76, 201, 176, 0.07)" />
          <stop offset="60%" stopColor="rgba(118, 87, 255, 0.045)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>
        <radialGradient id="rheo-spectral-rim-right" cx="84%" cy="32%" r="44%">
          <stop offset="0%" stopColor="rgba(240, 184, 101, 0.05)" />
          <stop offset="55%" stopColor="rgba(118, 87, 255, 0.035)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>
        <radialGradient id="rheo-center-mask" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="rgba(0, 0, 0, 0.94)" />
          <stop offset="62%" stopColor="rgba(0, 0, 0, 0.78)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0.1)" />
        </radialGradient>
      </defs>

      <rect width="1600" height="1000" fill="url(#rheo-coord-grid)" />
      <rect width="1600" height="1000" fill="url(#rheo-spectral-rim-left)" />
      <rect width="1600" height="1000" fill="url(#rheo-spectral-rim-right)" />

      {/* Faint concentric orbital contours centered off-axis */}
      <g transform="translate(860, 440)" fill="none">
        {[210, 265, 320, 380, 445, 515].map((r, idx) => (
          <circle
            key={r}
            cx="0"
            cy="0"
            r={r}
            stroke={idx % 2 === 0 ? 'rgba(229, 220, 255, 0.055)' : 'rgba(118, 87, 255, 0.055)'}
            strokeWidth="0.9"
            strokeDasharray={idx === 2 ? '8 6' : undefined}
          />
        ))}
        <path
          d="M -620 280 Q -80 560 660 210"
          stroke="rgba(118, 87, 255, 0.075)"
          strokeWidth="1.5"
        />
        <path
          d="M -580 310 Q -60 580 680 235"
          stroke="rgba(76, 201, 176, 0.045)"
          strokeWidth="1"
        />
      </g>

      {/* Center reading-zone blackout mask */}
      <rect width="1600" height="1000" fill="url(#rheo-center-mask)" />
    </svg>
  </div>
);
