import { Clock, Trash2 } from 'lucide-react';
import type { SessionLogEntry } from '../types/vpn';
import { formatTimestamp } from '../utils/validation';

interface SessionLogViewProps {
  entries: SessionLogEntry[];
  onClearLog: () => void;
  onGoToDashboard: () => void;
}

export function SessionLogView({ entries, onClearLog, onGoToDashboard }: SessionLogViewProps) {
  return (
    <div className="space-y-6 animate-panel-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Session Activity Log
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            In-memory record of your current demo session. Nothing is persisted to LocalStorage or sent to a server.
          </p>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearLog}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-200 whitespace-nowrap"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Log</span>
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-2xl px-6 py-20 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/80 text-slate-400">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-slate-100">No session events yet</h2>
          <p className="mt-1.5 max-w-sm text-sm text-slate-400">
            Apply a redeem code, connect to a simulated country node, or reset your configuration to see live events appear here.
          </p>
          <button
            type="button"
            onClick={onGoToDashboard}
            className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 hover:opacity-90"
          >
            Open Dashboard
          </button>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden rounded-2xl">
          <ul className="divide-y divide-slate-800/70">
            {entries.map((entry) => {
              const toneClass = {
                neutral: 'text-slate-300',
                success: 'text-cyan-300',
                error: 'text-red-400',
                warning: 'text-amber-300',
              }[entry.tone];

              return (
                <li
                  key={entry.id}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className={`text-sm font-medium ${toneClass}`}>{entry.event}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{entry.detail}</p>
                  </div>
                  <time className="shrink-0 font-mono text-xs tabular-nums text-slate-500">
                    {formatTimestamp(entry.timestamp)}
                  </time>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
