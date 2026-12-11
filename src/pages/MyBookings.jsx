import { Link, useNavigate } from 'react-router-dom';
import { Ticket, Calendar, MapPin, XCircle, ArrowUpCircle, Compass, Receipt } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import DashboardNavbar from '../components/DashboardNavbar';
import EventImage from '../components/EventImage';
import { isSeedDataEnabled } from '../config/env.js';
import ApiErrorState from '../components/ApiErrorState';
import LoadingState from '../components/LoadingState';

export default function MyBookings() {
  const { bookings, cancelBooking, error, loading, refresh } = useEvents();
  const navigate = useNavigate();

  const handleCancel = async (booking) => {
    if (!window.confirm(`Cancel transaction for ${booking.eventTitle}?`)) return;
    await cancelBooking(booking.id);
  };

  const handleUpgrade = (booking) => {
    navigate(`/dashboard?event=${encodeURIComponent(booking.eventId)}&upgradeBooking=${encodeURIComponent(booking.id)}`);
  };

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Tickets &amp; Passes
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              My Bookings
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Review your confirmed {isSeedDataEnabled() ? 'demo ' : ''}passes and booking references.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <Link
              to="/transactions"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171821] px-4 py-2 text-xs font-semibold text-white hover:border-violet-500/40"
            >
              <Receipt className="h-3.5 w-3.5 text-pink-400" />
              <span>Transaction History</span>
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171821] px-4 py-2 text-xs font-semibold text-white hover:border-violet-500/40"
            >
              <Compass className="h-3.5 w-3.5 text-violet-400" />
              <span>Discover More Events</span>
            </Link>
          </div>
        </div>

        {loading ? <LoadingState label="Loading bookings..." /> : error ? <ApiErrorState message={error} onRetry={refresh} /> : bookings.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#171821] px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-400">
              <Ticket className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">
              No bookings yet
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-zinc-400">
              You haven&apos;t booked any events yet. Explore upcoming concerts, workshops, and
              conferences to create your first {isSeedDataEnabled() ? 'demo ' : ''}pass.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#171821] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <EventImage
                    src={booking.eventImage}
                    alt={booking.eventTitle}
                    category={booking.eventCategory}
                    className="h-36 w-full shrink-0 rounded-xl sm:h-24 sm:w-36"
                  />

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                        {booking.status}
                      </span>
                      <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-violet-300">
                        {booking.reference}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold text-white">
                      {booking.eventTitle}
                    </h2>

                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-violet-400" />
                        {booking.eventDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-pink-400" />
                        {booking.venue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-xs text-zinc-400">
                      {booking.quantity} × {booking.tierName}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-bold text-white">
                      ₹{booking.totalAmount.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleCancel(booking)}
                      aria-label={`Cancel transaction for ${booking.reference}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/5 px-3 py-2 text-xs font-semibold text-rose-300 transition-colors hover:border-rose-500/50 hover:bg-rose-500/10"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Cancel Transaction</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpgrade(booking)}
                      aria-label={`Upgrade transaction for ${booking.reference}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-200 transition-colors hover:border-violet-500/60 hover:bg-violet-500/20"
                    >
                      <ArrowUpCircle className="h-4 w-4" />
                      <span>Upgrade Transaction</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
