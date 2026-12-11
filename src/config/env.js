export function parseBooleanFlag(rawValue, fallback = true) {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return fallback;
  }
  const normalized = String(rawValue).trim().toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') return true;
  if (normalized === 'false' || normalized === '0' || normalized === 'no') return false;
  return fallback;
}

export function parsePositiveInt(rawValue, fallback = 10000) {
  const num = Number(rawValue);
  return Number.isFinite(num) && num > 0 ? Math.round(num) : fallback;
}

const metaEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const ENV_CONFIG = {
  apiBaseUrl: (metaEnv.VITE_API_BASE_URL || '').replace(/\/+$/, ''),
  apiTimeoutMs: parsePositiveInt(metaEnv.VITE_API_TIMEOUT_MS, 10000),
  enableSeedData: parseBooleanFlag(metaEnv.VITE_ENABLE_SEED_DATA, true),
};

export function isSeedDataEnabled() {
  return ENV_CONFIG.enableSeedData;
}

export function getApiBaseUrl() {
  return ENV_CONFIG.apiBaseUrl;
}
