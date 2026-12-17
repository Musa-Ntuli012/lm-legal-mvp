export type DeliveryFailure = {
  status: 'PENDING' | 'FAILED';
  attempts: number;
  retryDelayMinutes: number;
  errorCode: string;
};

const safeCode = (value: unknown) => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(value) ? value : '';

/** SMTP failures carry a short machine code such as EAUTH or EENVELOPE. Prefer it over the generic error name. */
export function deliveryErrorCode(error: unknown): string {
  if (error && typeof error === 'object') {
    const code = safeCode((error as {code?: unknown}).code);
    if (code) return code;
  }
  if (error instanceof Error && /^[a-z][a-z0-9_]{0,63}$/.test(error.message)) return error.message;
  const name = error instanceof Error ? error.name : '';
  return safeCode(name) || 'delivery_error';
}

/** Short console summary for a failed delivery. Contains no credentials and is never written to the database. */
export function smtpFailureSummary(error: unknown): string {
  if (!error || typeof error !== 'object') return '';
  const details = error as {code?: unknown; responseCode?: unknown; command?: unknown; response?: unknown};
  const parts: string[] = [];
  const code = safeCode(details.code);
  if (code) parts.push(code);
  if (typeof details.responseCode === 'number') parts.push(`smtp ${details.responseCode}`);
  const command = safeCode(String(details.command || ''));
  if (command) parts.push(`command ${command}`);
  if (typeof details.response === 'string') {
    const response = details.response.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
    if (response) parts.push(response);
  }
  return parts.join(', ');
}

/** Compute the persisted retry state without storing provider messages or secrets. */
export function deliveryFailure(previousAttempts: number, error: unknown, maxAttempts = 5): DeliveryFailure {
  const attempts = Math.max(0, Math.floor(previousAttempts)) + 1;
  const errorCode = deliveryErrorCode(error);
  return {
    status: attempts >= Math.max(1,Math.floor(maxAttempts)) ? 'FAILED' : 'PENDING',
    attempts,
    retryDelayMinutes: Math.min(60, 2 ** attempts),
    errorCode: /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(errorCode) ? errorCode : 'delivery_error',
  };
}

/** Poll delay for the worker loop. Keeps a healthy idle worker responsive without spinning. */
export function workerPollIntervalMs(intervalMs = 2000): number {
  const value = Math.floor(Number(intervalMs));
  return Number.isFinite(value) ? Math.min(30_000, Math.max(250, value)) : 2000;
}

/** Backoff for a failed loop iteration so a transient database or network error never stops the worker. */
export function workerBackoffMs(consecutiveFailures: number, baseMs = 2000, maxMs = 60_000): number {
  const failures = Math.max(0, Math.floor(Number(consecutiveFailures) || 0));
  const base = Math.max(250, Math.floor(baseMs));
  const ceiling = Math.max(base, Math.floor(maxMs));
  if (failures === 0) return base;
  const grown = base * 2 ** Math.min(30, failures - 1);
  return Math.min(ceiling, grown);
}
