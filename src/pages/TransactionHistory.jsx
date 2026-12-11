import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Receipt,
  Eye,
  X,
  Compass,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import DashboardNavbar from '../components/DashboardNavbar';
import EventImage from '../components/EventImage';
import { isSeedDataEnabled } from '../config/env.js';
import LoadingState from '../components/LoadingState';
import ApiErrorState from '../components/ApiErrorState';

export default function TransactionHistory() {
  const { transactions, loading, error, refresh } = useEvents();
  const [activeTxn, setActiveTxn] = useState(null);

  useEffect(() => {
    if (!activeTxn) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveTxn(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTxn]);

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Billing &amp; Receipts
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Transaction History
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              View completed {isSeedDataEnabled() ? 'demo ' : ''}payments, references, and itemized receipts.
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

        {loading ? <LoadingState label="Loading transactions..." /> : error ? <ApiErrorState message={error} onRetry={refresh} /> : transactions.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#171821] px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-400">
              <Receipt className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">
              No transactions yet
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-zinc-400">
              Once you complete a demo checkout and payment, your transaction ID and itemized
              receipt will appear here.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#171821]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="border-b border-white/10 bg-[#12131b] text-[11px] uppercase tracking-wider text-zinc-400">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Transaction ID</th>
                    <th className="px-5 py-3.5 font-semibold">Event Name</th>
                    <th className="px-5 py-3.5 font-semibold">Booking Ref</th>
                    <th className="px-5 py-3.5 font-semibold">Transaction Date</th>
                    <th className="px-5 py-3.5 font-semibold">Payment Method</th>
                    <th className="px-5 py-3.5 font-semibold">Amount</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {transactions.map((txn) => (
                    <tr
                      key={txn.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-5 py-4 font-mono font-semibold text-violet-300">
                        {txn.transactionId}
                      </td>
                      <td className="px-5 py-4 font-semibold text-white">
                        {txn.eventTitle}
                      </td>
                      <td className="px-5 py-4 font-mono text-zinc-300">
                        {txn.bookingReference}
                      </td>
                      <td className="px-5 py-4 text-zinc-400">{txn.transactionDate}</td>
                      <td className="px-5 py-4 text-zinc-300">{txn.paymentMethod}</td>
                      <td className="px-5 py-4 font-display font-bold text-white">
                        ₹{txn.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {txn.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveTxn(txn)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101014] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-violet-500/40"
                        >
                          <Eye className="h-3.5 w-3.5 text-violet-400" />
                          <span>View Details</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Individual Transaction Details Modal */}
      {activeTxn && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="txn-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveTxn(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#171821] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-violet-400" />
                <h2 id="txn-detail-title" className="font-display text-base font-bold text-white">
                  {isSeedDataEnabled() ? 'Demo ' : ''}Transaction Receipt
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTxn(null)}
                aria-label="Close transaction details"
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex gap-3.5 rounded-xl border border-white/10 bg-[#101014] p-3">
                <EventImage
                  src={activeTxn.eventImage}
                  alt={activeTxn.eventTitle}
                  category={activeTxn.eventCategory}
                  className="h-20 w-24 shrink-0 rounded-lg"
                />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    {activeTxn.status}
                  </span>
                  <h3 className="mt-0.5 truncate font-display text-sm font-bold text-white">
                    {activeTxn.eventTitle}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
                    <Calendar className="h-3 w-3 shrink-0" />
                    <span>{activeTxn.eventDate}</span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-zinc-400">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{activeTxn.venue}</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#101014] p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Transaction ID</span>
                  <span className="font-mono font-semibold text-violet-300">
                    {activeTxn.transactionId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Booking Reference</span>
                  <span className="font-mono font-semibold text-white">
                    {activeTxn.bookingReference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Payment Method</span>
                  <span className="text-white">
                    {activeTxn.paymentDetailLabel || activeTxn.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Transaction Date</span>
                  <span className="text-white">{activeTxn.transactionDate}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2">
                  <span className="text-zinc-400">
                    Tickets ({activeTxn.quantity} × {activeTxn.tierName})
                  </span>
                  <span className="text-white">
                    ₹{activeTxn.ticketSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Convenience Fee</span>
                  <span className="text-white">
                    ₹{activeTxn.convenienceFee.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Taxes (GST)</span>
                  <span className="text-white">
                    ₹{activeTxn.taxes.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2.5 text-sm">
                  <span className="font-semibold text-zinc-200">Total Paid{isSeedDataEnabled() ? ' (Demo)' : ''}</span>
                  <span className="font-display text-lg font-extrabold text-white">
                    ₹{activeTxn.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTxn(null)}
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 py-3 text-xs font-semibold text-white"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
