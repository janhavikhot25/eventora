import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { isSeedDataEnabled } from '../config/env';
import { useAuth } from './AuthContext';
import {
  fetchEventsData,
  fetchSavedIdsData,
  fetchBookingsData,
  fetchTransactionsData,
  toggleSavedEventRequest,
  cancelBookingRequest,
  createConfirmedOrderRequest,
} from '../services/eventService';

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

export function EventProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const seedEnabled = isSeedDataEnabled();

  const [events, setEvents] = useState([]);
  const [savedIds, setSavedIds] = useState(() =>
    seedEnabled ? readJson(SAVED_KEY, []) : []
  );
  const [bookings, setBookings] = useState(() =>
    seedEnabled ? readJson(BOOKINGS_KEY, []) : []
  );
  const [checkoutDraft, setCheckoutDraft] = useState(() =>
    readJson(CHECKOUT_KEY, null)
  );
  const [transactions, setTransactions] = useState(() =>
    seedEnabled ? readJson(TRANSACTIONS_KEY, []) : []
  );
  const [lastTransaction, setLastTransaction] = useState(() =>
    readJson(LAST_TXN_KEY, null)
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    const eventsRes = await fetchEventsData();
    if (!eventsRes.ok) {
      setEvents([]);
      setError(eventsRes.error || 'Failed to load events from backend.');
      setLoading(false);
      return;
    }
    setEvents(eventsRes.data);

    if (seedEnabled || isAuthenticated) {
      const [savedRes, bookingsRes, txnsRes] = await Promise.all([
        fetchSavedIdsData(),
        fetchBookingsData(),
        fetchTransactionsData(),
      ]);

      if (savedRes.ok) setSavedIds(savedRes.data);
      if (bookingsRes.ok) setBookings(bookingsRes.data);
      if (txnsRes.ok) setTransactions(txnsRes.data);

      const firstError = savedRes.error || bookingsRes.error || txnsRes.error;
      if (firstError && !seedEnabled) {
        setError(firstError);
      }
    }

    setLoading(false);
  }, [seedEnabled, isAuthenticated]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!seedEnabled) return;
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage failures
    }
  }, [savedIds, seedEnabled]);

  useEffect(() => {
    if (!seedEnabled) return;
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage failures
    }
  }, [bookings, seedEnabled]);

  useEffect(() => {
    try {
      if (checkoutDraft) {
        localStorage.setItem(CHECKOUT_KEY, JSON.stringify(checkoutDraft));
      } else {
        localStorage.removeItem(CHECKOUT_KEY);
      }
    } catch {
      // Ignore storage failures
    }
  }, [checkoutDraft]);

  useEffect(() => {
    if (!seedEnabled) return;
    try {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage failures
    }
  }, [transactions, seedEnabled]);

  useEffect(() => {
    try {
      if (lastTransaction) {
        localStorage.setItem(LAST_TXN_KEY, JSON.stringify(lastTransaction));
      } else {
        localStorage.removeItem(LAST_TXN_KEY);
      }
    } catch {
      // Ignore storage failures
    }
  }, [lastTransaction]);

  const toggleSave = useCallback(
    async (eventId) => {
      const res = await toggleSavedEventRequest(eventId, savedIds);
      if (res.ok) {
        setSavedIds(res.data);
      } else {
        setError(res.error);
      }
    },
    [savedIds]
  );

  const isSaved = useCallback(
    (eventId) => savedIds.includes(eventId),
    [savedIds]
  );

  const startCheckout = useCallback(
    ({
      event,
      tier,
      quantity = 1,
      attendeeName = '',
      attendeeEmail = '',
      upgradeBookingId = null,
    }) => {
      const selectedTier =
        tier ??
        event.ticketTiers?.[0] ?? {
          id: 'standard',
          name: 'Standard Pass',
          price: event.price,
        };
      const draft = {
        eventId: event.id,
        tierId: selectedTier.id,
        tierName: selectedTier.name,
        tierPerk: selectedTier.perk || '',
        unitPrice: selectedTier.price ?? event.price,
        quantity: Math.max(1, quantity),
        attendeeName,
        attendeeEmail,
        upgradeBookingId,
        updatedAt: Date.now(),
      };
      setCheckoutDraft(draft);
      return draft;
    },
    []
  );

  const updateCheckoutDraft = useCallback((patch) => {
    setCheckoutDraft((prev) =>
      prev ? { ...prev, ...patch, updatedAt: Date.now() } : prev
    );
  }, []);

  const clearCheckoutDraft = useCallback(() => {
    setCheckoutDraft(null);
  }, []);

  const recordConfirmedTransaction = useCallback(
    async ({
      checkoutData,
      event,
      paymentMethod,
      paymentDetailLabel,
      transactionId,
      processedAt,
    }) => {
      const res = await createConfirmedOrderRequest({
        checkoutData,
        event,
        paymentMethod,
        paymentDetailLabel,
        transactionId,
        processedAt,
      });

      if (!res.ok) {
        return { ok: false, error: res.error || 'Could not confirm booking.' };
      }

      const { booking, transaction } = res.data;
      if (booking) {
        setBookings((prev) => {
          const base = checkoutData.upgradeBookingId
            ? prev.filter((b) => b.id !== checkoutData.upgradeBookingId)
            : prev;
          return [booking, ...base];
        });
      }
      if (transaction) {
        setTransactions((prev) => [transaction, ...prev]);
        setLastTransaction(transaction);
      }
      setCheckoutDraft(null);

      return { ok: true, data: { transaction, booking } };
    },
    []
  );

  const cancelBooking = useCallback(async (bookingId) => {
    const res = await cancelBookingRequest(bookingId);
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    } else {
      setError(res.error);
    }
  }, []);

  const savedEvents = events.filter((e) => savedIds.includes(e.id));

  return (
    <EventContext.Provider
      value={{
        events,
        savedIds,
        savedEvents,
        bookings,
        checkoutDraft,
        transactions,
        lastTransaction,
        loading,
        error,
        seedEnabled,
        refresh,
        toggleSave,
        isSaved,
        startCheckout,
        updateCheckoutDraft,
        clearCheckoutDraft,
        recordConfirmedTransaction,
        cancelBooking,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const ctx = useContext(EventContext);
  if (!ctx) {
    throw new Error('useEvents must be used inside an EventProvider');
  }
  return ctx;
}
