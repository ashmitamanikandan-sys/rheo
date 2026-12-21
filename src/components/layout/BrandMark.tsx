import React from 'react';

export const BrandMark: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <span className="brand-link">
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect width="64" height="64" rx="12" fill="#080810" stroke="#35217B" strokeWidth="1.5" />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          transform="rotate(-28 32 32)"
          stroke="#35217B"
          strokeWidth="1.8"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          transform="rotate(28 32 32)"
          stroke="#7657FF"
          strokeWidth="1.8"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="13"
          ry="21"
          stroke="#E5DCFF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle cx="32" cy="32" r="3.6" fill="#E5DCFF" />
      </svg>
      {!compact && (
        <span className="brand-wordmark" style={{ fontSize: '15px', lineHeight: 1 }}>
          rheo.
        </span>
      )}
    </span>
  );
};
