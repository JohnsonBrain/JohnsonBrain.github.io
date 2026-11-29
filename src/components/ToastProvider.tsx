import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type ToastVariant = "success" | "info" | "error";

type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
};

type ToastItem = ToastInput & {
  id: string;
  variant: ToastVariant;
  leaving?: boolean;
};

type ToastContextValue = {
  notify: (toast: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);
let toastSequence = 0;

const icons = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

const tones = {
  success: "text-mint-400 bg-mint-400/10 border-mint-400/20",
  info: "text-ice-400 bg-ice-400/10 border-ice-400/20",
  error: "text-coral-400 bg-coral-400/10 border-coral-400/20",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof window.setTimeout>>());

  const dismiss = useCallback((id: string) => {
    const activeTimer = timers.current.get(id);
    if (activeTimer) {
      window.clearTimeout(activeTimer);
      timers.current.delete(id);
    }

    setToasts((current) =>
      current.map((item) => (item.id === id ? { ...item, leaving: true } : item)),
    );

    const exitTimer = window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
      timers.current.delete(id);
    }, 200);
    timers.current.set(id, exitTimer);
  }, []);

  const notify = useCallback(
    ({ title, description, variant = "success", duration = 2800 }: ToastInput) => {
      toastSequence += 1;
      const id = `toast-${Date.now()}-${toastSequence}`;
      const item: ToastItem = { id, title, description, variant };

      setToasts((current) => [...current.slice(-3), item]);
      const timer = window.setTimeout(() => dismiss(id), duration);
      timers.current.set(id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const contextValue = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        className="pointer-events-none fixed right-3 top-3 z-[200] flex w-[min(390px,calc(100vw-24px))] flex-col gap-2 sm:right-5 sm:top-5"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => {
          const Icon = icons[toast.variant];
          return (
            <div
              key={toast.id}
              role="status"
              className={`toast-card pointer-events-auto flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-800/90 p-3.5 text-white shadow-glass backdrop-blur-2xl ${
                toast.leaving ? "animate-toast-out" : "animate-toast-in"
              }`}
            >
              <span
                className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl border ${tones[toast.variant]}`}
              >
                <Icon size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-sm font-semibold tracking-[-0.01em]">
                  {toast.title}
                </strong>
                {toast.description ? (
                  <span className="mt-0.5 block text-xs leading-5 text-white/50">
                    {toast.description}
                  </span>
                ) : null}
              </span>
              <button
                type="button"
                className="grid size-7 shrink-0 place-items-center rounded-lg text-white/35 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400"
                onClick={() => dismiss(toast.id)}
                aria-label="关闭提示"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context;
}