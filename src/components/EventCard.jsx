import { Heart, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import EventImage from './EventImage';
import ElectricBorder from '../animations/ElectricBorder';
import CursorSpotlight from './CursorSpotlight';

export default function EventCard({ event, onViewDetails }) {
  const { isSaved, toggleSave } = useEvents();
  const saved = isSaved(event.id);
  const handleToggleSave = async () => { await toggleSave(event.id); };

  const cardInner = (
    <CursorSpotlight as="article" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171821] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40 hover:shadow-[0_14px_38px_rgba(0,0,0,0.5)]">
      <div aria-hidden="true" className="event-card-spotlight-glow" />
      {/* Compact Image Header */}
      <div className="relative h-44 w-full overflow-hidden">
        <EventImage
          src={event.image}
          alt={event.title}
          category={event.category}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171821]/80 via-transparent to-black/30" />

        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#101014]/75 px-2.5 py-1 text-[11px] font-semibold text-violet-200 backdrop-blur-md">
          {event.category}
        </span>

        {/* Save / Heart Button */}
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label={saved ? `Remove ${event.title} from saved events` : `Save ${event.title}`}
          aria-pressed={saved}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all ${
            saved
              ? 'border-pink-500/50 bg-pink-500/20 text-pink-400'
              : 'border-white/15 bg-[#101014]/70 text-zinc-200 hover:border-white/30 hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-pink-500 text-pink-500' : ''}`} />
        </button>
      </div>

      {/* Compact Content Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-violet-400">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>{event.dateLabel}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-1 font-display text-base font-bold text-white transition-colors group-hover:text-violet-200">
            {event.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            <span className="line-clamp-1">
              {event.venue}, {event.city}
            </span>
          </p>
        </div>

        {/* Footer: Starting Price + View Details */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
              Starts at
            </span>
            <span className="font-display text-base font-bold text-white">
              ₹{event.price.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(event)}
            className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-gradient-to-r hover:from-violet-600 hover:to-pink-600 hover:ring-transparent"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </CursorSpotlight>
  );

  return (
    <ElectricBorder
      color="#a855f7"
      speed={1}
      chaos={0.75}
      thickness={2}
      borderRadius={16}
      className="h-full"
      hoverOnly
    >
      {cardInner}
    </ElectricBorder>
  );
}
