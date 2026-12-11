import { SearchX } from 'lucide-react';
import EventCard from './EventCard';

export default function EventGrid({
  events,
  onViewDetails,
  onResetFilters,
  emptyTitle = 'No events found',
  emptyDescription = 'Try adjusting your search keywords, category, or city filter.',
}) {
  if (!events.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#171821] px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-white">{emptyTitle}</h3>
        <p className="mt-1.5 max-w-md text-sm text-zinc-400">{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            Show All Events
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
