import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
} from 'lucide-react';
import { useState } from 'react';
import type { ConnectionStatus, CountryNode, RedeemStatus } from '../types/vpn';
import { formatDuration } from '../utils/validation';
import { CountryFlag } from './CountryFlag';

interface ConnectionInfoCardProps {
  selectedCountry: CountryNode | null;
  ipAddress: string;
  ipCode: string;
  status: ConnectionStatus;
  durationSeconds: number;
  redeemStatus: RedeemStatus;
  redeemLabel: string;
  onCopyIp: () => void;
  onReset: () => void;
}

export function ConnectionInfoCard({
  selectedCountry,
  ipAddress,
  ipCode,
  status,
  durationSeconds,
  redeemStatus,
  redeemLabel,
  onCopyIp,
  onReset,
}: ConnectionInfoCardProps) {
  const [copied, setCopied] = useState(false);

  const hasIp = ipAddress.trim().length > 0;

  const handleCopy = () => {
    if (!hasIp) return;
    onCopyIp();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const statusDisplay = {
    disconnected: {
      text: 'Disconnected',
      tone: 'text-slate-300',
      Icon: ShieldOff,
    },
    connecting: {
      text: 'Connecting...',
      tone: 'text-blue-300',
      Icon: Loader2,
    },
    connected: {
      text: 'Connected (Simulated)',
      tone: 'text-cyan-300',
      Icon: ShieldCheck,
    },
    failed: {
      text: 'Failed',
      tone: 'text-red-400',
      Icon: AlertCircle,
    },
  }[status];

  const StatusIcon = statusDisplay.Icon;

  const redeemDisplay = {
    none: { tone: 'text-slate-400', Icon: null },
    valid: { tone: 'text-cyan-300', Icon: CheckCircle2 },
    invalid: { tone: 'text-red-400', Icon: AlertCircle },
    expired: { tone: 'text-amber-300', Icon: AlertCircle },
  }[redeemStatus];

  const RedeemIcon = redeemDisplay.Icon;

  return (
    <section
      className="glass-panel rounded-2xl p-5 sm:p-6"
      aria-labelledby="connection-info-heading"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2
          id="connection-info-heading"
          className="text-lg font-semibold text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Connection Information
        </h2>
        <span className="text-xs text-slate-400">Session preview</span>
      </div>

      <dl className="divide-y divide-slate-800/75 text-sm">
        {/* Selected Country */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-slate-400 shrink-0">Selected Country</dt>
          <dd className="flex min-w-0 items-center gap-2.5 text-right font-medium text-slate-100">
            {selectedCountry ? (
              <>
                <CountryFlag code={selectedCountry.code} className="w-5 h-3.5" />
                <span className="truncate">
                  {selectedCountry.name}
                  <span className="text-slate-400 font-normal"> · {selectedCountry.city}</span>
                </span>
              </>
            ) : (
              <span className="font-normal text-slate-500">Not selected</span>
            )}
          </dd>
        </div>

        {/* Selected IP Address */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-slate-400 shrink-0">Selected IP Address</dt>
          <dd className="flex min-w-0 items-center gap-2 text-right">
            {hasIp ? (
              <>
                <span className="truncate font-mono text-sm tabular-nums text-slate-100">
                  {ipAddress.trim()}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                  aria-label="Copy selected IP address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <span className="text-slate-500">Not entered</span>
            )}
          </dd>
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-slate-400 shrink-0">Connection Status</dt>
          <dd className={`inline-flex items-center gap-1.5 font-medium ${statusDisplay.tone}`}>
            <StatusIcon
              className={`h-4 w-4 shrink-0 ${status === 'connecting' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{statusDisplay.text}</span>
          </dd>
        </div>

        {/* Connection Duration */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-slate-400 shrink-0">Connection Duration</dt>
          <dd className="font-mono text-sm font-medium tabular-nums text-slate-100">
            {formatDuration(durationSeconds)}
          </dd>
        </div>

        {/* Redeem Code Status */}
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-slate-400 shrink-0">Redeem Code Status</dt>
          <dd className={`inline-flex min-w-0 items-center gap-1.5 text-right font-medium ${redeemDisplay.tone}`}>
            {RedeemIcon && <RedeemIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span className="truncate">{redeemLabel}</span>
          </dd>
        </div>

        {/* IP Code reference if provided */}
        {ipCode.trim() && (
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-slate-400 shrink-0">IP Code</dt>
            <dd className="font-mono text-sm uppercase tracking-wider text-slate-200">
              {ipCode.trim()}
            </dd>
          </div>
        )}
      </dl>

      {/* Card actions */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-800/75 pt-4">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!hasIp}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? 'IP Copied' : 'Copy IP Address'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-transparent px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-red-400/45 hover:bg-red-500/10 hover:text-red-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/70"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Configuration</span>
        </button>
      </div>
    </section>
  );
}
