import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className, size = 'md' }) => {
  const dims = {
    sm: { width: '48px', height: '16px' },
    md: { width: '80px', height: '26px' },
    lg: { width: '120px', height: '40px' },
  }[size];

  return (
    <svg
      viewBox="0 0 86 28"
      style={dims}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Block H */}
      <g transform="translate(1, 1)">
        {/* 3D shadow */}
        <rect x="1.5" y="1.5" width="22" height="22" rx="6" fill="var(--color-slate-200)" />
        {/* Front face */}
        <rect
          x="0"
          y="0"
          width="22"
          height="22"
          rx="6"
          fill="var(--color-card-light)"
          stroke="var(--color-slate-200)"
          strokeWidth="1.5"
        />
        <text
          x="11"
          y="15.5"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="11"
          fill="var(--color-blue-500)"
          textAnchor="middle"
        >
          H
        </text>
      </g>

      {/* Block D */}
      <g transform="translate(29, 1)">
        {/* 3D shadow */}
        <rect x="1.5" y="1.5" width="22" height="22" rx="6" fill="var(--color-slate-200)" />
        {/* Front face */}
        <rect
          x="0"
          y="0"
          width="22"
          height="22"
          rx="6"
          fill="var(--color-card-light)"
          stroke="var(--color-slate-200)"
          strokeWidth="1.5"
        />
        <text
          x="11"
          y="15.5"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="11"
          fill="var(--color-blue-500)"
          textAnchor="middle"
        >
          D
        </text>
      </g>

      {/* Block I */}
      <g transform="translate(57, 1)">
        {/* 3D shadow */}
        <rect x="1.5" y="1.5" width="22" height="22" rx="6" fill="var(--color-slate-200)" />
        {/* Front face */}
        <rect
          x="0"
          y="0"
          width="22"
          height="22"
          rx="6"
          fill="var(--color-card-light)"
          stroke="var(--color-slate-200)"
          strokeWidth="1.5"
        />
        <text
          x="11"
          y="15.5"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="11"
          fill="var(--color-blue-500)"
          textAnchor="middle"
        >
          I
        </text>
      </g>
    </svg>
  );
};

export default Logo;
