import type { CountryCode } from '../types/vpn';

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

export function CountryFlag({ code, className = 'w-6 h-4' }: CountryFlagProps) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 16" className="h-full w-full block" xmlns="http://www.w3.org/2000/svg">
        {code === 'US' && (
          <>
            <rect width="24" height="16" fill="#B22234" />
            <rect y="1.23" width="24" height="1.23" fill="#fff" />
            <rect y="3.69" width="24" height="1.23" fill="#fff" />
            <rect y="6.15" width="24" height="1.23" fill="#fff" />
            <rect y="8.62" width="24" height="1.23" fill="#fff" />
            <rect y="11.08" width="24" height="1.23" fill="#fff" />
            <rect y="13.54" width="24" height="1.23" fill="#fff" />
            <rect width="10" height="8.62" fill="#3C3B6E" />
            <g fill="#fff">
              <circle cx="2" cy="1.9" r="0.55" />
              <circle cx="4" cy="1.9" r="0.55" />
              <circle cx="6" cy="1.9" r="0.55" />
              <circle cx="8" cy="1.9" r="0.55" />
              <circle cx="3" cy="3.5" r="0.55" />
              <circle cx="5" cy="3.5" r="0.55" />
              <circle cx="7" cy="3.5" r="0.55" />
              <circle cx="2" cy="5.1" r="0.55" />
              <circle cx="4" cy="5.1" r="0.55" />
              <circle cx="6" cy="5.1" r="0.55" />
              <circle cx="8" cy="5.1" r="0.55" />
              <circle cx="3" cy="6.7" r="0.55" />
              <circle cx="5" cy="6.7" r="0.55" />
              <circle cx="7" cy="6.7" r="0.55" />
            </g>
          </>
        )}

        {code === 'GB' && (
          <>
            <rect width="24" height="16" fill="#012169" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M12 0V16M0 8H24" stroke="#fff" strokeWidth="4.8" />
            <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
          </>
        )}

        {code === 'IN' && (
          <>
            <rect width="24" height="5.34" fill="#FF9933" />
            <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
            <rect y="10.66" width="24" height="5.34" fill="#138808" />
            <circle cx="12" cy="8" r="2.05" fill="none" stroke="#000080" strokeWidth="0.6" />
            <circle cx="12" cy="8" r="0.55" fill="#000080" />
          </>
        )}

        {code === 'DE' && (
          <>
            <rect width="24" height="5.34" fill="#111111" />
            <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
            <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
          </>
        )}

        {code === 'SG' && (
          <>
            <rect width="24" height="8" fill="#EF3340" />
            <rect y="8" width="24" height="8" fill="#FFFFFF" />
            <circle cx="5.2" cy="4" r="2.5" fill="#FFFFFF" />
            <circle cx="6.1" cy="4" r="2.2" fill="#EF3340" />
            <g fill="#FFFFFF">
              <circle cx="7.4" cy="2.5" r="0.42" />
              <circle cx="8.6" cy="3.4" r="0.42" />
              <circle cx="8.2" cy="4.9" r="0.42" />
              <circle cx="6.6" cy="4.9" r="0.42" />
              <circle cx="6.3" cy="3.4" r="0.42" />
            </g>
          </>
        )}

        {code === 'JP' && (
          <>
            <rect width="24" height="16" fill="#FFFFFF" />
            <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
          </>
        )}

        {code === 'CA' && (
          <>
            <rect width="6" height="16" fill="#D52B1E" />
            <rect x="6" width="12" height="16" fill="#FFFFFF" />
            <rect x="18" width="6" height="16" fill="#D52B1E" />
            <path
              d="M12 3.2L12.9 5.5L14.9 4.8L14 7.1L15.6 7.5L14.9 8.7L15.3 9.7L13.1 9.5L13.2 11.4H12.4V12.8H11.6V11.4H10.8L10.9 9.5L8.7 9.7L9.1 8.7L8.4 7.5L10 7.1L9.1 4.8L11.1 5.5L12 3.2Z"
              fill="#D52B1E"
            />
          </>
        )}

        {code === 'FR' && (
          <>
            <rect width="8" height="16" fill="#002395" />
            <rect x="8" width="8" height="16" fill="#FFFFFF" />
            <rect x="16" width="8" height="16" fill="#ED2939" />
          </>
        )}

        {code === 'NL' && (
          <>
            <rect width="24" height="5.34" fill="#AE1C28" />
            <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
            <rect y="10.66" width="24" height="5.34" fill="#21468B" />
          </>
        )}

        {code === 'AU' && (
          <>
            <rect width="24" height="16" fill="#00008B" />
            <g>
              <rect width="11" height="8" fill="#012169" />
              <path d="M0 0L11 8M11 0L0 8" stroke="#fff" strokeWidth="1.5" />
              <path d="M0 0L11 8M11 0L0 8" stroke="#C8102E" strokeWidth="0.7" />
              <path d="M5.5 0V8M0 4H11" stroke="#fff" strokeWidth="2.3" />
              <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.3" />
            </g>
            <g fill="#FFFFFF">
              <circle cx="5.5" cy="12.2" r="1.2" />
              <circle cx="18.2" cy="3.6" r="0.7" />
              <circle cx="20.6" cy="6.6" r="0.7" />
              <circle cx="16.2" cy="7.4" r="0.7" />
              <circle cx="18.4" cy="12.2" r="0.8" />
              <circle cx="19.8" cy="8.9" r="0.45" />
            </g>
          </>
        )}
      </svg>
    </span>
  );
}
