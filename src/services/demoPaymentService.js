/**
 * Separated Demo Payment Service for EVENTRA frontend prototype.
 * No real payment gateway is connected and no sensitive credentials
 * (card numbers, CVVs, UPI PINs, or banking passwords) are collected or stored.
 * Replace processDemoPayment with a real payment provider SDK/API when integrating production billing.
 */

export const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI',
    subtitle: 'Instant demo UPI verification',
  },
  {
    id: 'credit-card',
    label: 'Credit Card',
    subtitle: 'Sample test credit card flow',
  },
  {
    id: 'debit-card',
    label: 'Debit Card',
    subtitle: 'Sample test debit card flow',
  },
  {
    id: 'net-banking',
    label: 'Net Banking',
    subtitle: 'Simulated demo bank authorization',
  },
];

export function calculateCheckoutTotals(unitPrice, quantity) {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const safePrice = Math.max(0, Number(unitPrice) || 0);
  const ticketSubtotal = safePrice * safeQty;
  const convenienceFee = Math.round(ticketSubtotal * 0.05);
  const taxes = Math.round(convenienceFee * 0.18);
  const finalAmount = ticketSubtotal + convenienceFee + taxes;

  return {
    unitPrice: safePrice,
    quantity: safeQty,
    ticketSubtotal,
    convenienceFee,
    taxes,
    finalAmount,
  };
}

export async function processDemoPayment({ method, simulateOutcome = 'success' }) {
  await new Promise((resolve) => setTimeout(resolve, 1800));

  if (simulateOutcome === 'cancelled') {
    return {
      ok: false,
      status: 'Cancelled',
      error: 'Demo payment was cancelled. No booking or charge was created.',
    };
  }

  if (simulateOutcome === 'failed') {
    return {
      ok: false,
      status: 'Failed',
      error: 'Simulated payment decline. Please retry or choose another demo method.',
    };
  }

  const timeDigits = Date.now().toString().slice(-6);
  const randomDigits = Math.floor(100 + Math.random() * 900);
  const transactionId = `TXN-${new Date().getFullYear()}-${timeDigits}${randomDigits}`;

  return {
    ok: true,
    status: 'Successful (Demo)',
    transactionId,
    method,
    processedAt: new Date().toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
