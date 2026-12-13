import React from 'react';

export function BrandEmblem({ className = 'w-12 h-12' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandGold" x1="120" y1="80" x2="420" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0D78C" />
          <stop offset="50%" stopColor="#D4AF63" />
          <stop offset="100%" stopColor="#B68B3A" />
        </linearGradient>
        <linearGradient id="brandNavy" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B203B" />
          <stop offset="100%" stopColor="#071629" />
        </linearGradient>
      </defs>
      <path
        d="M 114 28 L 398 28 L 484 114 L 484 398 L 398 484 L 114 484 L 28 398 L 28 114 Z"
        fill="url(#brandNavy)"
        stroke="url(#brandGold)"
        strokeWidth="16"
      />
      <path
        d="M 126 50 L 386 50 L 462 126 L 462 386 L 386 462 L 126 462 L 50 386 L 50 126 Z"
        stroke="#D4AF63"
        strokeOpacity="0.4"
        strokeWidth="4"
      />
      <path
        d="M 326 404 L 386 404 L 408 382"
        stroke="#D4AF63"
        strokeOpacity="0.7"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="320" cy="404" r="7" fill="#D4AF63" fillOpacity="0.85" />
      <path d="M 148 142 L 178 112 L 214 112 L 214 400 L 148 400 Z" fill="#FFFFFF" />
      <path
        d="M 228 112 L 302 112 C 362 112 398 150 398 202 C 398 254 362 292 302 292 L 252 292 L 252 240 L 298 240 C 328 240 344 224 344 202 C 344 180 328 164 298 164 L 228 164 Z"
        fill="url(#brandGold)"
      />
      <circle cx="244" cy="266" r="14" fill="#F0D78C" />
      <path d="M 284 184 L 302 202 L 284 220 L 266 202 Z" fill="#FFFFFF" />
    </svg>
  );
}

export function BrandLogo({ variant = 'dark', showTagline = false }) {
  const isDark = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3.5 text-left min-w-0">
      <BrandEmblem className="w-10 h-10 sm:w-14 sm:h-14 shrink-0" />
      <div className="leading-tight min-w-0">
        <div
          className={`font-display font-bold tracking-[0.07em] sm:tracking-[0.12em] text-sm sm:text-lg ${
            isDark ? 'text-white' : 'text-[#071629]'
          }`}
        >
          PARSHWANATH
        </div>
        <div
          className={`font-display font-semibold tracking-[0.06em] sm:tracking-[0.14em] text-[10px] sm:text-sm ${
            isDark ? 'text-[#E8CA82]' : 'text-[#7C5A17]'
          }`}
        >
          INFOTECH AND SERVICES
        </div>
        {showTagline && (
          <div
            className={`mt-1 text-xs font-medium tracking-[0.14em] sm:tracking-[0.18em] uppercase ${
              isDark ? 'text-slate-200' : 'text-[#172333]'
            }`}
          >
            Innovate. Automate. Grow.
          </div>
        )}
      </div>
    </div>
  );
}
