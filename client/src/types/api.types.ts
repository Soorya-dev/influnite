/**
 * Standard backend API response envelopes for Influnite.
 * Matches backend contract in server/src/utils/constants/response-messages.ts
 * and Express response handlers in controllers.
 */

/**
 * Standard backend success envelope.
 * Always has ok: true, a human-readable message, and payload data of type T.
 */
export interface ApiResponse<T> {
  ok: true;
  message: string;
  data: T;
}

/**
 * Standard backend error envelope.
 * Returned on operational or unexpected errors (HTTP 4xx/5xx).
 * Always has ok: false, an error message, and data is null.
 */
export interface ApiErrorResponse {
  ok: false;
  message: string;
  data: null;
}
