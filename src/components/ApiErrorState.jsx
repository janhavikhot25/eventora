import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ApiErrorState({
  title = 'Unable to load data',
  message = 'A network or server error occurred while contacting the backend.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 px-6 py-10 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-[#171821] text-rose-400">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-rose-200/90">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171821] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-violet-500/40"
        >
          <RefreshCw className="h-3.5 w-3.5 text-violet-400" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
