import { REQUEST_TIMEOUT_MS } from '../config/api.config';

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Fetch JSON with a hard timeout and a normalized error shape. Every
 * sport service funnels its requests through this so pages only ever
 * have to handle one kind of failure.
 */
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) {
      throw new ApiError(`Request failed with status ${res.status}`, res.status);
    }
    const text = await res.text();
    if (!text.trim()) {
      // Some TheSportsDB endpoints (e.g. lookuptable.php for non-featured
      // leagues) return an empty body instead of `{"table": null}` on the
      // free tier. Treat that the same as "no data" rather than letting
      // JSON.parse blow up with an opaque parsing error.
      throw new ApiError('This data isn\u2019t available from the free tier of the API right now.');
    }
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new ApiError('Received an unexpected response from the sports API.');
    }
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('The request timed out. The upstream sports API may be slow or unreachable.');
    }
    throw new ApiError(err instanceof Error ? err.message : 'Unknown network error');
  } finally {
    clearTimeout(timer);
  }
}
