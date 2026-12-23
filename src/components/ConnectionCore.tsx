import { AlertCircle, CheckCircle2, Loader2, Power, ShieldCheck, ShieldOff } from 'lucide-react';
import { CONNECT_STEPS } from '../data/demoData';
import type { ConnectionStatus, CountryNode } from '../types/vpn';
import { formatDuration } from '../utils/validation';
import { CountryFlag } from './CountryFlag';

interface ConnectionCoreProps {
  status: ConnectionStatus;
  selectedCountry: CountryNode | null;
  ipAddress: string;
  durationSeconds: number;
  connectStepIndex: number;
  failureReason: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function ConnectionCore({
  status,
  selectedCountry,
  ipAddress,
  durationSeconds,
  connectStepIndex,
  failureReason,
  onConnect,
  onDisconnect,
}: ConnectionCoreProps) {
  const isDisconnected = status === 'disconnected';
  const isConnecting = status === 'connecting';
  const isConnected = status === 'connected';
  const isFailed = status === 'failed';

  const statusMeta = {
    disconnected: {
      label: 'Disconnected',
      subtitle: 'Configure your demo parameters and press Connect VPN.',
      colorClass: 'text-slate-300',
      Icon: ShieldOff,
    },
    connecting: {
      label: 'Establishing simulated tunnel...',
      subtitle: CONNECT_STEPS[connectStepIndex] ?? CONNECT_STEPS[0],
      colorClass: 'text-cyan-300',
      Icon: Loader2,
    },
    connected: {
      label: 'Connected (Simulated)',
      subtitle: selectedCountry
        ? `Simulated route active via ${selectedCountry.city}, ${selectedCountry.name}`
        : 'Simulated route active',
      colorClass: 'text-cyan-300',
      Icon: ShieldCheck,
    },
    failed: {
      label: 'Simulated Connection Failed',
      subtitle: failureReason ?? 'Check your configuration and try again.',
      colorClass: 'text-red-400',
      Icon: AlertCircle,
    },
  }[status];

  const StatusIcon = statusMeta.Icon;

  const orbRingClasses = isConnected
    ? 'border-cyan-400/70 bg-gradient-to-b from-cyan-500/20 to-blue-600/25 shadow-[0_0_55px_-10px_rgba(34,211,238,0.45)]'
    : isConnecting
      ? 'border-blue-400/70 bg-gradient-to-b from-blue-500/20 to-cyan-600/20 shadow-[0_0_48px_-12px_rgba(59,130,246,0.45)]'
      : isFailed
        ? 'border-red-500/60 bg-gradient-to-b from-red-500/15 to-slate-900/80 shadow-[0_0_40px_-14px_rgba(239,68,68,0.4)]'
        : 'border-blue-500/45 bg-gradient-to-b from-blue-600/15 to-slate-950/90 hover:border-cyan-400/70 hover:shadow-[0_0_44px_-12px_rgba(37,99,235,0.45)]';

  return (
    <div className="flex flex-col items-center justify-center py-4 sm:py-6 text-center">
      {/* Status readout */}
      <div className="mb-6 flex flex-col items-center gap-1.5">
        <div className={`inline-flex items-center gap-2 text-sm font-semibold ${statusMeta.colorClass}`}>
          <StatusIcon
            className={`h-4 w-4 ${isConnecting ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{statusMeta.label}</span>
        </div>
        <p className="max-w-md text-xs text-slate-400 leading-relaxed">
          {statusMeta.subtitle}
        </p>
      </div>

      {/* Large animated power / connect button */}
      <div className="relative flex h-52 w-52 items-center justify-center sm:h-56 sm:w-56">
        {/* Concentric rings */}
        {(isConnected || isConnecting) && (
          <>
            <span
              aria-hidden="true"
              className={`absolute inset-2 rounded-full border ${
                isConnected ? 'border-cyan-400/40' : 'border-blue-400/40'
              } animate-nova-ring`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-2 rounded-full border ${
                isConnected ? 'border-blue-400/30' : 'border-cyan-400/30'
              } animate-nova-ring-delayed`}
            />
          </>
        )}

