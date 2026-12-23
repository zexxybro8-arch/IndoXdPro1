import { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { DEMO_REDEEM_CODES } from '../data/demoData';

interface DemoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplySampleCode: (code: string) => void;
}

export function DemoGuideModal({ isOpen, onClose, onApplySampleCode }: DemoGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-panel-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-guide-title"
    >
      <div
        className="glass-panel w-full max-w-lg rounded-2xl p-6 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="demo-guide-title"
              className="text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Demo Simulation Guide
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Explore validation, redeem codes, and simulated connection states.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            aria-label="Close guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3.5 text-xs text-slate-200 leading-relaxed flex gap-2.5">
          <Info className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" aria-hidden="true" />
          <span>
            NOVA VPN is an interactive frontend demonstration only. It does not establish a real VPN tunnel, route network traffic, or modify your actual IP address. All state stays in browser memory without LocalStorage.
          </span>
        </div>

        <div className="mt-5">
          <h3 className="text-xs font-semibold text-slate-300">Sample Redeem Codes</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Click any code below to apply it directly to the dashboard.
          </p>
          <ul className="mt-3 divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 bg-[#060b18]/75">
            {DEMO_REDEEM_CODES.map((item) => (
              <li
                key={item.code}
                className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-mono font-semibold text-slate-100">{item.code}</span>
                  <span className="mx-2 text-slate-600">·</span>
                  <span className={item.status === 'valid' ? 'text-cyan-300' : 'text-amber-300'}>
                    {item.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onApplySampleCode(item.code);
                    onClose();
                  }}
                  className="cursor-pointer rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap"
                >
                  Use code
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 space-y-1.5 text-xs text-slate-400 leading-relaxed">
          <p>
            <strong className="font-medium text-slate-200">IP Address format:</strong> Enter any valid IPv4 address such as{' '}
            <span className="font-mono text-slate-300">198.51.100.24</span>. Use{' '}
            <span className="font-mono text-slate-300">0.0.0.0</span> to trigger a simulated unreachable-host failure.
          </p>
          <p>
            <strong className="font-medium text-slate-200">IP Code format:</strong> 3 to 12 alphanumeric characters with optional hyphens (for example,{' '}
            <span className="font-mono text-slate-300">US-4821</span>).
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
