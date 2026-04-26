import { Platform, View } from 'react-native';
import { WebView } from 'react-native-webview';

type InteractivePayload = { html: string; height?: number };

export function InteractiveRenderer({ payload }: { payload: unknown; courseId: string; sceneId: string }) {
  const ip = (payload ?? { html: '' }) as InteractivePayload;
  if (Platform.OS === 'web') {
    return (
      <iframe
        title="interactive"
        srcDoc={ip.html}
        sandbox="allow-scripts allow-same-origin"
        style={{ border: 0, flex: 1, width: '100%', height: ip.height ?? '100%' } as object}
      />
    );
  }
  return (
    <View className="flex-1">
      <WebView
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        source={{ html: ip.html }}
        style={{ flex: 1, backgroundColor: 'transparent' }}
      />
    </View>
  );
}
