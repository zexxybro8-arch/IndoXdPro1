import { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { COUNTRIES } from '../data/demoData';
import type { CountryCode, CountryNode, WorldRegion } from '../types/vpn';
import { CountryFlag } from './CountryFlag';

interface LocationsViewProps {
  selectedCountry: CountryNode | null;
  onChooseLocation: (code: CountryCode, prefillSample: boolean) => void;
}

const REGION_FILTERS: ('All' | WorldRegion)[] = ['All', 'Americas', 'Europe', 'Asia-Pacific'];

export function LocationsView({ selectedCountry, onChooseLocation }: LocationsViewProps) {
  const [region, setRegion] = useState<'All' | WorldRegion>('All');
  const [search, setSearch] = useState('');

  const visible = COUNTRIES.filter((country) => {
    const matchesRegion = region === 'All' || country.region === region;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      country.name.toLowerCase().includes(q) ||
      country.city.toLowerCase().includes(q) ||
      country.protocolNote.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <div className="space-y-6 animate-panel-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Demo Locations
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Browse 10 simulated endpoints. Selecting a location returns to the dashboard with sample IP details ready.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search country or city"
            className="w-full rounded-xl border border-slate-700/70 bg-[#081022]/90 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive segmented region filter */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#081022]/90 p-1">
        {REGION_FILTERS.map((item) => {
          const active = region === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-blue-600/25 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="glass-panel rounded-2xl px-6 py-16 text-center">
          <p className="text-base font-medium text-slate-200">No matching locations</p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your search or switching back to all regions.
          </p>
          <button
            type="button"
            onClick={() => {
              setRegion('All');
              setSearch('');
            }}
            className="mt-4 cursor-pointer rounded-lg border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-blue-500/25"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800/80 text-xs font-medium text-slate-400">
                  <th className="px-5 py-3.5">Country &amp; Hub</th>
                  <th className="px-4 py-3.5">Region</th>
                  <th className="px-4 py-3.5">Sample IP</th>
                  <th className="px-4 py-3.5">Sample Code</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {visible.map((country) => {
                  const isSelected = selectedCountry?.code === country.code;
                  return (
                    <tr
                      key={country.code}
                      className={`transition-colors hover:bg-blue-500/6 ${
                        isSelected ? 'bg-blue-500/10' : ''
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <CountryFlag code={country.code} className="w-6 h-4" />
                          <div>
                            <div className="font-medium text-slate-100">{country.name}</div>
                            <div className="text-xs text-slate-400">
                              {country.city} · {country.protocolNote}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-300">{country.region}</td>
                      <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-slate-300">
                        {country.sampleIp}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs uppercase text-slate-300">
                        {country.sampleIpCode}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onChooseLocation(country.code, true)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isSelected
                              ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
                              : 'border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-blue-400/60 hover:text-white'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Use Selected</span>
                            </>
                          ) : (
                            <>
                              <span>Select</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
