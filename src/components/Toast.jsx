import { useAuthFlow } from '../context/AuthFlowContext';

export default function Toast() {
  const { toast, dismissToast } = useAuthFlow();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md animate-fade-in">
      <div className="bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-2xl shadow-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="material-symbols-outlined text-[20px] text-inverse-primary shrink-0">
            {toast.icon}
          </span>
          <span className="text-xs sm:text-sm font-medium leading-snug">{toast.message}</span>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-inverse-on-surface/70 hover:text-inverse-on-surface shrink-0 flex items-center"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  );
}
