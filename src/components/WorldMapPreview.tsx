import { COUNTRIES } from '../data/demoData';
import type { ConnectionStatus, CountryCode, CountryNode } from '../types/vpn';

interface WorldMapPreviewProps {
  selectedCountry: CountryNode | null;
  status: ConnectionStatus;
  onSelectCountry: (code: CountryCode) => void;
}

/**
 * Stylized dark-navy equirectangular world silhouette with interactive regional nodes.
 * Represents simulated locations visually without external map dependencies.
 */
const CONTINENT_PATHS = [
  // North America
  'M88,82 L148,66 L218,62 L276,74 L305,104 L298,136 L278,158 L256,184 L236,204 L222,226 L210,236 L195,218 L184,196 L158,180 L132,162 L116,138 L94,116 Z',
  // Greenland
  'M334,42 L396,38 L412,68 L384,96 L346,92 L328,68 Z',
  // South America
  'M238,246 L284,252 L324,282 L344,322 L328,374 L302,422 L282,452 L268,442 L264,394 L252,344 L232,302 L226,268 Z',
  // Europe
  'M458,84 L518,76 L562,88 L576,120 L562,152 L530,162 L498,156 L474,162 L456,144 L452,112 Z',
  // UK & Ireland
  'M480,118 L496,112 L501,134 L486,140 Z',
  // Africa
  'M466,184 L526,178 L586,192 L620,232 L614,274 L588,322 L566,374 L538,402 L512,386 L502,334 L488,284 L454,256 L444,216 Z',
  // Middle East + Asia
  'M576,92 L668,78 L774,80 L862,94 L922,126 L898,154 L858,176 L828,214 L792,248 L758,256 L732,232 L696,246 L666,220 L628,212 L590,186 L568,154 Z',
  // Japan
  'M868,152 L884,148 L890,174 L874,186 L864,174 Z',
  // Southeast Asia Islands
  'M776,264 L816,268 L832,286 L796,292 L768,282 Z',
  // Australia
  'M806,326 L868,314 L916,336 L928,378 L896,406 L844,404 L806,380 L794,352 Z',
  // New Zealand
  'M948,406 L962,396 L964,424 L946,432 Z',
];

const ORIGIN_X = 500;
const ORIGIN_Y = 230;

export function WorldMapPreview({
  selectedCountry,
  status,
  onSelectCountry,
}: WorldMapPreviewProps) {
  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';
  const isFailed = status === 'failed';

  const arcPath = selectedCountry
    ? (() => {
        const dx = selectedCountry.mapX - ORIGIN_X;
        const dy = selectedCountry.mapY - ORIGIN_Y;
        const midX = (ORIGIN_X + selectedCountry.mapX) / 2;
        const lift = Math.min(115, Math.hypot(dx, dy) * 0.36);
        const midY = (ORIGIN_Y + selectedCountry.mapY) / 2 - lift;
        return `M ${ORIGIN_X} ${ORIGIN_Y} Q ${midX} ${midY} ${selectedCountry.mapX} ${selectedCountry.mapY}`;
      })()
    : null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-800/70 bg-[#060b18]/80">
      <div className="flex items-center justify-between px-4 pt-3 pb-1 text-xs text-slate-400">
        <span>Simulated route map · 10 demo regions</span>
        <span className="truncate max-w-[180px] text-slate-300">
          {selectedCountry ? `${selectedCountry.city}, ${selectedCountry.name}` : 'Click a node to select'}
        </span>
      </div>

      <svg
        viewBox="0 0 1000 470"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Interactive world map of 10 simulated VPN demo locations"
      >
        <defs>
          <radialGradient id="nova-map-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="rgba(37, 99, 235, 0.14)" />
            <stop offset="100%" stopColor="rgba(5, 8, 17, 0)" />
          </radialGradient>
          <linearGradient id="nova-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isFailed ? '#ef4444' : '#3b82f6'} />
            <stop offset="100%" stopColor={isFailed ? '#f97316' : '#22d3ee'} />
          </linearGradient>
        </defs>

        <rect width="1000" height="470" fill="url(#nova-map-glow)" />

        {/* Subtle latitude/longitude grid */}
        <g stroke="rgba(148, 163, 184, 0.06)" strokeWidth="1">
          <line x1="0" y1="118" x2="1000" y2="118" />
          <line x1="0" y1="235" x2="1000" y2="235" />
          <line x1="0" y1="352" x2="1000" y2="352" />
          <line x1="200" y1="0" x2="200" y2="470" />
          <line x1="400" y1="0" x2="400" y2="470" />
          <line x1="600" y1="0" x2="600" y2="470" />
          <line x1="800" y1="0" x2="800" y2="470" />
        </g>

        {/* Continents */}
        <g fill="rgba(30, 46, 82, 0.55)" stroke="rgba(96, 165, 250, 0.14)" strokeWidth="1.2">
          {CONTINENT_PATHS.map((d, idx) => (
            <path key={idx} d={d} strokeLinejoin="round" />
          ))}
        </g>

        {/* Simulated connection arc */}
        {arcPath && selectedCountry && (
          <g>
            <path
              d={arcPath}
              fill="none"
              stroke={isFailed ? 'rgba(239, 68, 68, 0.25)' : 'rgba(34, 211, 238, 0.22)'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={arcPath}
              fill="none"
              stroke="url(#nova-arc-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={isConnected || isConnecting ? '6 6' : '3 6'}
              className={isConnected || isConnecting ? 'animate-nova-arc' : ''}
            />
          </g>
        )}

        {/* Simulated origin node */}
        <g transform={`translate(${ORIGIN_X}, ${ORIGIN_Y})`}>
          <circle r="8" fill="rgba(59, 130, 246, 0.18)" />
          <circle r="3.5" fill="#93c5fd" stroke="#050811" strokeWidth="1.5" />
        </g>

        {/* All 10 clickable region pins */}
        {COUNTRIES.map((country) => {
          const isSelected = selectedCountry?.code === country.code;
          const pinColor = isSelected
            ? isFailed
              ? '#f87171'
              : '#22d3ee'
            : '#60a5fa';

          return (
            <g
              key={country.code}
              transform={`translate(${country.mapX}, ${country.mapY})`}
              className="cursor-pointer group"
              onClick={() => onSelectCountry(country.code)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${country.name} (${country.city})`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCountry(country.code);
                }
              }}
            >
              {/* Larger hit area */}
              <circle r="15" fill="transparent" />

              {isSelected && (isConnected || isConnecting) && (
                <circle
                  r="14"
                  fill="none"
                  stroke={isConnected ? 'rgba(34, 211, 238, 0.55)' : 'rgba(59, 130, 246, 0.55)'}
                  strokeWidth="1.5"
                  className="animate-nova-ring"
                />
              )}

              <circle
                r={isSelected ? 7.5 : 5}
                fill={isSelected ? 'rgba(34, 211, 238, 0.22)' : 'rgba(59, 130, 246, 0.16)'}
                className="transition-transform duration-150 group-hover:scale-125"
              />
              <circle
                r={isSelected ? 4.2 : 2.8}
                fill={pinColor}
                stroke="#050811"
                strokeWidth="1.2"
              />

              {isSelected && (
                <g transform="translate(0, -16)">
                  <rect
                    x="-36"
                    y="-14"
                    width="72"
                    height="18"
                    rx="5"
                    fill="rgba(7, 13, 27, 0.94)"
                    stroke={isFailed ? 'rgba(248, 113, 113, 0.45)' : 'rgba(34, 211, 238, 0.45)'}
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    y="-2"
                    fill="#f1f5f9"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {country.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
