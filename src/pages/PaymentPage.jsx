import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Smartphone,
  CreditCard,
  Landmark,
  ArrowLeft,
  Lock,
  ShieldAlert,
  Loader2,
  Ticket,
  Compass,
  AlertCircle,
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import {
  PAYMENT_METHODS,
  calculateCheckoutTotals,
  processDemoPayment,
} from '../services/demoPaymentService';
import DashboardNavbar from '../components/DashboardNavbar';
import { isSeedDataEnabled } from '../config/env.js';

const METHOD_ICONS = {
  upi: Smartphone,
  'credit-card': CreditCard,
  'debit-card': CreditCard,
  'net-banking': Landmark,
};

const DEMO_BANKS = [
  'HDFC Demo Bank',
  'ICICI Demo Bank',
  'SBI Demo Bank',
  'Axis Demo Bank',
];

export default function PaymentPage() {
  const { events, checkoutDraft, recordConfirmedTransaction } = useEvents();
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [upiHandle, setUpiHandle] = useState('explorer@okdemo');
  const [cardHolderName, setCardHolderName] = useState(checkoutDraft?.attendeeName || 'Aarav Mehta');
  const [testCardPreset, setTestCardPreset] = useState('Visa Test Card (•••• 4242)');
  const [selectedBank, setSelectedBank] = useState(DEMO_BANKS[0]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const submitGuardRef = useRef(false);

  const event = checkoutDraft
    ? events.find((e) => e.id === checkoutDraft.eventId)
    : null;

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
              No active checkout session
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Choose an event from the dashboard to start checkout before completing payment.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white"
            >
              <Compass className="h-4 w-4" />
              <span>Return to Dashboard</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const totals = calculateCheckoutTotals(checkoutDraft.unitPrice, checkoutDraft.quantity);
  const activeMethodObj =
    PAYMENT_METHODS.find((m) => m.id === selectedMethod) || PAYMENT_METHODS[0];

  const buildPaymentDetailLabel = () => {
    if (selectedMethod === 'upi') return `UPI (${upiHandle.trim() || 'demo@okdemo'})`;
    if (selectedMethod === 'credit-card') return `Credit Card · ${testCardPreset}`;
    if (selectedMethod === 'debit-card') return `Debit Card · ${testCardPreset}`;
    return `Net Banking · ${selectedBank}`;
  };

  const handlePayNow = async (simulateOutcome = 'success') => {
    if (submitGuardRef.current || isProcessing) return;

    if (selectedMethod === 'upi' && !upiHandle.trim().includes('@')) {
      setPaymentError('Please enter a sample UPI ID (e.g. demo@okdemo).');
      return;
    }

    if (
      (selectedMethod === 'credit-card' || selectedMethod === 'debit-card') &&
      !cardHolderName.trim()
    ) {
      setPaymentError('Please enter a cardholder name for this demo card.');
      return;
    }

    setPaymentError('');
    submitGuardRef.current = true;
    setIsProcessing(true);

    try {
      let transactionId = null;
      let processedAt = new Date().toLocaleString('en-IN');

      if (isSeedDataEnabled()) {
        const result = await processDemoPayment({
          method: activeMethodObj.label,
          simulateOutcome,
        });

        if (!result.ok) {
          setPaymentError(result.error);
          setIsProcessing(false);
          submitGuardRef.current = false;
          return;
        }

        transactionId = result.transactionId;
        processedAt = result.processedAt;
      }

      const order = await recordConfirmedTransaction({
        checkoutData: checkoutDraft,
        event,
        paymentMethod: activeMethodObj.label,
        paymentDetailLabel: buildPaymentDetailLabel(),
        transactionId,
        processedAt,
      });

      if (!order?.ok) {
        setPaymentError(order?.error || 'Your booking could not be confirmed. Please try again.');
        setIsProcessing(false);
        submitGuardRef.current = false;
        return;
      }
      const transaction = order.data?.transaction;

      navigate('/payment-success', {
        replace: true,
        state: { transaction },
      });
    } catch {
      setPaymentError('Unable to complete demo payment. Please try again.');
      setIsProcessing(false);
      submitGuardRef.current = false;
    }
  };

  return (
    <div className="min-h-screen bg-[#101014] text-white">
      <DashboardNavbar />

      {/* Payment Processing Screen Overlay */}
      {isProcessing && (
        <div
          role="status"
          aria-live="assertive"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101014]/90 p-4 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-2xl border border-violet-500/30 bg-[#171821] p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/30">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-white">
              Processing Your Payment...
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Please wait while we confirm your {activeMethodObj.label} demo payment for{' '}
              <span className="font-semibold text-white">{event.title}</span>.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Do not refresh or close this window.
            </p>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading & Stepper */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Step 2 of 3 · Demo Payment
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {checkoutDraft?.upgradeBookingId ? 'Complete Your Upgrade' : 'Complete Your Booking'}
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              You&apos;re just one step away from your next experience.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              1. Checkout ✓
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded-full bg-violet-600 px-3 py-1 text-white">
              2. Payment
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded-full border border-white/10 bg-[#171821] px-3 py-1 text-zinc-400">
              3. Confirmed
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Side: Payment Method Selection & Test Forms */}
          <div className="space-y-6 lg:col-span-7">
            {/* Total Payable Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-[#171821] via-[#1b182c] to-[#171821] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                  Total Payable Amount (Demo)
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {totals.quantity} × {checkoutDraft.tierName} · Incl. fees &amp; taxes
                </p>
              </div>
              <p className="font-display text-3xl font-extrabold text-white">
                ₹{totals.finalAmount.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Payment Methods */}
            <section className="rounded-2xl border border-white/10 bg-[#171821] p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-white">
                Choose a Demo Payment Method
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = METHOD_ICONS[method.id] || CreditCard;
                  const active = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => {
                        setSelectedMethod(method.id);
                        setPaymentError('');
                      }}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-violet-500 bg-violet-500/15 text-white shadow-md shadow-violet-600/10'
                          : 'border-white/10 bg-[#101014] text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          active ? 'text-violet-400' : 'text-zinc-400'
                        }`}
                      />
                      <span className="mt-2.5 text-xs font-bold">{method.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Sample Form Per Selected Method */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#101014] p-5">
                {selectedMethod === 'upi' && (
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="demo-upi-id"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Sample UPI ID (Test Mode)
                      </label>
                      <input
                        id="demo-upi-id"
                        type="text"
                        value={upiHandle}
                        onChange={(e) => setUpiHandle(e.target.value)}
                        placeholder="explorer@okdemo"
                        className="w-full rounded-xl border border-white/10 bg-[#171821] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['explorer@okdemo', 'demo.user@ybl', 'test@icicidemo'].map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => setUpiHandle(sample)}
                          className="rounded-full border border-white/10 bg-[#171821] px-3 py-1 text-[11px] text-zinc-300 hover:border-violet-500/40 hover:text-white"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      No UPI PIN or external banking app authorization is required in this demo.
                    </p>
                  </div>
                )}

                {(selectedMethod === 'credit-card' || selectedMethod === 'debit-card') && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">
                        {selectedMethod === 'credit-card'
                          ? 'Sample Test Credit Card'
                          : 'Sample Test Debit Card'}
                      </span>
                      <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300">
                        Test Card Preset
                      </span>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Select Sample Test Card
                      </label>
                      <select
                        value={testCardPreset}
                        onChange={(e) => setTestCardPreset(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#171821] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                      >
                        <option value="Visa Test Card (•••• 4242)">
                          Visa Test Card (•••• 4242)
                        </option>
                        <option value="Mastercard Test (•••• 5555)">
                          Mastercard Test (•••• 5555)
                        </option>
                        <option value="RuPay Demo (•••• 8810)">
                          RuPay Demo (•••• 8810)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cardholder-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Cardholder Display Name (Demo)
                      </label>
                      <input
                        id="cardholder-name"
                        type="text"
                        value={cardHolderName}
                        onChange={(e) => setCardHolderName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#171821] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                      />
                    </div>

                    <p className="text-[11px] text-zinc-400">
                      For your security, real card numbers, expiry dates, and CVVs are never
                      requested or stored in this prototype.
                    </p>
                  </div>
                )}

                {selectedMethod === 'net-banking' && (
                  <div className="space-y-4">
                    <label className="block text-xs font-medium text-zinc-300">
                      Choose Demo Bank
                    </label>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {DEMO_BANKS.map((bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                            selectedBank === bank
                              ? 'border-violet-500 bg-violet-500/15 text-white'
                              : 'border-white/10 bg-[#171821] text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      Simulated net banking confirmation only—no banking passwords are collected.
                    </p>
                  </div>
                )}
              </div>

              {paymentError && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{paymentError}</span>
                </div>
              )}

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  Demo Payment Notice: Do not enter real payment credentials. This prototype
                  simulates a checkout flow without charging any account.
                </span>
              </div>
            </section>
          </div>

          {/* Right Side: Order Summary & Actions */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#171821] p-6 shadow-2xl">
              <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>
              <p className="mt-1 text-xs text-zinc-400">{event.title}</p>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Selected Method</span>
                  <span className="font-semibold text-violet-300">{activeMethodObj.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">
                    Tickets ({totals.quantity} × {checkoutDraft.tierName})
                  </span>
                  <span className="text-white">
                    ₹{totals.ticketSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Convenience Fee &amp; Taxes</span>
                  <span className="text-white">
                    ₹{(totals.convenienceFee + totals.taxes).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-sm">
                  <span className="font-semibold text-zinc-200">Total Payable</span>
                  <span className="font-display text-xl font-extrabold text-white">
                    ₹{totals.finalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handlePayNow('success')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Lock className="h-4 w-4" />
                  <span>Pay Now (₹{totals.finalAmount.toLocaleString('en-IN')})</span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => navigate('/checkout')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white disabled:opacity-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Checkout</span>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handlePayNow('cancelled')}
                  className="w-full py-1.5 text-center text-[11px] font-medium text-zinc-500 transition-colors hover:text-rose-300 disabled:opacity-50"
                >
                  Simulate Cancelled Payment (No Booking Created)
                </button>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-zinc-400">
                <p className="font-semibold text-zinc-300">Cancellation &amp; Demo Policy</p>
                <p className="mt-1">
                  Cancelled or failed demo transactions do not generate confirmed bookings or
                  entries in Transaction History. Confirmed demo passes can be removed anytime
                  from My Bookings.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
