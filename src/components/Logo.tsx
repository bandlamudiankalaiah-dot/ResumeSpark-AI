import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDim = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill="#101440" />
        {/* Document silhouette with folded corner */}
        <path
          d="M11 9.5C11 8.67157 11.6716 8 12.5 8H21.5L27 13.5V30.5C27 31.3284 26.3284 32 25.5 32H12.5C11.6716 32 11 31.3284 11 30.5V9.5Z"
          fill="#FFFFFF"
        />
        <path d="M21.5 8V12.5C21.5 13.0523 21.9477 13.5 22.5 13.5H27L21.5 8Z" fill="#EDEBFF" />
        {/* Structured resume lines inside document */}
        <rect x="14" y="16" width="9" height="2" rx="1" fill="#5438E6" />
        <rect x="14" y="20.5" width="7" height="1.75" rx="0.875" fill="#101440" fillOpacity="0.35" />
        <rect x="14" y="24.5" width="9.5" height="1.75" rx="0.875" fill="#101440" fillOpacity="0.35" />
        {/* Four-point AI Sparkle overlapping top-right */}
        <path
          d="M28.5 5.5C28.8 9.2 30.8 11.2 34.5 11.5C30.8 11.8 28.8 13.8 28.5 17.5C28.2 13.8 26.2 11.8 22.5 11.5C26.2 11.2 28.2 9.2 28.5 5.5Z"
          fill="#A6F6DB"
          stroke="#101440"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 text-[#101440] dark:text-white ${textSize}`}
        >
          ResumeSpark <span className="text-[#5438E6] dark:text-[#A6F6DB]">AI</span>
        </span>
      )}
    </span>
  );
};
