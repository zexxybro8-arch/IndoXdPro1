import { AlertCircle, Check, CheckCircle2, Copy, Sparkles, Ticket } from 'lucide-react';
import { useState } from 'react';
import type {
  ConnectionStatus,
  CountryCode,
  CountryNode,
  RedeemStatus,
  ValidationErrors,
} from '../types/vpn';
import { CountryDropdown } from './CountryDropdown';

interface ConfigFormProps {
  selectedCountry: CountryNode | null;
  redeemCodeInput: string;
  redeemStatus: RedeemStatus;
  redeemFeedback: string | null;
  ipAddress: string;
  ipCode: string;
  simulateFailure: boolean;
  errors: ValidationErrors;
  connectionStatus: ConnectionStatus;
  onSelectCountry: (code: CountryCode) => void;
  onChangeRedeemCode: (value: string) => void;
  onApplyRedeemCode: () => void;
  onChangeIpAddress: (value: string) => void;
  onChangeIpCode: (value: string) => void;
  onToggleSimulateFailure: (checked: boolean) => void;
  onFillDemoValues: () => void;
  onCopyIp: () => void;
}

export function ConfigForm({
  selectedCountry,
  redeemCodeInput,
  redeemStatus,
  redeemFeedback,
  ipAddress,
  ipCode,
  simulateFailure,
  errors,
  connectionStatus,
  onSelectCountry,
  onChangeRedeemCode,
  onApplyRedeemCode,
  onChangeIpAddress,
  onChangeIpCode,
  onToggleSimulateFailure,
  onFillDemoValues,
  onCopyIp,
}: ConfigFormProps) {
  const [copiedInline, setCopiedInline] = useState(false);
  const isLocked = connectionStatus === 'connecting' || connectionStatus === 'connected';

  const handleInlineCopy = () => {
    if (!ipAddress.trim()) return;
    onCopyIp();
    setCopiedInline(true);
    window.setTimeout(() => setCopiedInline(false), 1800);
  };

  return (
    <section
      className="glass-panel rounded-2xl p-5 sm:p-6"
      aria-labelledby="config-heading"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="config-heading"
            className="text-lg font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Connection Configuration
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Enter demo parameters or fill sample values to preview the flow.
          </p>
        </div>

        <button
          type="button"
          onClick={onFillDemoValues}
          disabled={isLocked}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/35 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-blue-500/20 hover:text-white whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Fill demo values</span>
        </button>
      </div>

      {isLocked && (
        <div className="mb-4 rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-2 text-xs text-blue-200">
          {connectionStatus === 'connected'
            ? 'Disconnect the active simulation to edit configuration fields.'
            : 'Configuration is locked while establishing the simulated connection.'}
        </div>
      )}

      <div className="space-y-4">
        {/* 1. Country Selection */}
        <CountryDropdown
          selectedCountry={selectedCountry}
          onSelect={onSelectCountry}
          error={errors.country}
          disabled={isLocked}
        />

        {/* 2. Redeem Code */}
        <div>
          <label
            htmlFor="nova-redeem-input"
            className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-300"
          >
            <span>Redeem Code</span>
            <span className="font-normal text-slate-500">Try NOVA2026</span>
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Ticket
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                id="nova-redeem-input"
                type="text"
                value={redeemCodeInput}
                disabled={isLocked}
                onChange={(e) => onChangeRedeemCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onApplyRedeemCode();
                  }
                }}
                placeholder="Enter redeem code"
                autoComplete="off"
                spellCheck={false}
                className={`w-full rounded-xl border py-2.5 pl-9 pr-3 font-mono text-sm uppercase tracking-wide text-slate-100 placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-60 ${
                  redeemStatus === 'valid'
                    ? 'border-cyan-400/55 bg-cyan-950/20'
                    : redeemStatus === 'invalid' || redeemStatus === 'expired' || errors.redeemCode
                      ? 'border-red-500/60 bg-red-950/20'
                      : 'border-slate-700/70 bg-[#081022]/90 hover:border-slate-600 focus:border-cyan-400/60'
                }`}
              />
            </div>
            <button
              type="button"
              onClick={onApplyRedeemCode}
              disabled={isLocked}
              className="cursor-pointer rounded-xl border border-blue-500/40 bg-blue-600/20 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-blue-600/35 hover:text-white whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              Apply
            </button>
          </div>

          {redeemFeedback && (
            <p
              role={redeemStatus === 'valid' ? 'status' : 'alert'}
              className={`mt-1.5 flex items-center gap-1.5 text-xs ${
                redeemStatus === 'valid' ? 'text-cyan-300' : 'text-red-400'
              }`}
            >
              {redeemStatus === 'valid' ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{redeemFeedback}</span>
            </p>
          )}
          {!redeemFeedback && errors.redeemCode && (
            <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.redeemCode}</span>
            </p>
          )}
        </div>

        {/* 3. IP Address & 4. IP Code */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nova-ip-input"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              IP Address
            </label>
            <div className="relative">
              <input
                id="nova-ip-input"
                type="text"
                value={ipAddress}
                disabled={isLocked}
                onChange={(e) => onChangeIpAddress(e.target.value)}
                placeholder="Enter IP Address"
                autoComplete="off"
                spellCheck={false}
                className={`w-full rounded-xl border py-2.5 pl-3.5 pr-10 font-mono text-sm tabular-nums text-slate-100 placeholder:font-sans placeholder:text-slate-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-60 ${
                  errors.ipAddress
                    ? 'border-red-500/60 bg-red-950/20'
                    : 'border-slate-700/70 bg-[#081022]/90 hover:border-slate-600 focus:border-cyan-400/60'
                }`}
              />
              {ipAddress.trim() && (
                <button
                  type="button"
                  onClick={handleInlineCopy}
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                  aria-label="Copy entered IP address"
                >
                  {copiedInline ? (
                    <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
            {errors.ipAddress && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.ipAddress}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="nova-ipcode-input"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              IP Code
            </label>
            <input
              id="nova-ipcode-input"
              type="text"
              value={ipCode}
              disabled={isLocked}
              onChange={(e) => onChangeIpCode(e.target.value)}
              placeholder="Enter IP Code"
              autoComplete="off"
              spellCheck={false}
              className={`w-full rounded-xl border px-3.5 py-2.5 font-mono text-sm uppercase tracking-wider text-slate-100 placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-60 ${
                errors.ipCode
                  ? 'border-red-500/60 bg-red-950/20'
                  : 'border-slate-700/70 bg-[#081022]/90 hover:border-slate-600 focus:border-cyan-400/60'
              }`}
            />
            {errors.ipCode && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.ipCode}
              </p>
            )}
          </div>
        </div>

        {/* Demo outcome toggle for testing failure state */}
        <div className="pt-2 border-t border-slate-800/70">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-slate-400 select-none hover:text-slate-300">
            <input
              type="checkbox"
              checked={simulateFailure}
              disabled={isLocked}
              onChange={(e) => onToggleSimulateFailure(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 disabled:cursor-not-allowed"
            />
            <span>Simulate connection failure on next Connect click (demo test)</span>
          </label>
        </div>
      </div>
    </section>
  );
}
