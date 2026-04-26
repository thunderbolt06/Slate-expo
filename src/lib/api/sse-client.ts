import { Platform } from 'react-native';
import { env } from '@/lib/env';
import { getAccessToken } from '@/lib/supabase/client';

export type SseHandlers<T = unknown> = {
  onEvent: (event: T) => void;
  onError?: (err: Error) => void;
  onOpen?: () => void;
  onClose?: () => void;
};

export type SseHandle = { close: () => void };

/**
 * Streams Server-Sent Events from a webapp /api/* route. Wraps two transports:
 * - Native (iOS/Android): `react-native-sse` (lazy-loaded so web bundle stays
 *   slim). Supports custom Authorization headers.
 * - Web: `fetch` + `ReadableStream` reader (built-in `EventSource` does NOT
 *   support headers, so we cannot use it for authed Supabase routes).
 */
export async function streamSSE<T = unknown>(
  path: string,
  body: unknown,
  handlers: SseHandlers<T>,
): Promise<SseHandle> {
  const url = path.startsWith('http') ? path : `${env.apiBaseUrl}${path}`;
  const token = await getAccessToken();

  if (Platform.OS !== 'web') {
    const { default: EventSource } = (await import('react-native-sse')) as typeof import('react-native-sse');
    const es = new EventSource(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
      pollingInterval: 0,
    });
    es.addEventListener('open', () => handlers.onOpen?.());
    es.addEventListener('message', (event) => {
      if (!event.data) return;
      try {
        handlers.onEvent(JSON.parse(event.data) as T);
      } catch {
        handlers.onEvent(event.data as unknown as T);
      }
    });
    es.addEventListener('error', (e) =>
      handlers.onError?.(new Error('message' in e && e.message ? String(e.message) : 'SSE error')),
    );
    es.addEventListener('close' as 'open', () => handlers.onClose?.());
    return { close: () => es.close() };
  }

  // Web: fetch-stream parser (handles `data:` framing + heartbeats).
  const ctrl = new AbortController();
  fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      Accept: 'text/event-stream',
    },
    body: JSON.stringify(body),
    signal: ctrl.signal,
  })
    .then(async (res) => {
      if (!res.ok || !res.body) throw new Error(`SSE failed: ${res.status}`);
      handlers.onOpen?.();
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split('\n\n');
        buffer = parts.pop() ?? '';
        for (const part of parts) {
          for (const line of part.split('\n')) {
            const m = line.match(/^data:\s?(.*)$/);
            if (!m || !m[1]) continue;
            try {
              handlers.onEvent(JSON.parse(m[1]) as T);
            } catch {
              handlers.onEvent(m[1] as unknown as T);
            }
          }
        }
      }
      handlers.onClose?.();
    })
    .catch((err) => {
      if ((err as { name?: string }).name === 'AbortError') return;
      handlers.onError?.(err as Error);
    });
  return { close: () => ctrl.abort() };
}
