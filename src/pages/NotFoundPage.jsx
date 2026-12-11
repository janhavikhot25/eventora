import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#101014] px-4 text-center text-white">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#171821] p-8 shadow-2xl sm:p-12">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold text-violet-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>EVENTRA</span>
        </div>

        <p className="mt-6 bg-gradient-to-r from-violet-400 via-purple-400 to-pink-500 bg-clip-text font-display text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl">
          404
        </p>

        <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          The page you&apos;re looking for doesn&apos;t exist, was moved, or the link may be
          incorrect.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-all hover:brightness-110"
          >
            <Home className="h-4 w-4" />
            <span>Return to Homepage</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
