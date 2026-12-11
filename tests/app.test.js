import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBooleanFlag, parsePositiveInt } from '../src/config/env.js';
import { API_ENDPOINTS, buildApiUrl } from '../src/config/api.js';
import { calculateCheckoutTotals } from '../src/services/demoPaymentService.js';
import { ApiError, normalizeApiError } from '../src/services/apiClient.js';

test('parseBooleanFlag handles true, false, empty, and invalid values', () => {
  assert.equal(parseBooleanFlag('true', false), true);
  assert.equal(parseBooleanFlag('1', false), true);
  assert.equal(parseBooleanFlag('false', true), false);
  assert.equal(parseBooleanFlag('0', true), false);
  assert.equal(parseBooleanFlag('', true), true);
  assert.equal(parseBooleanFlag(undefined, false), false);
  assert.equal(parseBooleanFlag('unexpected', true), true);
});

test('parsePositiveInt validates timeout milliseconds', () => {
  assert.equal(parsePositiveInt('5000', 10000), 5000);
  assert.equal(parsePositiveInt('-10', 10000), 10000);
  assert.equal(parsePositiveInt('abc', 10000), 10000);
});

test('buildApiUrl normalizes base URL slashes and paths', () => {
  assert.equal(
    buildApiUrl('/events', 'https://api.example.com/v1/'),
    'https://api.example.com/v1/events'
  );
  assert.equal(
    buildApiUrl(API_ENDPOINTS.EVENTS.DETAIL('evt-1'), 'https://api.example.com'),
    'https://api.example.com/events/evt-1'
  );
  assert.equal(
    buildApiUrl(API_ENDPOINTS.BOOKINGS.DELETE('bk 2'), 'https://api.example.com'),
    'https://api.example.com/bookings/bk%202'
  );
});

test('calculateCheckoutTotals computes subtotal, 5% fee, 18% GST on fee, and total', () => {
  const result = calculateCheckoutTotals(699, 2);
  assert.equal(result.unitPrice, 699);
  assert.equal(result.quantity, 2);
  assert.equal(result.ticketSubtotal, 1398);
  assert.equal(result.convenienceFee, 70);
  assert.equal(result.taxes, 13);
  assert.equal(result.finalAmount, 1481);

  const minimumQty = calculateCheckoutTotals(500, 0);
  assert.equal(minimumQty.quantity, 1);
  assert.equal(minimumQty.ticketSubtotal, 500);
});

test('normalizeApiError maps AbortError and TypeError cleanly', () => {
  const abortErr = new DOMException('Aborted', 'AbortError');
  const normalizedTimeout = normalizeApiError(abortErr);
  assert.equal(normalizedTimeout instanceof ApiError, true);
  assert.equal(normalizedTimeout.status, 408);
  assert.equal(normalizedTimeout.code, 'TIMEOUT');

  const networkErr = new TypeError('Failed to fetch');
  const normalizedNetwork = normalizeApiError(networkErr);
  assert.equal(normalizedNetwork.status, 0);
  assert.equal(normalizedNetwork.code, 'NETWORK_OR_CORS');
});
