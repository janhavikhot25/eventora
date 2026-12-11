import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { EVENT_CATEGORIES } from '../data/events';
import DashboardNavbar from '../components/DashboardNavbar';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import EventGrid from '../components/EventGrid';
import EventDetails from '../components/EventDetails';
import LoadingState from '../components/LoadingState';
import ApiErrorState from '../components/ApiErrorState';

export default function Dashboard() {
  const { user } = useAuth();
  const { events, startCheckout, loading, error, refresh } = useEvents();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategoryParam = searchParams.get('category');
  const validInitialCategory =
    initialCategoryParam && EVENT_CATEGORIES.includes(initialCategoryParam)
      ? initialCategoryParam
      : 'All Events';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(validInitialCategory);
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [sortBy, setSortBy] = useState('date-asc');

  const [activeEvent, setActiveEvent] = useState(null);

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam && EVENT_CATEGORIES.includes(catParam)) {
      setSelectedCategory(catParam);
    }
    const eventParam = searchParams.get('event');
    if (eventParam) {
      const matched = events.find((e) => e.id === eventParam);
      if (matched) {
        setActiveEvent(matched);
      }
    }
  }, [searchParams, events]);

  const locations = useMemo(() => {
    const cities = Array.from(new Set(events.map((e) => e.city))).sort();
    return ['All Locations', ...cities];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = events.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All Events' || event.category === selectedCategory;
      const matchesLocation =
        selectedLocation === 'All Locations' || event.city === selectedLocation;
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.city.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query);

      return matchesCategory && matchesLocation && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'date-asc') return a.dateISO.localeCompare(b.dateISO);
      if (sortBy === 'date-desc') return b.dateISO.localeCompare(a.dateISO);
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [events, searchQuery, selectedCategory, selectedLocation, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Events');
    setSelectedLocation('All Locations');
    setSortBy('date-asc');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const handleBookNow = (draft) => {
    const upgradeBookingId = searchParams.get('upgradeBooking') || null;
    setActiveEvent(null);
    const params = new URLSearchParams(searchParams);
    params.delete('event');
    params.delete('upgradeBooking');
    setSearchParams(params, { replace: true });
    startCheckout({
      ...draft,
      attendeeName: user?.fullName || '',
      attendeeEmail: user?.email || '',
      upgradeBookingId,
    });
    navigate('/checkout');
  };

  const handleCloseEventDetails = () => {
    setActiveEvent(null);
    if (searchParams.has('event') || searchParams.has('upgradeBooking')) {
      const params = new URLSearchParams(searchParams);
      params.delete('event');
      params.delete('upgradeBooking');
      setSearchParams(params, { replace: true });
    }
  };

  const firstName = user?.fullName?.split(' ')[0] || 'Explorer';

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} wide />

      <main className="mx-auto w-full max-w-[1800px] px-3 py-8 sm:px-5 lg:px-6">
        {loading ? <LoadingState label="Loading events..." /> : error ? <ApiErrorState message={error} onRetry={refresh} /> : <>
        {/* Welcome Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, {firstName}!
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Find something exciting happening around you.
            </p>
          </div>
          <p className="text-xs text-zinc-500">
            Showing {filteredEvents.length} of {events.length} {events.length === 1 ? 'event' : 'events'}
          </p>
        </section>

        {/* Featured Search & Sorting Bar */}
        <section className="mt-6">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            locations={locations}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={handleResetFilters}
          />
        </section>

        {/* Horizontal Category Filter Pills */}
        <section className="mt-6">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </section>

        {/* Compact Responsive Event Grid */}
        <section className="mt-6 pb-12">
          <EventGrid
            events={filteredEvents}
            onViewDetails={(evt) => setActiveEvent(evt)}
            onResetFilters={handleResetFilters}
          />
        </section>
        </>}
      </main>

      <EventDetails
        event={activeEvent}
        onClose={handleCloseEventDetails}
        onBookNow={handleBookNow}
      />
    </div>
  );
}
