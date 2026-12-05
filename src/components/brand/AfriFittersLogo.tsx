import React from 'react';

interface AfriFittersLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const AfriFittersLogo: React.FC<AfriFittersLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {/* Architectural Miter-Joint Monogram Mark */}
      <div
        className={`relative w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-lg flex items-center justify-center border transition-colors ${
          isLight
            ? 'bg-[#151619] border-[#C59B6D]/45 shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
            : 'bg-[#0D0D0F] border-[#C59B6D]/60 shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 44 44"
          className="w-7 h-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Outer mitered corner frame */}
          <path
            d="M6 12V6H12M32 6H38V12M38 32V38H32M12 38H6V32"
            stroke="#C59B6D"
            strokeWidth="1.3"
            strokeOpacity="0.65"
          />
          {/* Geometric AF Architectural Joinery Glyph */}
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

      {!compact && (
        <div className="flex flex-col leading-none whitespace-nowrap">
          <span
            className={`font-sans-arch text-[15px] sm:text-lg font-extrabold tracking-[0.16em] sm:tracking-[0.2em] uppercase ${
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
      )}
    </div>
  );
};
