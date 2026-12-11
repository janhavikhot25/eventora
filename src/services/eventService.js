import { isSeedDataEnabled } from '../config/env.js';
import { API_ENDPOINTS } from '../config/api.js';
import { apiClient } from './apiClient.js';
import { SAMPLE_EVENTS } from '../data/events.js';
import { calculateCheckoutTotals } from './demoPaymentService.js';

const SAVED_KEY = 'eventra_demo_saved_v1';
const BOOKINGS_KEY = 'eventra_demo_bookings_v1';
const TRANSACTIONS_KEY = 'eventra_demo_transactions_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export async function fetchEventsData() {
  if (isSeedDataEnabled()) {
    return { ok: true, data: SAMPLE_EVENTS };
  }
  try {
    const res = await apiClient.get(API_ENDPOINTS.EVENTS.LIST);
    const list = Array.isArray(res) ? res : res?.data || res?.events || [];
    return { ok: true, data: Array.isArray(list) ? list : [] };
  } catch (err) {
    return { ok: false, data: [], error: err.message };
  }
}

export async function fetchSavedIdsData() {
  if (isSeedDataEnabled()) {
    return { ok: true, data: readJson(SAVED_KEY, []) };
  }
  try {
    const res = await apiClient.get(API_ENDPOINTS.SAVED.LIST);
    const list = Array.isArray(res) ? res : res?.data || res?.savedIds || [];
    return { ok: true, data: Array.isArray(list) ? list : [] };
  } catch (err) {
    return { ok: false, data: [], error: err.message };
  }
}

export async function toggleSavedEventRequest(eventId, currentSavedIds) {
  if (isSeedDataEnabled()) {
    const next = currentSavedIds.includes(eventId)
      ? currentSavedIds.filter((id) => id !== eventId)
      : [...currentSavedIds, eventId];
    return { ok: true, data: next };
  }
  try {
    const res = await apiClient.post(API_ENDPOINTS.SAVED.TOGGLE(eventId));
    const list = Array.isArray(res?.savedIds)
      ? res.savedIds
      : currentSavedIds.includes(eventId)
      ? currentSavedIds.filter((id) => id !== eventId)
      : [...currentSavedIds, eventId];
    return { ok: true, data: Array.isArray(list) ? list : [] };
  } catch (err) {
    return { ok: false, data: currentSavedIds, error: err.message };
  }
}

export async function fetchBookingsData() {
  if (isSeedDataEnabled()) {
    return { ok: true, data: readJson(BOOKINGS_KEY, []) };
  }
  try {
    const res = await apiClient.get(API_ENDPOINTS.BOOKINGS.LIST);
    const list = Array.isArray(res) ? res : res?.data || res?.bookings || [];
    return { ok: true, data: Array.isArray(list) ? list : [] };
  } catch (err) {
    return { ok: false, data: [], error: err.message };
  }
}

export async function fetchTransactionsData() {
  if (isSeedDataEnabled()) {
    return { ok: true, data: readJson(TRANSACTIONS_KEY, []) };
  }
  try {
    const res = await apiClient.get(API_ENDPOINTS.TRANSACTIONS.LIST);
    const list = Array.isArray(res) ? res : res?.data || res?.transactions || [];
    return { ok: true, data: list };
  } catch (err) {
    return { ok: false, data: [], error: err.message };
  }
}

export async function cancelBookingRequest(bookingId) {
  if (isSeedDataEnabled()) {
    return { ok: true };
  }
  try {
    await apiClient.del(API_ENDPOINTS.BOOKINGS.DELETE(bookingId));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function createConfirmedOrderRequest({
  checkoutData,
  event,
  paymentMethod,
  paymentDetailLabel,
  transactionId,
  processedAt,
}) {
  const totals = calculateCheckoutTotals(checkoutData.unitPrice, checkoutData.quantity);

  if (isSeedDataEnabled()) {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const bookingReference = `EVT-${new Date().getFullYear()}-${randomSuffix}`;

    const booking = {
      id: `bk-${Date.now()}`,
      reference: bookingReference,
      transactionId,
      eventId: event.id,
      eventTitle: event.title,
      eventImage: event.image,
      eventCategory: event.category,
      eventDate: event.dateLabel,
      eventTime: event.timeLabel,
      venue: `${event.venue}, ${event.city}`,
      tierName: checkoutData.tierName,
      unitPrice: totals.unitPrice,
      quantity: totals.quantity,
      totalAmount: totals.finalAmount,
      attendeeName: checkoutData.attendeeName,
      attendeeEmail: checkoutData.attendeeEmail,
      status: 'Confirmed (Demo)',
      bookedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const transaction = {
      id: `txn-rec-${Date.now()}`,
      transactionId,
      bookingReference,
      eventId: event.id,
      eventTitle: event.title,
      eventImage: event.image,
      eventCategory: event.category,
      eventDate: event.dateLabel,
      eventTime: event.timeLabel,
      venue: `${event.venue}, ${event.city}`,
      tierName: checkoutData.tierName,
      quantity: totals.quantity,
      unitPrice: totals.unitPrice,
      ticketSubtotal: totals.ticketSubtotal,
      convenienceFee: totals.convenienceFee,
      taxes: totals.taxes,
      totalAmount: totals.finalAmount,
      paymentMethod,
      paymentDetailLabel,
      transactionDate: processedAt,
      attendeeName: checkoutData.attendeeName,
      attendeeEmail: checkoutData.attendeeEmail,
      status: 'Successful',
    };

    return { ok: true, data: { booking, transaction } };
  }

  // Live backend mode
  try {
    const res = await apiClient.post(API_ENDPOINTS.BOOKINGS.CREATE, {
      eventId: event.id,
      tierId: checkoutData.tierId,
      quantity: totals.quantity,
      attendeeName: checkoutData.attendeeName,
      attendeeEmail: checkoutData.attendeeEmail,
      paymentMethod,
      paymentDetailLabel,
      amount: totals.finalAmount,
      upgradeBookingId: checkoutData.upgradeBookingId || undefined,
    });
    return {
      ok: true,
      data: {
        booking: res?.booking || res?.data?.booking,
        transaction: res?.transaction || res?.data?.transaction,
      },
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}
