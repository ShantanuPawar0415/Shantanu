import React from 'react';

const logoImg = new URL('../assets/images/shree_logo_1784821951473.jpg', import.meta.url).href;

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: 'full' | 'icon-only' | 'horizontal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showTagline = true,
  variant = 'full',
  size = 'md',
}) => {
  // Size mappings
  const imgSizes = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20',
  };

  const svgIconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: { title: 'text-sm', sub: 'text-[9px]', tag: 'text-[8px]' },
    md: { title: 'text-base sm:text-lg', sub: 'text-[10px]', tag: 'text-[9px]' },
    lg: { title: 'text-xl sm:text-2xl', sub: 'text-xs', tag: 'text-[10px]' },
    xl: { title: 'text-3xl sm:text-4xl', sub: 'text-sm', tag: 'text-xs' },
  };

  // Modern SVG Vector fallback matching the SW logo structure
  const VectorIcon = () => (
    <svg
      viewBox="0 0 100 100"
      className={`${svgIconSizes[size]} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="swGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B2B5C" />
          <stop offset="100%" stopColor="#051630" />
        </linearGradient>
      </defs>
      
      {/* Pixel Tech Squares floating from top right */}
      <rect x="74" y="10" width="6" height="6" fill="#0088FF" rx="1" />
      <rect x="82" y="10" width="6" height="6" fill="#0B2B5C" rx="1" />
      <rect x="74" y="18" width="6" height="6" fill="#0B2B5C" rx="1" />
      <rect x="82" y="18" width="6" height="6" fill="#0066FF" rx="1" />
      
      {/* S curve path */}
      <path
        d="M 45 30 C 25 30, 20 42, 35 48 C 50 54, 45 70, 22 70 C 15 70, 10 65, 10 60"
        stroke="url(#swGrad)"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* W path joined */}
      <path
        d="M 38 48 L 50 75 L 62 42 L 72 70 L 78 30"
        stroke="url(#swGrad)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Code Emblem </> inside lower loop */}
      <text
        x="26"
        y="62"
        fill="#0066FF"
        fontSize="10"
        fontWeight="bold"
        fontFamily="monospace"
      >
        &lt;/&gt;
      </text>
    </svg>
  );

  if (variant === 'icon-only') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src={logoImg}
          alt="Shree Web Studio Logo"
          className={`${imgSizes[size]} object-contain rounded-md`}
          onError={(e) => {
            // Fallback to SVG if image loading has issues
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={logoImg}
          alt="Shree Web Studio"
          className={`${imgSizes[size]} object-contain rounded-md shrink-0`}
        />
        <div className="flex flex-col justify-center leading-tight">
          <div className={`font-black tracking-wider text-slate-900 ${textSizes[size].title} uppercase`}>
            SHREE
          </div>
          <div className={`font-bold tracking-widest text-blue-900 ${textSizes[size].sub} uppercase flex items-center gap-1`}>
            <span className="h-[1px] w-2 bg-blue-900"></span>
            <span>WEB STUDIO</span>
            <span className="h-[1px] w-2 bg-blue-900"></span>
          </div>
          {showTagline && (
            <div className={`font-medium tracking-normal text-stone-500 ${textSizes[size].tag} mt-0.5`}>
              We Build. You Grow.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 overflow-hidden rounded-lg">
        <img
          src={logoImg}
          alt="Shree Web Studio"
          className={`${imgSizes[size]} object-contain hover:scale-105 transition-transform duration-200`}
        />
      </div>
      <div className="flex flex-col">
        <span className={`font-extrabold tracking-wider text-slate-900 ${textSizes[size].title} leading-none uppercase`}>
          SHREE
        </span>
        <span className={`font-bold tracking-[0.2em] text-blue-900 ${textSizes[size].sub} leading-tight mt-0.5 uppercase`}>
          WEB STUDIO
        </span>
        {showTagline && (
          <span className={`font-normal text-stone-500 ${textSizes[size].tag} tracking-wide mt-0.5`}>
            We Build. You Grow.
          </span>
        )}
      </div>
    </div>
  );
};
