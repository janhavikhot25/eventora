import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import DashboardNavbar from '../components/DashboardNavbar';
import EventGrid from '../components/EventGrid';
import EventDetails from '../components/EventDetails';
import LoadingState from '../components/LoadingState';
import ApiErrorState from '../components/ApiErrorState';

export default function SavedEvents() {
  const { user } = useAuth();
  const { savedEvents, startCheckout, loading, error, refresh } = useEvents();
  const navigate = useNavigate();
  const [activeEvent, setActiveEvent] = useState(null);

  const handleBookNow = (draft) => {
    setActiveEvent(null);
    startCheckout({
      ...draft,
      attendeeName: user?.fullName || '',
      attendeeEmail: user?.email || '',
    });
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-400">
              Your Wishlist
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Saved Events
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Events you bookmarked for later. Click the heart icon anytime to remove one.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-[#171821] px-4 py-2 text-xs font-semibold text-white hover:border-violet-500/40"
          >
            <Compass className="h-3.5 w-3.5 text-violet-400" />
            <span>Explore Events</span>
          </Link>
        </div>

        {loading ? <LoadingState label="Loading saved events..." /> : error ? <ApiErrorState message={error} onRetry={refresh} /> : savedEvents.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#171821] px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-pink-400">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">
              No saved events yet
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-zinc-400">
              Tap the heart icon on any event card in the Discover feed to keep track of events
              you don&apos;t want to miss.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
            >
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="mt-8 pb-12">
            <EventGrid
              events={savedEvents}
              onViewDetails={(evt) => setActiveEvent(evt)}
            />
          </div>
        )}
      </main>

      <EventDetails
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
        onBookNow={handleBookNow}
      />
    </div>
  );
}
