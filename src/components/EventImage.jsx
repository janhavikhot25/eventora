import { useState } from 'react';
import { CalendarDays } from 'lucide-react';

export default function EventImage({
  src,
  alt,
  category = 'Event',
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1e1f2d] via-[#171821] to-[#261a38] p-4 text-center ${className}`}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-violet-300">
          <CalendarDays className="h-5 w-5" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
          {category}
        </span>
        <span className="mt-1 line-clamp-2 text-xs text-zinc-400">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#171821] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#171821] via-[#212331] to-[#171821]" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
