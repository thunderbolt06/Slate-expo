import { ROUTES } from '@slate/shared/api/routes';
import { apiFetch } from '@/lib/api/client';

/**
 * Best-effort analytics shim that mirrors the webapp's /api/analytics POST.
 * PostHog/Sentry SDKs can be wired in later — keeping this thin keeps Phase 1
 * boot fast and bundle small. Failures are swallowed.
 */
export function track(event: string, props: Record<string, unknown> = {}) {
  void apiFetch(ROUTES.analytics, {
    method: 'POST',
    json: { event, props, ts: Date.now() },
  }).catch(() => undefined);
}
