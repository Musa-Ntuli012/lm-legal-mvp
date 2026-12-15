export type DeliveryFailure = {
  status: 'PENDING' | 'FAILED';
  attempts: number;
  retryDelayMinutes: number;
  errorCode: string;
};

/** Compute the persisted retry state without storing provider messages or secrets. */
export function deliveryFailure(previousAttempts: number, error: unknown, maxAttempts = 5): DeliveryFailure {
  const attempts = Math.max(0, Math.floor(previousAttempts)) + 1;
  const errorCode = error instanceof Error ? error.name : 'delivery_error';
  return {
    status: attempts >= Math.max(1,Math.floor(maxAttempts)) ? 'FAILED' : 'PENDING',
    attempts,
    retryDelayMinutes: Math.min(60, 2 ** attempts),
    errorCode: /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(errorCode) ? errorCode : 'delivery_error',
  };
}
