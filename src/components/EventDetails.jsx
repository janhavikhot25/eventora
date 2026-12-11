import { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Minus,
  Plus,
  Users,
  Check,
  Ticket,
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import EventImage from './EventImage';

export default function EventDetails({ event, onClose, onBookNow }) {
  const { isSaved, toggleSave } = useEvents();
  const handleToggleSave = async () => { if (event) await toggleSave(event.id); };
  const [selectedTier, setSelectedTier] = useState(
    event?.ticketTiers?.[0] ?? { id: 'standard', name: 'General Pass', price: event?.price ?? 0 }
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!event) return;
    setSelectedTier(
      event.ticketTiers?.[0] ?? { id: 'standard', name: 'General Pass', price: event.price }
    );
    setQuantity(1);
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const saved = isSaved(event.id);
  const unitPrice = selectedTier?.price ?? event.price;
  const totalPrice = unitPrice * quantity;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-details-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#171821] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cover Photograph */}
        <div className="relative h-56 w-full sm:h-72">
          <EventImage
            src={event.image}
            alt={event.title}
            category={event.category}
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171821] via-[#171821]/25 to-black/40" />

          {/* Back / Close & Save Controls */}
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close event details"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101014]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:bg-[#101014]"
            >
              <X className="h-3.5 w-3.5" />
              <span>Close</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={saved ? 'Remove from saved events' : 'Save event'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101014]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:bg-[#101014]"
            >
              <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-pink-500 text-pink-500' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block rounded-full bg-violet-600/90 px-3 py-1 text-[11px] font-semibold text-white">
              {event.category}
            </span>
            <h2
              id="event-details-title"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {event.title}
            </h2>
          </div>
        </div>

        {/* Details Content */}
        <div className="p-6 sm:p-8">
          {/* Date, Time, Venue Grid */}
          <div className="grid gap-4 rounded-xl border border-white/10 bg-[#101014] p-4 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">Date</p>
                <p className="mt-0.5 text-xs font-semibold text-white">{event.dateLabel}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">Time</p>
                <p className="mt-0.5 text-xs font-semibold text-white">{event.timeLabel}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">Venue</p>
                <p className="mt-0.5 text-xs font-semibold text-white">{event.venue}</p>
                <p className="mt-0.5 text-[11px] text-zinc-400">{event.address}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">About this event</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <Users className="h-3.5 w-3.5 text-violet-400" />
                <span>Hosted by {event.organizer}</span>
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{event.description}</p>
          </div>

          {/* Ticket Categories */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-white">Select Ticket Category</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {event.ticketTiers.map((tier) => {
                const active = selectedTier?.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-violet-500 bg-violet-500/10'
                        : 'border-white/10 bg-[#101014] hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{tier.name}</span>
                        {active && <Check className="h-3.5 w-3.5 text-violet-400" />}
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{tier.perk}</p>
                    </div>
                    <span className="font-display text-sm font-bold text-white">
                      ₹{tier.price.toLocaleString('en-IN')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Book Now Bar */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#101014] p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">Tickets</p>
                <div className="mt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease ticket quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white hover:border-white/30"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase ticket quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white hover:border-white/30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="border-l border-white/10 pl-4">
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">Total</p>
                <p className="font-display text-xl font-bold text-white">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookNow({ event, tier: selectedTier, quantity })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
            >
              <Ticket className="h-4 w-4" />
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
