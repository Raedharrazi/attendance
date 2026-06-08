import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const ICONS = {
  success: { icon: CheckCircle, cls: 'text-emerald-500' },
  error:   { icon: XCircle,     cls: 'text-red-500'     },
  warning: { icon: AlertCircle, cls: 'text-amber-500'   },
  info:    { icon: Info,        cls: 'text-brand-500'   },
};

const BARS = {
  success: 'bg-emerald-500',
  error:   'bg-red-500',
  warning: 'bg-amber-500',
  info:    'bg-brand-500',
};

function ToastItem({ id, type = 'info', title, message, onClose }) {
  const { icon: Icon, cls } = ICONS[type] ?? ICONS.info;
  return (
    <div className="relative overflow-hidden bg-white rounded-2xl shadow-card-hover border border-slate-100 flex items-start gap-3 p-4 w-80 toast-enter animate-slide-in-right">
      <div className={`mt-0.5 shrink-0 ${cls}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-semibold text-slate-800 mb-0.5">{title}</p>}
        <p className="text-sm text-slate-500 leading-snug">{message}</p>
      </div>
      <button
        onClick={() => onClose(id)}
        className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors"
      >
        <X size={14} />
      </button>
      {/* Progress bar */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 ${BARS[type]} rounded-full`}
        style={{ animation: 'shrinkBar 3.5s linear forwards' }}
      />
      <style>{`
        @keyframes shrinkBar { from { width: 100%; } to { width: 0%; } }
      `}</style>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toast = useCallback(({ type = 'info', title, message, duration = 3500 }) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast portal */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2">
        {toasts.map(t => (
          <ToastItem key={t.id} {...t} onClose={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
