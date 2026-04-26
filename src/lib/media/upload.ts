import { Platform } from 'react-native';
import { env } from '@/lib/env';
import { getAccessToken } from '@/lib/supabase/client';
import type { PickedDoc } from '@/components/media/document-picker';

/**
 * Cross-platform multipart upload. Native attaches a `{uri,name,type}` part
 * (RN's FormData does the streaming); web prefers a real `File` so the
 * browser handles the multipart body natively.
 */
export async function uploadDoc<T>(
  path: string,
  doc: PickedDoc,
  fields: Record<string, string> = {},
  fieldName = 'pdf',
): Promise<T> {
  const token = await getAccessToken();
  const url = `${env.apiBaseUrl}${path}`;
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  if (Platform.OS === 'web' && doc.file) {
    fd.append(fieldName, doc.file);
  } else {
    fd.append(fieldName, {
      uri: doc.uri,
      name: doc.name,
      type: doc.mimeType,
    } as unknown as Blob);
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: fd,
  });
  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
  return (await res.json()) as T;
}
