import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { COUNTRIES } from '../data/demoData';
import type { CountryCode, CountryNode } from '../types/vpn';
import { CountryFlag } from './CountryFlag';

interface CountryDropdownProps {
  selectedCountry: CountryNode | null;
  onSelect: (code: CountryCode) => void;
  error?: string;
  disabled?: boolean;
}

export function CountryDropdown({
  selectedCountry,
  onSelect,
  error,
  disabled = false,
}: CountryDropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleEscape);
      requestAnimationFrame(() => searchRef.current?.focus());
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const filtered = COUNTRIES.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q)
    );
  });

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor="nova-country-trigger"
        className="mb-1.5 block text-xs font-medium text-slate-300"
      >
        Country Selection
      </label>

      <button
        id="nova-country-trigger"
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-60 ${
          error
            ? 'border-red-500/60 bg-red-950/20 text-slate-100'
            : open
              ? 'border-cyan-400/60 bg-[#0d1830] text-slate-100'
              : 'border-slate-700/70 bg-[#081022]/90 text-slate-100 hover:border-slate-600'
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          {selectedCountry ? (
            <>
              <CountryFlag code={selectedCountry.code} className="w-6 h-4" />
              <span className="truncate font-medium text-slate-100">
                {selectedCountry.name}
              </span>
              <span className="truncate text-xs text-slate-400">
                {selectedCountry.city}
              </span>
            </>
          ) : (
            <span className="text-slate-400">Select a country</span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
            open ? 'rotate-180 text-cyan-400' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {error && (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}

      {open && (
        <div
          className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0a1326]/98 shadow-2xl shadow-black/60 backdrop-blur-xl animate-panel-enter"
          role="listbox"
          aria-label="Available VPN demo countries"
        >
          <div className="border-b border-slate-800/80 p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter countries..."
                className="w-full rounded-lg border border-slate-800 bg-[#060b18] py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
            </div>
          </div>

          <ul className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center text-xs text-slate-400">
                No matching countries found.
              </li>
            ) : (
              filtered.map((country) => {
                const isSelected = selectedCountry?.code === country.code;
                return (
                  <li key={country.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelect(country.code);
                        setQuery('');
                        setOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition-colors duration-100 ${
                        isSelected
                          ? 'bg-blue-500/18 text-white'
                          : 'text-slate-200 hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <CountryFlag code={country.code} className="w-6 h-4" />
                        <span className="flex min-w-0 flex-col">
                          <span className="truncate font-medium leading-tight">
                            {country.name}
                          </span>
                          <span className="truncate text-xs text-slate-400 leading-tight mt-0.5">
                            {country.city} · {country.region}
                          </span>
                        </span>
                      </span>
                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
