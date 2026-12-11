import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Minus,
  Plus,
  ArrowRight,
  Pencil,
  ShieldCheck,
  Ticket,
  Compass,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { calculateCheckoutTotals } from '../services/demoPaymentService';
import DashboardNavbar from '../components/DashboardNavbar';
import EventImage from '../components/EventImage';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { events, checkoutDraft, updateCheckoutDraft } = useEvents();
  const navigate = useNavigate();

  const event = checkoutDraft
    ? events.find((e) => e.id === checkoutDraft.eventId)
    : null;

  const [attendeeName, setAttendeeName] = useState(
    checkoutDraft?.attendeeName || user?.fullName || ''
  );
  const [attendeeEmail, setAttendeeEmail] = useState(
    checkoutDraft?.attendeeEmail || user?.email || ''
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (checkoutDraft) {
      setAttendeeName(checkoutDraft.attendeeName || user?.fullName || '');
      setAttendeeEmail(checkoutDraft.attendeeEmail || user?.email || '');
    }
  }, [checkoutDraft, user]);

  if (!checkoutDraft || !event) {
    return (
      <div className="min-h-screen bg-[#101014] text-white">
        <DashboardNavbar />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-[#171821] p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-400">
              <Ticket className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-white">
              Your checkout is empty
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Select an event from the Discover dashboard and click Book Now to start checkout.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white"
            >
              <Compass className="h-4 w-4" />
              <span>Explore Events</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const totals = calculateCheckoutTotals(checkoutDraft.unitPrice, checkoutDraft.quantity);

  const handleTierSwitch = (tier) => {
    updateCheckoutDraft({
      tierId: tier.id,
      tierName: tier.name,
      tierPerk: tier.perk || '',
      unitPrice: tier.price,
    });
  };

  const handleQuantityChange = (nextQty) => {
    const clamped = Math.max(1, Math.min(10, nextQty));
    updateCheckoutDraft({ quantity: clamped });
  };

  const handleContinueToPayment = () => {
    if (!attendeeName.trim() || !attendeeEmail.trim()) {
      setError('Please enter an attendee name and email to continue.');
      return;
    }
    setError('');
    updateCheckoutDraft({
      attendeeName: attendeeName.trim(),
      attendeeEmail: attendeeEmail.trim(),
    });
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Progress Stepper */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Step 1 of 3
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {checkoutDraft.upgradeBookingId ? 'Upgrade Transaction' : 'Checkout & Ticket Review'}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-violet-600 px-3 py-1 text-white">
              1. Checkout
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded-full border border-white/10 bg-[#171821] px-3 py-1 text-zinc-400">
              2. Payment
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded-full border border-white/10 bg-[#171821] px-3 py-1 text-zinc-400">
              3. Confirmed
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Side: Event & Ticket Details */}
          <div className="space-y-6 lg:col-span-7">
            {/* Event Overview Card */}
            <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#171821]">
              <div className="grid sm:grid-cols-12">
                <div className="h-48 sm:col-span-5 sm:h-auto">
                  <EventImage
                    src={event.image}
                    alt={event.title}
                    category={event.category}
                    loading="eager"
                    className="h-full w-full"
                  />
                </div>
                <div className="p-5 sm:col-span-7">
                  <span className="inline-block rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-300">
                    {event.category}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">
                    {event.title}
                  </h2>

                  <div className="mt-3 space-y-2 text-xs text-zinc-300">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                      <span>{event.dateLabel}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-pink-400" />
                      <span>{event.timeLabel}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                      <span>
                        {event.venue}, {event.city}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Ticket Category & Quantity */}
            <section className="rounded-2xl border border-white/10 bg-[#171821] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  Ticket Category &amp; Quantity
                </h3>
                <span className="text-xs text-zinc-400">
                  ₹{totals.unitPrice.toLocaleString('en-IN')} per ticket
                </span>
              </div>

              {event.ticketTiers?.length > 0 && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {event.ticketTiers.map((tier) => {
                    const selected = checkoutDraft.tierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => handleTierSwitch(tier)}
                        className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition-all ${
                          selected
                            ? 'border-violet-500 bg-violet-500/10'
                            : 'border-white/10 bg-[#101014] hover:border-white/25'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{tier.name}</p>
                          <p className="mt-0.5 text-xs text-zinc-400">{tier.perk}</p>
                        </div>
                        <span className="font-display text-sm font-bold text-white">
                          ₹{tier.price.toLocaleString('en-IN')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#101014] px-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-white">Number of Tickets</p>
                  <p className="text-xs text-zinc-400">
                    {checkoutDraft.tierName} · ₹{totals.unitPrice.toLocaleString('en-IN')} each
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(totals.quantity - 1)}
                    aria-label="Decrease ticket quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white hover:border-white/30"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-white">
                    {totals.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(totals.quantity + 1)}
                    aria-label="Increase ticket quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#171821] text-white hover:border-white/30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Attendee Contact Info */}
            <section className="rounded-2xl border border-white/10 bg-[#171821] p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-white">
                Attendee Details
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Your demo e-ticket reference will be issued under this name.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={attendeeName}
                    onChange={(e) => setAttendeeName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#101014] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={attendeeEmail}
                    onChange={(e) => setAttendeeEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#101014] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>
              {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
            </section>
          </div>

          {/* Right Side: Booking Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#171821] p-6 shadow-2xl">
              <h2 className="font-display text-lg font-bold text-white">Booking Summary</h2>
              <p className="mt-1 text-xs text-zinc-400">
                {event.title} · {checkoutDraft.tierName}
              </p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between text-zinc-300">
                  <span>
                    Tickets ({totals.quantity} × ₹{totals.unitPrice.toLocaleString('en-IN')})
                  </span>
                  <span className="font-medium text-white">
                    ₹{totals.ticketSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Convenience Fee (5%)</span>
                  <span className="font-medium text-white">
                    ₹{totals.convenienceFee.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Taxes (18% GST on fee)</span>
                  <span className="font-medium text-white">
                    ₹{totals.taxes.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-sm font-semibold text-zinc-200">
                  Final Payable Amount
                </span>
                <span className="font-display text-2xl font-extrabold text-white">
                  ₹{totals.finalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleContinueToPayment}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate(`/dashboard?event=${encodeURIComponent(event.id)}`)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit Booking</span>
                </button>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#101014] p-3 text-[11px] text-zinc-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                <span>
                  Demo Checkout: Charges shown are illustrative prototype totals. No real money
                  is charged.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
