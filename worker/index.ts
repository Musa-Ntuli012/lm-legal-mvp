/**
 * Cloudflare Worker front door.
 *
 * /api/* goes to the Express container, everything else is served from the
 * built React site in ./dist. Both live behind one hostname, which is what keeps
 * the session cookie and the CSRF checks same origin.
 */

import {Container, getContainer} from '@cloudflare/containers';

export interface Env {
  ASSETS: Fetcher;
  API: DurableObjectNamespace<ApiContainer>;
  SCANNER: DurableObjectNamespace<ScannerContainer>;
  CRON_SECRET: string;
  MALWARE_SCAN_TOKEN: string;
  [key: string]: unknown;
}

/**
 * Names copied from the Worker onto the container. Values come from
 * `wrangler secret put` or from `[vars]` for the harmless ones, never from git.
 */
const CONTAINER_ENV = [
  'DATABASE_URL',
  'DATABASE_SSL',
  'PG_POOL_MAX',
  'SESSION_SECRET',
  'PUBLIC_APP_URL',
  'PAYMENT_STORAGE_PROVIDER',
  'SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'PAYMENT_PROOF_BUCKET',
  'PAYMENT_PROOF_DIR',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_SECURE',
  'SMTP_USER',
  'SMTP_PASSWORD',
  'EMAIL_FROM',
  'EMAIL_TOKEN_ENCRYPTION_KEY',
  'EMAIL_WORKER_POLL_MS',
  'MFA_SECRET_ENCRYPTION_KEY',
  'CRON_SECRET',
  'MALWARE_SCAN_URL',
  'MALWARE_SCAN_TOKEN',
  'LEGAL_DOCUMENTS_APPROVED',
  'TERMS_VERSION',
  'PRIVACY_VERSION',
  'SUPPORT_EMAIL',
  'COMPANY_NAME',
  'COMPANY_ADDRESS',
  'BANK_NAME',
  'BANK_ACCOUNT_NAME',
  'BANK_ACCOUNT_NUMBER',
  'BANK_BRANCH_CODE',
  'BANK_ACCOUNT_TYPE',
  'PROOF_EMAIL_ADDRESS',
  'FEEDBACK_TARGET',
  'BREVO_INBOUND_WEBHOOK_TOKEN',
  'BREVO_EMAIL_EVENTS_TOKEN'
] as const;

function containerEnvironment(env: Env): Record<string, string> {
  const values: Record<string, string> = {NODE_ENV: 'production', API_PORT: '3001'};
  for (const key of CONTAINER_ENV) {
    const value = env[key];
    if (typeof value === 'string' && value.length > 0) values[key] = value;
  }
  return values;
}

/** Express runs with `trust proxy` 1 and `secure` cookies in production. */
function forwardHeaders(request: Request, protocol = 'https'): Headers {
  const headers = new Headers(request.headers);
  const url = new URL(request.url);
  headers.set('x-forwarded-proto', protocol);
  headers.set('x-forwarded-host', url.host);
  headers.set('x-forwarded-for', request.headers.get('cf-connecting-ip') ?? '0.0.0.0');
  return headers;
}

export class ApiContainer extends Container<Env> {
  defaultPort = 3001;
  sleepAfter = '15m';
  enableInternet = true;

  constructor(ctx: DurableObjectState<{}>, env: Env) {
    super(ctx, env);
    this.envVars = containerEnvironment(env);
  }

  async onStart(): Promise<void> {
    console.log('api_container_started');
  }
}

export class ScannerContainer extends Container<Env> {
  defaultPort = 8080;
  sleepAfter = '10m';
  enableInternet = false;

  constructor(ctx: DurableObjectState<{}>, env: Env) {
    super(ctx, env);
    this.envVars = {
      PORT: '8080',
      CLAMD_HOST: '127.0.0.1',
      CLAMD_PORT: '3310',
      SCANNER_TOKEN: String(env.MALWARE_SCAN_TOKEN ?? '')
    };
  }
}

function authorisedScannerCall(request: Request, env: Env): boolean {
  const token = env.MALWARE_SCAN_TOKEN;
  if (typeof token !== 'string' || token.length === 0) return false;
  return request.headers.get('authorization') === `Bearer ${token}`;
}

export default {
  async fetch(request: Request, env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // The API posts proofs here (MALWARE_SCAN_URL). The scanner gateway only
    // answers POST /scan, so rewrite the path on the way through.
    if (url.pathname === '/internal/scan') {
      if (request.method !== 'POST') return new Response('method_not_allowed', {status: 405});
      if (!authorisedScannerCall(request, env)) return new Response('forbidden', {status: 403});
      const forwarded = new Request('https://scanner.internal/scan', {
        method: 'POST',
        headers: forwardHeaders(request, 'http'),
        body: request.body
      });
      return getContainer(env.SCANNER, 'scanner').fetch(forwarded);
    }

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return getContainer(env.API, 'api').fetch(
        new Request(request, {headers: forwardHeaders(request)})
      );
    }

    return env.ASSETS.fetch(request);
  },

  async scheduled(controller: ScheduledController, env: Env, _ctx: ExecutionContext): Promise<void> {
    const path = controller.cron === '0 * * * *' ? '/api/cron/audit-integrity' : '/api/cron/task-reminders';
    const response = await getContainer(env.API, 'api').fetch(
      new Request(`https://api.internal${path}`, {
        method: 'GET',
        headers: {
          authorization: `Bearer ${String(env.CRON_SECRET ?? '')}`,
          'x-forwarded-proto': 'https',
          'x-forwarded-host': 'api.internal'
        }
      })
    );
    console.log('cron_finished', controller.cron, path, String(response.status));
  }
};
