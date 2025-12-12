import type { FC } from 'react';

interface Props {
  value: number; // 0-100
  size?: number;
}

export const RadialProgress: FC<Props> = ({ value, size = 64 }) => {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <linearGradient id="gp" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="rgb(var(--primary))" />
          <stop offset="100%" stopColor="rgb(var(--accent))" />
        </linearGradient>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        <circle r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
        <circle
          r={radius}
          fill="none"
          stroke="url(#gp)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          transform={`rotate(-90)`}
        />
        <text x="0" y="4" textAnchor="middle" fontSize="12" fill="var(--text)">{value}%</text>
      </g>
    </svg>
  );
};
