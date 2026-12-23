import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { ConfigForm } from './components/ConfigForm';
import { ConnectionCore } from './components/ConnectionCore';
import { ConnectionInfoCard } from './components/ConnectionInfoCard';
import { DemoGuideModal } from './components/DemoGuideModal';
import { LocationsView } from './components/LocationsView';
import { SessionLogView } from './components/SessionLogView';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { WorldMapPreview } from './components/WorldMapPreview';
import { CONNECT_STEPS, COUNTRIES, evaluateRedeemCode } from './data/demoData';
import type {
  ActiveView,
  ConnectionStatus,
  CountryCode,
  RedeemStatus,
  SessionLogEntry,
  ToastItem,
  ValidationErrors,
} from './types/vpn';
import {
  copyTextToClipboard,
  formatDuration,
  isFailureTriggerIp,
  isValidIpCode,
  isValidIpv4,
} from './utils/validation';

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [guideOpen, setGuideOpen] = useState(false);

  // Configuration state (pure React memory, no LocalStorage)
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | null>(null);
  const [redeemCodeInput, setRedeemCodeInput] = useState('');
  const [appliedRedeemCode, setAppliedRedeemCode] = useState('');
  const [redeemStatus, setRedeemStatus] = useState<RedeemStatus>('none');
  const [redeemLabel, setRedeemLabel] = useState('Not applied');
  const [redeemFeedback, setRedeemFeedback] = useState<string | null>(null);
  const [ipAddress, setIpAddress] = useState('');
  const [ipCode, setIpCode] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});

  // Connection simulation state
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [connectStepIndex, setConnectStepIndex] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [failureReason, setFailureReason] = useState<string | null>(null);

  // Session log & toasts
  const [sessionLog, setSessionLog] = useState<SessionLogEntry[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const connectTimersRef = useRef<number[]>([]);
  const durationIntervalRef = useRef<number | null>(null);
  const toastTimersRef = useRef<Map<string, number>>(new Map());

  const selectedCountry = useMemo(
    () => COUNTRIES.find((c) => c.code === selectedCountryCode) ?? null,
    [selectedCountryCode]
  );

  const clearConnectTimers = useCallback(() => {
    connectTimersRef.current.forEach((id) => window.clearTimeout(id));
    connectTimersRef.current = [];
  }, []);

  const clearDurationTimer = useCallback(() => {
    if (durationIntervalRef.current !== null) {
      window.clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    const activeToastTimers = toastTimersRef.current;
    return () => {
      clearConnectTimers();
      clearDurationTimer();
      activeToastTimers.forEach((id) => window.clearTimeout(id));
      activeToastTimers.clear();
    };
  }, [clearConnectTimers, clearDurationTimer]);

  const dismissToast = useCallback((id: string) => {
    const timer = toastTimersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (type: ToastItem['type'], title: string, description?: string) => {
      const id = makeId();
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const appendLog = useCallback(
    (event: string, detail: string, tone: SessionLogEntry['tone'] = 'neutral') => {
      setSessionLog((prev) => [
        { id: makeId(), timestamp: new Date(), event, detail, tone },
        ...prev,
      ]);
    },
    []
  );

  const handleSelectCountry = useCallback(
    (code: CountryCode) => {
      if (connectionStatus === 'connecting' || connectionStatus === 'connected') {
        pushToast('info', 'Disconnect to change country', 'End the active simulation before switching nodes.');
        return;
      }
      setSelectedCountryCode(code);
      setErrors((prev) => ({ ...prev, country: undefined }));
      if (connectionStatus === 'failed') {
        setConnectionStatus('disconnected');
        setFailureReason(null);
      }
      const target = COUNTRIES.find((c) => c.code === code);
      if (target) {
        appendLog('Country selected', `${target.name} (${target.city})`, 'neutral');
      }
    },
    [appendLog, connectionStatus, pushToast]
  );

  const handleChooseFromLocations = useCallback(
    (code: CountryCode, prefillSample: boolean) => {
      const target = COUNTRIES.find((c) => c.code === code);
      if (!target) return;

      if (connectionStatus === 'connecting' || connectionStatus === 'connected') {
        setActiveView('dashboard');
        pushToast('info', 'Simulation active', 'Disconnect first to switch to a different location.');
        return;
      }

      setSelectedCountryCode(code);
      if (prefillSample) {
        setIpAddress(target.sampleIp);
        setIpCode(target.sampleIpCode);
      }
      setErrors({});
      setConnectionStatus('disconnected');
      setFailureReason(null);
      setActiveView('dashboard');
      appendLog('Location loaded', `${target.name} (${target.city}) with sample IP ${target.sampleIp}`, 'neutral');
      pushToast('success', `${target.name} selected`, `Sample details loaded for ${target.city}.`);
    },
    [appendLog, connectionStatus, pushToast]
  );

  const handleApplyRedeemCode = useCallback(
    (overrideCode?: string) => {
      const raw = overrideCode !== undefined ? overrideCode : redeemCodeInput;
      if (overrideCode !== undefined) {
        setRedeemCodeInput(overrideCode);
      }
      const result = evaluateRedeemCode(raw);
      setRedeemStatus(result.status);
      setRedeemLabel(result.label);
      setRedeemFeedback(result.message);

      if (result.status === 'valid') {
        const normalized = raw.trim().toUpperCase();
        setAppliedRedeemCode(normalized);
        setErrors((prev) => ({ ...prev, redeemCode: undefined }));
        appendLog('Redeem code applied', `${normalized} — ${result.label}`, 'success');
        pushToast('success', 'Redeem code applied', result.message);
      } else if (result.status === 'expired') {
        setAppliedRedeemCode('');
        setErrors((prev) => ({ ...prev, redeemCode: result.message }));
        appendLog('Redeem code expired', raw.trim().toUpperCase(), 'warning');
        pushToast('warning', 'Redeem code expired', result.message);
      } else if (result.status === 'invalid') {
        setAppliedRedeemCode('');
        setErrors((prev) => ({ ...prev, redeemCode: result.message }));
        appendLog('Invalid redeem code', raw.trim().toUpperCase(), 'error');
        pushToast('error', 'Invalid redeem code', result.message);
      } else {
        setAppliedRedeemCode('');
        setErrors((prev) => ({ ...prev, redeemCode: result.message }));
        pushToast('warning', 'Enter a redeem code', result.message);
      }
    },
    [appendLog, pushToast, redeemCodeInput]
  );

  const handleChangeRedeemCode = useCallback((value: string) => {
    setRedeemCodeInput(value);
    setRedeemFeedback(null);
    setRedeemStatus('none');
    setRedeemLabel('Not applied');
    setAppliedRedeemCode('');
    setErrors((prev) => ({ ...prev, redeemCode: undefined }));
  }, []);

  const handleFillDemoValues = useCallback(() => {
    if (connectionStatus === 'connecting' || connectionStatus === 'connected') return;
    const target = selectedCountry ?? COUNTRIES[0];
    setSelectedCountryCode(target.code);
    setIpAddress(target.sampleIp);
    setIpCode(target.sampleIpCode);
    setRedeemCodeInput('NOVA2026');
    setAppliedRedeemCode('NOVA2026');
    setRedeemStatus('valid');
    setRedeemLabel('Verified · Demo Access Pass');
    setRedeemFeedback('Demo access code verified (simulation only).');
    setSimulateFailure(false);
    setErrors({});
    setConnectionStatus('disconnected');
    setFailureReason(null);
    appendLog('Demo values loaded', `${target.name} · ${target.sampleIp} · NOVA2026`, 'neutral');
    pushToast('info', 'Demo values filled', `Ready to connect to ${target.name} (${target.city}).`);
  }, [appendLog, connectionStatus, pushToast, selectedCountry]);

  const handleCopyIp = useCallback(async () => {
    const value = ipAddress.trim();
    if (!value) {
      pushToast('warning', 'No IP address to copy', 'Enter an IP address first.');
      return;
    }
    const ok = await copyTextToClipboard(value);
    if (ok) {
      pushToast('success', 'IP address copied', value);
    } else {
      pushToast('error', 'Copy failed', 'Unable to access the clipboard in this browser.');
    }
  }, [ipAddress, pushToast]);

  const handleConnect = useCallback(() => {
    if (connectionStatus === 'connecting' || connectionStatus === 'connected') return;

    const nextErrors: ValidationErrors = {};

    if (!selectedCountryCode) {
      nextErrors.country = 'Please select a country node.';
    }

    const trimmedIp = ipAddress.trim();
    if (!trimmedIp) {
      nextErrors.ipAddress = 'Enter an IP address.';
    } else if (!isValidIpv4(trimmedIp)) {
      nextErrors.ipAddress = 'Enter a valid IPv4 address (e.g., 198.51.100.24).';
    }

    const trimmedCode = ipCode.trim();
    if (!trimmedCode) {
      nextErrors.ipCode = 'Enter an IP code.';
    } else if (!isValidIpCode(trimmedCode)) {
      nextErrors.ipCode = 'Use 3–12 letters, numbers, or hyphens (e.g., US-4821).';
    }

    // If user typed a redeem code, validate it right away
    let effectiveRedeemStatus = redeemStatus;
    if (redeemCodeInput.trim() && appliedRedeemCode !== redeemCodeInput.trim().toUpperCase()) {
      const checked = evaluateRedeemCode(redeemCodeInput);
      setRedeemStatus(checked.status);
      setRedeemLabel(checked.label);
      setRedeemFeedback(checked.message);
      effectiveRedeemStatus = checked.status;
      if (checked.status === 'valid') {
        setAppliedRedeemCode(redeemCodeInput.trim().toUpperCase());
      } else {
        nextErrors.redeemCode = checked.message;
      }
    } else if (effectiveRedeemStatus === 'invalid' || effectiveRedeemStatus === 'expired') {
      nextErrors.redeemCode = redeemFeedback ?? 'Please enter a valid demo redeem code or clear the field.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      pushToast('error', 'Check your inputs', 'Fix the highlighted fields before connecting.');
      return;
    }

    setErrors({});
    setFailureReason(null);
    setDurationSeconds(0);
    setConnectStepIndex(0);
    setConnectionStatus('connecting');
    clearConnectTimers();
    clearDurationTimer();

    const targetCountry = COUNTRIES.find((c) => c.code === selectedCountryCode);
    const shouldFail = simulateFailure || isFailureTriggerIp(trimmedIp);

    // Advance smoothly through simulated handshake stages
    CONNECT_STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      const timerId = window.setTimeout(() => {
        setConnectStepIndex(idx);
      }, idx * 550);
      connectTimersRef.current.push(timerId);
    });

    const finishTimer = window.setTimeout(() => {
      if (shouldFail) {
        const reason = isFailureTriggerIp(trimmedIp)
          ? `Simulated endpoint ${trimmedIp} is unreachable.`
          : 'Simulated handshake timed out because failure test mode is enabled.';
        setConnectionStatus('failed');
        setFailureReason(reason);
        appendLog(
          'Simulated connection failed',
          `${targetCountry?.name ?? 'Unknown'} (${trimmedIp}) — ${reason}`,
          'error'
        );
        pushToast('error', 'Connection failed (simulated)', reason);
        return;
      }

      setConnectionStatus('connected');
      setDurationSeconds(0);
      durationIntervalRef.current = window.setInterval(() => {
        setDurationSeconds((prev) => prev + 1);
      }, 1000);

      appendLog(
        'Connected (simulated)',
        `${targetCountry?.name ?? ''} · ${targetCountry?.city ?? ''} · ${trimmedIp} (${trimmedCode.toUpperCase()})`,
        'success'
      );
      pushToast(
        'success',
        'Simulated VPN connected',
        `Demo session active via ${targetCountry?.name ?? 'selected region'}. Your real IP is unchanged.`
      );
    }, CONNECT_STEPS.length * 550 + 180);

    connectTimersRef.current.push(finishTimer);
  }, [
    appendLog,
    appliedRedeemCode,
    clearConnectTimers,
    clearDurationTimer,
    connectionStatus,
    ipAddress,
    ipCode,
    pushToast,
    redeemCodeInput,
    redeemFeedback,
    redeemStatus,
    selectedCountryCode,
    simulateFailure,
  ]);

  const handleDisconnect = useCallback(() => {
    clearConnectTimers();
    clearDurationTimer();
    const lasted = formatDuration(durationSeconds);
    const label = selectedCountry ? `${selectedCountry.name} (${selectedCountry.city})` : 'Demo node';
    setConnectionStatus('disconnected');
    setDurationSeconds(0);
    setFailureReason(null);
    appendLog('Disconnected', `${label} · Session duration ${lasted}`, 'neutral');
    pushToast('info', 'Simulation disconnected', `Ended session after ${lasted}.`);
  }, [appendLog, clearConnectTimers, clearDurationTimer, durationSeconds, pushToast, selectedCountry]);

  const handleReset = useCallback(() => {
    clearConnectTimers();
    clearDurationTimer();
    setSelectedCountryCode(null);
    setRedeemCodeInput('');
    setAppliedRedeemCode('');
    setRedeemStatus('none');
    setRedeemLabel('Not applied');
    setRedeemFeedback(null);
    setIpAddress('');
    setIpCode('');
    setSimulateFailure(false);
    setErrors({});
    setConnectionStatus('disconnected');
    setConnectStepIndex(0);
    setDurationSeconds(0);
    setFailureReason(null);
    appendLog('Configuration reset', 'All demo fields cleared.', 'warning');
    pushToast('info', 'Configuration reset', 'All demo inputs and timers have been cleared.');
  }, [appendLog, clearConnectTimers, clearDurationTimer, pushToast]);

  const handleClearLog = useCallback(() => {
    setSessionLog([]);
    pushToast('info', 'Session log cleared', 'In-memory activity history removed.');
  }, [pushToast]);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-80"
      />

      <TopBar
        activeView={activeView}
        onChangeView={setActiveView}
        onOpenGuide={() => setGuideOpen(true)}
        logCount={sessionLog.length}
      />

      <main className="relative z-10 mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeView === 'dashboard' && (
          <div className="space-y-6 animate-panel-enter">
            {/* Page intro + explicit demo notice */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  VPN Connection Dashboard
                </h1>
                <p className="mt-1 flex items-start gap-2 text-xs sm:text-sm text-slate-400">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>
                    Interactive demonstration only — no real VPN tunnel is established and your actual IP address is not changed.
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('locations')}
                className="self-start lg:self-auto cursor-pointer text-xs font-medium text-cyan-300 underline decoration-cyan-400/35 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-300 whitespace-nowrap"
              >
                Browse all 10 locations
              </button>
            </div>

            {/* Asymmetric 12-column dashboard layout */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Left primary column: Connection orb + interactive route map */}
              <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-6 flex flex-col gap-6">
                <ConnectionCore
                  status={connectionStatus}
                  selectedCountry={selectedCountry}
                  ipAddress={ipAddress}
                  durationSeconds={durationSeconds}
                  connectStepIndex={connectStepIndex}
                  failureReason={failureReason}
                  onConnect={handleConnect}
                  onDisconnect={handleDisconnect}
                />

                <WorldMapPreview
                  selectedCountry={selectedCountry}
                  status={connectionStatus}
                  onSelectCountry={handleSelectCountry}
                />
              </div>

              {/* Right secondary column: Config form + Connection Info card */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <ConfigForm
                  selectedCountry={selectedCountry}
                  redeemCodeInput={redeemCodeInput}
                  redeemStatus={redeemStatus}
                  redeemFeedback={redeemFeedback}
                  ipAddress={ipAddress}
                  ipCode={ipCode}
                  simulateFailure={simulateFailure}
                  errors={errors}
                  connectionStatus={connectionStatus}
                  onSelectCountry={handleSelectCountry}
                  onChangeRedeemCode={handleChangeRedeemCode}
                  onApplyRedeemCode={() => handleApplyRedeemCode()}
                  onChangeIpAddress={(val) => {
                    setIpAddress(val);
                    if (errors.ipAddress) setErrors((prev) => ({ ...prev, ipAddress: undefined }));
                    if (connectionStatus === 'failed') {
                      setConnectionStatus('disconnected');
                      setFailureReason(null);
                    }
                  }}
                  onChangeIpCode={(val) => {
                    setIpCode(val);
                    if (errors.ipCode) setErrors((prev) => ({ ...prev, ipCode: undefined }));
                  }}
                  onToggleSimulateFailure={setSimulateFailure}
                  onFillDemoValues={handleFillDemoValues}
                  onCopyIp={handleCopyIp}
                />

                <ConnectionInfoCard
                  selectedCountry={selectedCountry}
                  ipAddress={ipAddress}
                  ipCode={ipCode}
                  status={connectionStatus}
                  durationSeconds={durationSeconds}
                  redeemStatus={redeemStatus}
                  redeemLabel={redeemLabel}
                  onCopyIp={handleCopyIp}
                  onReset={handleReset}
                />
              </div>
            </div>
          </div>
        )}

        {activeView === 'locations' && (
          <LocationsView
            selectedCountry={selectedCountry}
            onChooseLocation={handleChooseFromLocations}
          />
        )}

        {activeView === 'history' && (
          <SessionLogView
            entries={sessionLog}
            onClearLog={handleClearLog}
            onGoToDashboard={() => setActiveView('dashboard')}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-slate-800/70 bg-[#050811]/75">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>NOVA VPN · Demo interface simulation (no real network tunneling).</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
            >
              Demo Guide
            </button>
            <button
              type="button"
              onClick={() => setActiveView('locations')}
              className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
            >
              Locations
            </button>
            <button
              type="button"
              onClick={() => setActiveView('history')}
              className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
            >
              Session Log
            </button>
          </div>
        </div>
      </footer>

      <DemoGuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onApplySampleCode={(code) => {
          setActiveView('dashboard');
          if (connectionStatus === 'connecting' || connectionStatus === 'connected') {
            pushToast('info', 'Disconnect first', 'End the active simulation to apply a different code.');
            return;
          }
          handleApplyRedeemCode(code);
        }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
