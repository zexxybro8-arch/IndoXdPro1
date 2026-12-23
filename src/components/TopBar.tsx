import { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import type { ActiveView } from '../types/vpn';
import { NovaLogo } from './NovaLogo';

interface TopBarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  onOpenGuide: () => void;
  logCount: number;
}

const NAV_ITEMS: { id: ActiveView; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'locations', label: 'Locations' },
  { id: 'history', label: 'Session Log' },
];

export function TopBar({ activeView, onChangeView, onOpenGuide, logCount }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ActiveView) => {
    onChangeView(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050811]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          aria-label="NOVA VPN Home"
        >
          <NovaLogo />
        </button>

        {/* Zone 2: Primary navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative cursor-pointer py-5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded ${
                  isActive ? 'text-slate-100' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>
                  {item.label}
                  {item.id === 'history' && logCount > 0 ? ` (${logCount})` : ''}
                </span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGuide}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-500/35 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition-colors duration-150 hover:border-cyan-400/55 hover:bg-blue-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Demo Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden cursor-pointer items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 p-2 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800/80 bg-[#070d1b]/95 px-4 pb-4 pt-2 backdrop-blur-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500/15 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>
                    {item.label}
                    {item.id === 'history' && logCount > 0 ? ` (${logCount})` : ''}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenGuide();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/35 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-blue-500/20"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Demo Guide</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
