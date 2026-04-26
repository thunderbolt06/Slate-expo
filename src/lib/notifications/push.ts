import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { apiFetch } from '@/lib/api/client';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function registerPushToken(): Promise<string | null> {
  if (Platform.OS === 'web') return null;
  const settings = await Notifications.getPermissionsAsync();
  let granted = settings.granted;
  if (!granted) {
    const ask = await Notifications.requestPermissionsAsync();
    granted = ask.granted;
  }
  if (!granted) return null;
  const token = await Notifications.getExpoPushTokenAsync();
  // Best-effort backend registration; backend route is added in Phase 10.
  void apiFetch('/api/user/push-token', {
    method: 'POST',
    json: { token: token.data, platform: Platform.OS },
  }).catch(() => undefined);
  return token.data;
}
