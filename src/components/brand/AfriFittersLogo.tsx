import React from 'react';

interface AfriFittersLogoProps {
  variant?: 'light' | 'dark' | 'stacked' | 'mark-only';
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AfriFittersLogo: React.FC<AfriFittersLogoProps> = ({
  variant = 'light',
  compact = false,
  size = 'md',
  className = '',
}) => {
  const isLight = variant === 'light';
  const boxSize =
    size === 'lg'
      ? 'w-13 h-13'
      : size === 'sm'
        ? 'w-8 h-8'
        : 'w-9 h-9 sm:w-11 sm:h-11';
  const svgSize = size === 'lg' ? 'w-9 h-9' : size === 'sm' ? 'w-5 h-5' : 'w-6 h-6 sm:w-7 sm:h-7';

  const mark = (
    <div
      className={`relative ${boxSize} shrink-0 rounded-lg flex items-center justify-center border transition-colors ${
        isLight || variant === 'stacked' || variant === 'mark-only'
          ? 'bg-[#151619] border-[#C59B6D]/50 shadow-[0_4px_20px_rgba(0,0,0,0.35)]'
          : 'bg-[#0D0D0F] border-[#C59B6D]/60 shadow-sm'
      }`}
    >
      <svg
        viewBox="0 0 44 44"
        className={svgSize}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 12V6H12M32 6H38V12M38 32V38H32M12 38H6V32"
          stroke="#C59B6D"
          strokeWidth="1.3"
          strokeOpacity="0.7"
        />
        <path
          d="M10.5 32L18 11H22L29.5 32H25.7L24 27H16L14.3 32H10.5ZM17.1 23.6H22.9L20 15.1L17.1 23.6Z"
          fill="#FAF7F2"
        />
        <path
          d="M27.5 11H35.5V14.5H31.2V20.2H34.8V23.6H31.2V32H27.5V11Z"
          fill="#C59B6D"
        />
      </svg>
    </div>
  );

  if (variant === 'mark-only' || compact) {
    return <div className={`inline-flex items-center select-none ${className}`}>{mark}</div>;
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-2.5 select-none ${className}`}>
        {mark}
        <div className="flex flex-col leading-none">
          <span className="font-sans-arch text-lg font-extrabold tracking-[0.2em] uppercase text-[#0D0D0F]">
            AFRI <span className="text-[#9B6B43]">FITTERS</span>
          </span>
          <span className="font-mono-tech text-[9px] tracking-[0.16em] uppercase mt-1 text-[#5A5248]">
            Carpentry • Joinery • Interiors
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {mark}
      <div className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-sans-arch ${
            size === 'lg' ? 'text-xl' : 'text-[15px] sm:text-lg'
          } font-extrabold tracking-[0.16em] sm:tracking-[0.2em] uppercase ${
            isLight ? 'text-[#FAF7F2]' : 'text-[#0D0D0F]'
          }`}
        >
          AFRI <span className="text-[#C59B6D]">FITTERS</span>
        </span>
        <span
          className={`font-mono-tech text-[8px] sm:text-[9.5px] tracking-[0.12em] sm:tracking-[0.18em] uppercase mt-1 ${
            isLight ? 'text-[#FAF7F2]/60' : 'text-[#4A453E]'
          }`}
        >
          Carpentry • Joinery • Interiors
        </span>
      </div>
    </div>
  );
};
