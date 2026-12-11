import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Ticket,
  Minus,
  Plus,
  Calendar,
  MapPin,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { isSeedDataEnabled } from '../config/env.js';
import EventImage from './EventImage';
import CelebrationCursor from '../animations/CelebrationCursor';

export default function BookingModal({ bookingDraft, onClose }) {
  const { user } = useAuth();
  const { createBooking } = useEvents();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(bookingDraft?.quantity || 1);
  const [attendeeName, setAttendeeName] = useState(user?.fullName || '');
  const [attendeeEmail, setAttendeeEmail] = useState(user?.email || '');
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!bookingDraft) return;
    setQuantity(bookingDraft.quantity || 1);
    setAttendeeName(user?.fullName || '');
    setAttendeeEmail(user?.email || '');
    setConfirmedBooking(null);
    setError('');
  }, [bookingDraft, user]);

  useEffect(() => {
    if (!bookingDraft) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingDraft, onClose]);

  if (!bookingDraft) return null;

  const { event, tier } = bookingDraft;
  const unitPrice = tier?.price ?? event.price;
  const totalPrice = unitPrice * quantity;

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!isSeedDataEnabled()) {
      setError('Direct demo booking is disabled. Use checkout with a configured backend instead.');
      return;
    }
    if (!attendeeName.trim() || !attendeeEmail.trim()) {
      setError('Please provide an attendee name and email for your demo pass.');
      return;
    }
    const booking = createBooking({
      event,
      tier,
      quantity,
      attendeeName: attendeeName.trim(),
      attendeeEmail: attendeeEmail.trim(),
    });
    setConfirmedBooking(booking);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Trigger Celebration Cursor ONLY when booking is successfully confirmed */}
      <CelebrationCursor
        active={Boolean(confirmedBooking)}
        triggerKey={confirmedBooking?.id}
      />

      <div
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#171821] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <Ticket className="h-4 w-4 text-violet-400" />
            <h2 id="booking-modal-title" className="font-display text-base font-bold text-white">
              {confirmedBooking ? 'Booking Confirmation' : 'Review & Confirm Booking'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmedBooking ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="p-6"
          >
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/35"
              >
                <CheckCircle2 className="h-8 w-8" />
                <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-violet-400" />
              </motion.div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                You&apos;re All Set!
              </h3>
              <p className="mt-1.5 text-sm text-zinc-300">
                Your event experience is officially booked.
              </p>

              <div className="mt-5 w-full rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-3">
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-violet-300">
                  Booking Reference
                </span>
                <span className="font-display text-lg font-extrabold tracking-wider text-white">
                  {confirmedBooking.reference}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#101014] p-4 text-xs">
              <div className="flex items-start justify-between gap-4">
                <span className="text-zinc-400">Event Name</span>
                <span className="text-right font-semibold text-white">
                  {confirmedBooking.eventTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Number of Tickets</span>
                <span className="font-medium text-white">
                  {confirmedBooking.quantity} × {confirmedBooking.tierName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Booking Status</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {confirmedBooking.status}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5">
                <span className="font-semibold text-zinc-300">Total Amount</span>
                <span className="font-display text-base font-bold text-white">
                  ₹{confirmedBooking.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3 text-xs font-semibold text-white shadow-lg shadow-purple-600/20 transition-all hover:brightness-110"
              >
                Explore More Events
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/bookings');
                }}
                className="w-full rounded-xl border border-white/15 bg-[#101014] py-3 text-xs font-semibold text-white hover:bg-white/5"
              >
                View My Bookings
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleConfirm} className="p-6">
            {/* Selected Event Summary */}
            <div className="flex gap-3.5 rounded-xl border border-white/10 bg-[#101014] p-3">
              <EventImage
                src={event.image}
                alt={event.title}
                category={event.category}
                className="h-20 w-24 shrink-0 rounded-lg"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-400">
                  {tier?.name || 'Standard Pass'}
                </span>
                <h3 className="truncate font-display text-sm font-bold text-white">
                  {event.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
                  <Calendar className="h-3 w-3 shrink-0" />
                  <span>{event.dateLabel}</span>
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-zinc-400">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {event.venue}, {event.city}
                  </span>
                </p>
              </div>
            </div>

            {/* Attendee Info */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Attendee Name
                </label>
                <input
                  type="text"
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#101014] px-3 py-2 text-xs text-white focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Pass Email
                </label>
                <input
                  type="email"
                  value={attendeeEmail}
                  onChange={(e) => setAttendeeEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#101014] px-3 py-2 text-xs text-white focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Ticket Quantity & Price Calculation */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#101014] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-white">Ticket Quantity</p>
                <p className="text-[11px] text-zinc-400">
                  ₹{unitPrice.toLocaleString('en-IN')} × {quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-6 text-center text-sm font-bold text-white">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Dynamic Total */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-sm font-medium text-zinc-300">Total Amount</span>
              <span className="font-display text-2xl font-bold text-white">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Honest Demo Booking Notice */}
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-[11px] text-amber-200">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>
                Demo Booking Prototype: No real payment or external ticketing backend is
                connected.
              </span>
            </div>

            {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
            >
              Confirm Demo Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
