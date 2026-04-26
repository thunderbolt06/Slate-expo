import { Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { ROUTES } from '@slate/shared/api/routes';
import type {
  StripeCheckoutRequest,
  StripeCheckoutResponse,
} from '@slate/shared/api/contracts';
import { apiFetch } from '@/lib/api/client';

export async function startStripeCheckout(req: StripeCheckoutRequest) {
  const { sessionUrl } = await apiFetch<StripeCheckoutResponse>(ROUTES.stripeCheckout, {
    method: 'POST',
    json: req,
  });
  if (Platform.OS === 'web') {
    window.location.href = sessionUrl;
    return;
  }
  const returnUrl = Linking.createURL('billing/success');
  await WebBrowser.openAuthSessionAsync(sessionUrl, returnUrl);
}

export async function openStripePortal() {
  const { url } = await apiFetch<{ url: string }>(ROUTES.stripePortal, { method: 'POST' });
  if (Platform.OS === 'web') {
    window.location.href = url;
  } else {
    await WebBrowser.openBrowserAsync(url);
  }
}
