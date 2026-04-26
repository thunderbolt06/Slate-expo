import * as Linking from 'expo-linking';
import { router } from 'expo-router';

/**
 * Listens for deep links into the app and routes them. Wire up in the root
 * layout once the auth bootstraps. Custom scheme: `openmaic://`.
 */
export function attachDeepLinkRouter() {
  const handle = (url: string) => {
    const { hostname, path, queryParams } = Linking.parse(url);
    // openmaic://auth/callback?code=…
    if (hostname === 'auth' || path?.startsWith('auth')) {
      const code = (queryParams?.code as string | undefined) ?? undefined;
      router.replace(`/auth/callback${code ? `?code=${encodeURIComponent(code)}` : ''}` as `/${string}`);
      return;
    }
    // openmaic://billing/success — refresh plan and bounce home
    if (hostname === 'billing' || path?.startsWith('billing')) {
      router.replace('/');
      return;
    }
    // openmaic://classroom/<id>
    if (hostname === 'classroom' && path) {
      router.push(`/classroom/${path}` as `/${string}`);
    }
  };

  void Linking.getInitialURL().then((url) => url && handle(url));
  const sub = Linking.addEventListener('url', ({ url }) => handle(url));
  return () => sub.remove();
}
