import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastItem } from '../types/vpn';

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
      aria-live="polite"
      aria-relevant="additions removals"
    >
      {toasts.map((toast) => {
        const config = {
          success: {
            border: 'border-cyan-400/40',
            iconColor: 'text-cyan-400',
            Icon: CheckCircle2,
          },
          error: {
            border: 'border-red-500/45',
            iconColor: 'text-red-400',
            Icon: AlertCircle,
          },
          warning: {
            border: 'border-amber-400/45',
            iconColor: 'text-amber-300',
            Icon: AlertTriangle,
          },
          info: {
            border: 'border-blue-400/40',
            iconColor: 'text-blue-400',
            Icon: Info,
          },
        }[toast.type];

        const Icon = config.Icon;

        return (
          <div
            key={toast.id}
            role={toast.type === 'error' ? 'alert' : 'status'}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border ${config.border} bg-[#091224]/95 p-3.5 shadow-2xl shadow-black/60 backdrop-blur-xl animate-toast-enter`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-100 leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="cursor-pointer rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