        {/* Outer rotating spinner ring while connecting */}
        {isConnecting && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-blue-500 animate-nova-orbit"
          />
        )}

        {/* Static architectural outer ring */}
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-slate-700/50"
        />

        <button
          type="button"
          onClick={isConnected ? onDisconnect : onConnect}
          disabled={isConnecting}
          aria-label={isConnected ? 'Disconnect simulated VPN' : 'Connect simulated VPN'}
          className={`relative z-10 flex h-40 w-40 sm:h-44 sm:w-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-full border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050811] active:scale-[0.97] disabled:cursor-wait ${orbRingClasses}`}
        >
          <Power
            className={`h-10 w-10 transition-colors duration-200 ${
              isConnected
                ? 'text-cyan-300'
                : isConnecting
                  ? 'text-blue-300'
                  : isFailed
                    ? 'text-red-400'
                    : 'text-blue-400'
            }`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span
            className="text-sm font-bold tracking-[0.06em] text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {isConnected
              ? 'DISCONNECT'
              : isConnecting
                ? 'CONNECTING'
                : isFailed
                  ? 'RETRY'
                  : 'CONNECT VPN'}
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            {isConnected ? 'End simulation' : isConnecting ? 'Please wait' : 'Demo mode'}
          </span>
        </button>
      </div>

      {/* Live duration timer */}
      <div className="mt-6 flex flex-col items-center gap-1">
        <span className="text-xs text-slate-400">Session duration</span>
        <span
          className={`text-3xl font-semibold tracking-wider tabular-nums ${
            isConnected ? 'text-white' : 'text-slate-400'
          }`}
          style={{ fontFamily: 'var(--font-mono)' }}
          aria-live="off"
        >
          {formatDuration(durationSeconds)}
        </span>
      </div>

      {/* Active route summary line */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400">
        {selectedCountry ? (
          <span className="inline-flex items-center gap-2 text-slate-200">
            <CountryFlag code={selectedCountry.code} className="w-5 h-3.5" />
            <span>
              {selectedCountry.name} · {selectedCountry.city}
            </span>
          </span>
        ) : (
          <span>No country selected</span>
        )}
        <span aria-hidden="true" className="text-slate-600">
          ·
        </span>
        <span className="font-mono tabular-nums text-slate-300">
          {ipAddress.trim() || 'No IP entered'}
        </span>
      </div>

      {/* Connecting progress steps */}
      {isConnecting && (
        <div
          className="mt-5 w-full max-w-sm rounded-xl border border-slate-800/80 bg-[#060b18]/80 px-4 py-3 text-left"
          role="status"
          aria-live="polite"
        >
          <ul className="space-y-1.5">
            {CONNECT_STEPS.map((stepLabel, idx) => {
              const done = idx < connectStepIndex;
              const active = idx === connectStepIndex;
              return (
                <li
                  key={stepLabel}
                  className={`flex items-center gap-2.5 text-xs transition-colors ${
                    done
                      ? 'text-cyan-300'
                      : active
                        ? 'text-slate-100 font-medium'
                        : 'text-slate-500'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                  ) : active ? (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-blue-400" aria-hidden="true" />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                    </span>
                  )}
                  <span>{stepLabel}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Secondary action button when connected for crystal clarity */}
      {isConnected && (
        <div className="mt-5">
          <button
            type="button"
            onClick={onDisconnect}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-5 py-2 text-xs font-semibold text-red-300 transition-colors hover:border-red-400/60 hover:bg-red-500/20 hover:text-red-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/70"
          >
            <Power className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DISCONNECT</span>
          </button>
        </div>
      )}

      {(isDisconnected || isFailed) && (
        <div className="mt-5">
          <button
            type="button"
            onClick={onConnect}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-opacity hover:opacity-90 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <Power className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isFailed ? 'Retry Connection' : 'Connect VPN'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
