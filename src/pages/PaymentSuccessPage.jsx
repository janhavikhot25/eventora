import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Sparkles,
  Ticket,
  Compass,
  Calendar,
  MapPin,
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import DashboardNavbar from '../components/DashboardNavbar';
import EventImage from '../components/EventImage';
import CelebrationCursor from '../animations/CelebrationCursor';
import { isSeedDataEnabled } from '../config/env.js';

export default function PaymentSuccessPage() {
  const location = useLocation();
  const { lastTransaction } = useEvents();

  const transaction = location.state?.transaction || lastTransaction;

  if (!transaction) {
    return (
      <div className="min-h-screen bg-[#101014] text-white">
        <DashboardNavbar />
        <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-[#171821] p-10">
            <h1 className="font-display text-2xl font-bold text-white">
              No recent payment confirmation found
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              {isSeedDataEnabled() ? 'Complete a demo booking' : 'Complete a booking'} from the Discover dashboard or check your existing bookings.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/bookings"
                className="rounded-xl border border-white/15 bg-[#101014] px-5 py-2.5 text-xs font-semibold text-white"
              >
                View My Bookings
              </Link>
              <Link
                to="/dashboard"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2.5 text-xs font-semibold text-white"
              >
                Explore More Events
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      {/* Trigger CelebrationCursor ONLY on confirmed successful payment */}
      <CelebrationCursor
        active={Boolean(transaction)}
        triggerKey={transaction.transactionId}
      />

      <main className="relative z-10 mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-3xl border border-white/15 bg-[#171821] p-6 shadow-2xl sm:p-10"
        >
          {/* Animated Success Checkmark */}
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.08 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-2 ring-emerald-500/35"
            >
              <CheckCircle2 className="h-10 w-10" />
              <Sparkles className="absolute -right-1 -top-1 h-5 w-5 text-violet-400" />
            </motion.div>

            <h1 className="mt-5 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Payment Successful!
            </h1>
            <p className="mt-2 max-w-md text-sm text-zinc-300 sm:text-base">
              Your booking is confirmed. Get ready for an amazing experience!
            </p>
          </div>

          {/* Event Preview Card */}
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101014] p-4 sm:flex-row sm:items-center">
            <EventImage
              src={transaction.eventImage}
              alt={transaction.eventTitle}
              category={transaction.eventCategory}
              loading="eager"
              className="h-36 w-full shrink-0 rounded-xl sm:h-24 sm:w-36"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300">
                {transaction.eventCategory}
              </span>
              <h2 className="mt-1.5 truncate font-display text-lg font-bold text-white">
                {transaction.eventTitle}
              </h2>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-violet-400" />
                  {transaction.eventDate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-pink-400" />
                  {transaction.venue}
                </span>
              </div>
            </div>
          </div>

          {/* Transaction & Booking Details Grid */}
          <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-[#101014] p-5 text-xs sm:grid-cols-2">
            <div>
              <span className="text-zinc-500">Transaction ID</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-violet-300">
                {transaction.transactionId}
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Booking Reference ID</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-white">
                {transaction.bookingReference}
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Transaction Date</span>
              <p className="mt-0.5 font-medium text-white">{transaction.transactionDate}</p>
            </div>
            <div>
              <span className="text-zinc-500">Payment Method</span>
              <p className="mt-0.5 font-medium text-white">
                {transaction.paymentDetailLabel || transaction.paymentMethod}
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Number of Tickets</span>
              <p className="mt-0.5 font-medium text-white">
                {transaction.quantity} × {transaction.tierName}
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Payment Status</span>
              <p className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {transaction.status}
              </p>
            </div>
            <div className="border-t border-white/10 pt-3 sm:col-span-2 sm:flex sm:items-center sm:justify-between">
              <span className="text-sm font-semibold text-zinc-300">
                Total Amount Paid (Demo)
              </span>
              <span className="font-display text-2xl font-extrabold text-white">
                ₹{transaction.totalAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/bookings"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
            >
              <Ticket className="h-4 w-4" />
              <span>View My Bookings</span>
            </Link>
            <Link
              to="/dashboard"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
            >
              <Compass className="h-4 w-4 text-violet-400" />
              <span>Explore More Events</span>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
