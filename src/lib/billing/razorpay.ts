import { Platform } from 'react-native';
import { ROUTES } from '@slate/shared/api/routes';
import type {
  RazorpayCreateOrderRequest,
  RazorpayCreateOrderResponse,
  RazorpayVerifyResponse,
} from '@slate/shared/api/contracts';
import { apiFetch } from '@/lib/api/client';

/**
 * Razorpay checkout. Native uses `react-native-razorpay`; web redirects to
 * the Razorpay-hosted checkout. The native module is loaded dynamically so
 * the web bundle never imports it (avoids "Cannot resolve" at build time).
 */
export async function startRazorpayCheckout(
  req: RazorpayCreateOrderRequest,
  user: { name?: string; email: string; contact?: string },
): Promise<RazorpayVerifyResponse> {
  const order = await apiFetch<RazorpayCreateOrderResponse>(ROUTES.razorpayCreateOrder, {
    method: 'POST',
    json: req,
  });

  if (Platform.OS === 'web') {
    // Web SDK is loaded via a script tag elsewhere; fall back to redirect URL
    // exposed by the backend if not available.
    throw new Error('Web Razorpay checkout: integrate via web SDK on the relevant page.');
  }

  // react-native-razorpay is intentionally NOT a static dep — it would fail to
  // resolve in the web bundle. Add it via `pnpm add react-native-razorpay` in
  // an EAS build profile when iOS/Android billing is enabled.
  const mod = (await import(
    /* @vite-ignore */ 'react-native-razorpay' as string
  )) as {
    default: {
      open: (opts: object) => Promise<{
        razorpay_payment_id: string;
        razorpay_signature: string;
      }>;
    };
  };
  const RazorpayCheckout = mod.default;

  const result = await RazorpayCheckout.open({
    key: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    order_id: order.orderId,
    name: 'OpenMAIC',
    prefill: { name: user.name, email: user.email, contact: user.contact },
    theme: { color: '#ef476f' },
  });

  return apiFetch<RazorpayVerifyResponse>(ROUTES.razorpayVerifyPayment, {
    method: 'POST',
    json: {
      orderId: order.orderId,
      paymentId: result.razorpay_payment_id,
      signature: result.razorpay_signature,
    },
  });
}
