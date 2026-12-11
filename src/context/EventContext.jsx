import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SAMPLE_EVENTS } from '../data/events.js';
import { isSeedDataEnabled } from '../config/env.js';
import {
  fetchEventsData,
  fetchSavedIdsData,
  fetchBookingsData,
  fetchTransactionsData,
  toggleSavedEventRequest,
  cancelBookingRequest,
  createConfirmedOrderRequest,
} from '../services/eventService.js';
import { calculateCheckoutTotals } from '../services/demoPaymentService.js';

const EventContext = createContext(null);
const SAVED_KEY = 'eventra_demo_saved_v1';
const BOOKINGS_KEY = 'eventra_demo_bookings_v1';
const CHECKOUT_KEY = 'eventra_demo_checkout_v1';
const TRANSACTIONS_KEY = 'eventra_demo_transactions_v1';
const LAST_TXN_KEY = 'eventra_demo_last_txn_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function persist(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing or restricted environments.
  }
}

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => isSeedDataEnabled() ? SAMPLE_EVENTS : []);
  const [savedIds, setSavedIds] = useState(() => isSeedDataEnabled() ? readJson(SAVED_KEY, []) : []);
  const [bookings, setBookings] = useState(() => isSeedDataEnabled() ? readJson(BOOKINGS_KEY, []) : []);
  const [checkoutDraft, setCheckoutDraft] = useState(() => isSeedDataEnabled() ? readJson(CHECKOUT_KEY, null) : null);
  const [transactions, setTransactions] = useState(() => isSeedDataEnabled() ? readJson(TRANSACTIONS_KEY, []) : []);
  const [lastTransaction, setLastTransaction] = useState(() => isSeedDataEnabled() ? readJson(LAST_TXN_KEY, null) : null);
  const [loading, setLoading] = useState(!isSeedDataEnabled());
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isSeedDataEnabled()) {
      setSavedIds([]); setBookings([]); setTransactions([]); setCheckoutDraft(null); setLastTransaction(null);
    }
  }, []);

  const loadData = useCallback(async () => {
    if (isSeedDataEnabled()) {
      setEvents(SAMPLE_EVENTS);
      setSavedIds(readJson(SAVED_KEY, []));
      setBookings(readJson(BOOKINGS_KEY, []));
      setTransactions(readJson(TRANSACTIONS_KEY, []));
      setLoading(false);
      setError('');
      return;
    }
    setLoading(true);
    const [eventResult, savedResult, bookingResult, transactionResult] = await Promise.all([
      fetchEventsData(), fetchSavedIdsData(), fetchBookingsData(), fetchTransactionsData(),
    ]);
    setEvents(eventResult.data || []);
    setSavedIds(savedResult.data || []);
    setBookings(bookingResult.data || []);
    setTransactions(transactionResult.data || []);
    const eventFailure = !eventResult.ok;
    setError(eventFailure ? eventResult.error : '');
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);
  useEffect(() => { if (isSeedDataEnabled()) persist(SAVED_KEY, savedIds); }, [savedIds]);
  useEffect(() => { if (isSeedDataEnabled()) persist(BOOKINGS_KEY, bookings); }, [bookings]);
  useEffect(() => { if (isSeedDataEnabled()) persist(CHECKOUT_KEY, checkoutDraft); }, [checkoutDraft]);
  useEffect(() => { if (isSeedDataEnabled()) persist(TRANSACTIONS_KEY, transactions); }, [transactions]);
  useEffect(() => { if (isSeedDataEnabled()) persist(LAST_TXN_KEY, lastTransaction); }, [lastTransaction]);

  const toggleSave = useCallback(async (eventId) => {
    if (isSeedDataEnabled()) {
      setSavedIds((prev) => prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]);
      return { ok: true };
    }
    const result = await toggleSavedEventRequest(eventId, savedIds);
    if (result.ok) setSavedIds(result.data);
    else setError(result.error || 'Unable to update saved events.');
    return result;
  }, [savedIds]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleUnauthorized = () => { setError('Your session expired. Please sign in again.'); };
    window.addEventListener('eventra:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('eventra:unauthorized', handleUnauthorized);
  }, []);

  const isSaved = useCallback((eventId) => savedIds.includes(eventId), [savedIds]);
  const startCheckout = useCallback(({ event, tier, quantity = 1, attendeeName = '', attendeeEmail = '', upgradeBookingId = null }) => {
    const selectedTier = tier ?? event.ticketTiers?.[0] ?? { id: 'standard', name: 'Standard Pass', price: event.price };
    const draft = { eventId: event.id, tierId: selectedTier.id, tierName: selectedTier.name, tierPerk: selectedTier.perk || '', unitPrice: selectedTier.price ?? event.price, quantity: Math.max(1, quantity), attendeeName, attendeeEmail, upgradeBookingId, updatedAt: Date.now() };
    setCheckoutDraft(draft);
    return draft;
  }, []);
  const updateCheckoutDraft = useCallback((patch) => setCheckoutDraft((prev) => prev ? { ...prev, ...patch, updatedAt: Date.now() } : prev), []);
  const clearCheckoutDraft = useCallback(() => setCheckoutDraft(null), []);

  const createBooking = useCallback(({ event, tier, quantity, attendeeName, attendeeEmail }) => {
    if (!isSeedDataEnabled()) return null;
    const unitPrice = tier?.price ?? event.price;
    const booking = {
      id: `bk-${Date.now()}`, reference: `EVT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      eventId: event.id, eventTitle: event.title, eventImage: event.image, eventCategory: event.category,
      eventDate: event.dateLabel, eventTime: event.timeLabel, venue: `${event.venue}, ${event.city}`,
      tierName: tier?.name ?? 'Standard Pass', unitPrice, quantity, totalAmount: unitPrice * quantity,
      attendeeName, attendeeEmail, status: 'Confirmed (Demo)', bookedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  }, []);

  const recordConfirmedTransaction = useCallback(async ({ checkoutData, event, paymentMethod, paymentDetailLabel, transactionId, processedAt }) => {
    if (!isSeedDataEnabled()) {
      const result = await createConfirmedOrderRequest({ checkoutData, event, paymentMethod, paymentDetailLabel, transactionId, processedAt });
      if (!result.ok) { setError(result.error || 'Unable to complete booking with the backend.'); return result; }
      if (result.data.booking) {
        setBookings((prev) => checkoutData.upgradeBookingId
          ? prev.map((booking) => booking.id === checkoutData.upgradeBookingId ? { ...booking, ...result.data.booking, id: booking.id, reference: booking.reference } : booking)
          : [result.data.booking, ...prev]);
      }
      if (result.data.transaction) {
        setTransactions((prev) => [result.data.transaction, ...prev]);
        setLastTransaction(result.data.transaction);
      }
      setCheckoutDraft(null);
      return result;
    }
    const totals = calculateCheckoutTotals(checkoutData.unitPrice, checkoutData.quantity);
    const previousBooking = checkoutData.upgradeBookingId
      ? bookings.find((booking) => booking.id === checkoutData.upgradeBookingId)
      : null;
    const bookingReference = previousBooking?.reference || `EVT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const booking = {
      id: previousBooking?.id || `bk-${Date.now()}`, reference: bookingReference, transactionId, eventId: event.id,
      eventTitle: event.title, eventImage: event.image, eventCategory: event.category,
      eventDate: event.dateLabel, eventTime: event.timeLabel, venue: `${event.venue}, ${event.city}`,
      tierName: checkoutData.tierName, unitPrice: totals.unitPrice, quantity: totals.quantity,
      totalAmount: totals.finalAmount, attendeeName: checkoutData.attendeeName, attendeeEmail: checkoutData.attendeeEmail,
      status: 'Confirmed (Demo)', bookedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    const transaction = {
      id: `txn-rec-${Date.now()}`, transactionId, bookingReference, eventId: event.id,
      eventTitle: event.title, eventImage: event.image, eventCategory: event.category,
      eventDate: event.dateLabel, eventTime: event.timeLabel, venue: `${event.venue}, ${event.city}`,
      tierName: checkoutData.tierName, quantity: totals.quantity, unitPrice: totals.unitPrice,
      ticketSubtotal: totals.ticketSubtotal, convenienceFee: totals.convenienceFee, taxes: totals.taxes,
      totalAmount: totals.finalAmount, paymentMethod, paymentDetailLabel, transactionDate: processedAt,
      attendeeName: checkoutData.attendeeName, attendeeEmail: checkoutData.attendeeEmail, status: 'Successful',
    };
    setBookings((prev) => previousBooking
      ? prev.map((item) => item.id === previousBooking.id ? booking : item)
      : [booking, ...prev]);
    setTransactions((prev) => [transaction, ...prev]);
    setLastTransaction(transaction);
    setCheckoutDraft(null);
    return { ok: true, data: { booking, transaction } };
  }, [bookings]);

  const cancelBooking = useCallback(async (bookingId) => {
    if (isSeedDataEnabled()) { setBookings((prev) => prev.filter((booking) => booking.id !== bookingId)); return { ok: true }; }
    const result = await cancelBookingRequest(bookingId);
    if (result.ok) setBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
    else setError(result.error || 'Unable to remove booking.');
    return result;
  }, []);

  const savedEvents = events.filter((event) => savedIds.includes(event.id));
  return <EventContext.Provider value={{ events, savedIds, savedEvents, bookings, checkoutDraft, transactions, lastTransaction, loading, error, refresh: loadData, toggleSave, isSaved, startCheckout, updateCheckoutDraft, clearCheckoutDraft, createBooking, recordConfirmedTransaction, cancelBooking }}>{children}</EventContext.Provider>;
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) throw new Error('useEvents must be used inside an EventProvider');
  return context;
}
