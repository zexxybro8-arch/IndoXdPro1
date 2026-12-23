import { useId } from 'react';

interface NovaLogoProps {
  className?: string;
}

export function NovaLogo({ className = '' }: NovaLogoProps) {
  const uid = useId();
  const shieldGrad = `${uid}-shield`;
  const boltGrad = `${uid}-bolt`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 36 36"
        className="w-8 h-8 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={shieldGrad} x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id={boltGrad} x1="14" y1="8" x2="23" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#A5F3FC" />
          </linearGradient>
        </defs>
        <path
          d="M18 2.5L5.5 7.4V16.8C5.5 24.4 10.7 30.8 18 33.5C25.3 30.8 30.5 24.4 30.5 16.8V7.4L18 2.5Z"
          fill="#0B1328"
          stroke={`url(#${shieldGrad})`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M18 6.4L9 9.9V16.8C9 22.3 12.7 27.1 18 29.4C23.3 27.1 27 22.3 27 16.8V9.9L18 6.4Z"
          fill={`url(#${shieldGrad})`}
          fillOpacity="0.18"
        />
        <path
          d="M19.8 9.8L12.6 18.8H17.5L15.9 26.2L23.4 16.7H18.4L19.8 9.8Z"
          fill={`url(#${boltGrad})`}
          stroke={`url(#${boltGrad})`}
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="text-lg font-bold tracking-[0.04em] text-slate-100"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        NOVA <span className="text-cyan-400 font-semibold">VPN</span>
      </span>
    </span>
  );
}
