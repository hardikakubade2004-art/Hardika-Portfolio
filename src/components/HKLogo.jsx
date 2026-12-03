import React from 'react';

/**
 * Custom HK Monogram Logo
 * Renders a crisp geometric SVG monogram matching the portfolio's cyan/sky/teal identity.
 */
export default function HKLogo({ size = 38, showText = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none group">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="hkLogoGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0B1120" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="url(#hkLogoGrad)"
          strokeWidth="2.5"
          strokeOpacity="0.85"
        />
        {/* Letter H */}
        <path
          d="M16 18V46M16 32H29M29 18V46"
          stroke="#F8FAFC"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Letter K */}
        <path
          d="M37 18V46M37 33L49 19M41 29L50 46"
          stroke="url(#hkLogoGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="font-display font-semibold text-base tracking-tight text-[#F8FAFC]">
            Hardika<span className="text-cyan-400">.</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Frontend &amp; UI/UX
          </span>
        </span>
      )}
    </span>
  );
}
