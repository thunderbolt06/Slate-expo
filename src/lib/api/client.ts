import { env } from '@/lib/env';
import { getAccessToken } from '@/lib/supabase/client';

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

type FetchOptions = RequestInit & {
  /** Skip auth header (for /api/health, /api/status). */
  anonymous?: boolean;
  /** Plain object — JSON-stringified and Content-Type set automatically. */
  json?: unknown;
};

/** Authenticated fetch against the Slate webapp backend. */
export async function apiFetch<T>(path: string, opts: FetchOptions = {}): Promise<T> {
  const url = path.startsWith('http') ? path : `${env.apiBaseUrl}${path}`;
  const headers = new Headers(opts.headers);

  if (!opts.anonymous) {
    const token = await getAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  let body = opts.body;
  if (opts.json !== undefined) {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(opts.json);
  }

  const res = await fetch(url, { ...opts, headers, body });
  if (!res.ok) {
    let detail = '';
    let code = `HTTP_${res.status}`;
    try {
      const json = await res.json();
      detail = json?.error ?? json?.message ?? '';
      if (json?.code) code = json.code;
    } catch {
      detail = await res.text().catch(() => '');
    }
    throw new ApiError(res.status, code, detail || `Request failed (${res.status})`);
  }

  const contentType = res.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) return (await res.json()) as T;
  return (await res.text()) as T;
}
