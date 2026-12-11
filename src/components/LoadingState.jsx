import { Loader2 } from 'lucide-react';

export default function LoadingState({
  label = 'Loading EVENTRA...',
  fullScreen = false,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-center ${
        fullScreen ? 'min-h-screen bg-[#101014] px-4' : 'py-16'
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-[#171821] text-violet-400 shadow-lg">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
      <p className="text-sm font-medium text-zinc-300">{label}</p>
    </div>
  );
}
