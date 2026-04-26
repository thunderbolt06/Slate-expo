import { WebView } from 'react-native-webview';
import { useMemo } from 'react';

const BASE_HTML = (body: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<style>
  html,body { margin:0; padding:0; background:#fdfdfd; color:#073b4c; font-family: 'Nunito', sans-serif; }
  body { padding: 24px; }
  h1,h2,h3 { font-family: 'Fredoka', sans-serif; font-weight: 700; }
  img { max-width: 100%; height: auto; }
  @media (prefers-color-scheme: dark) { html,body { background:#111; color:#f0f0f0; } }
</style>
</head>
<body>${body}</body>
</html>`;

export function SlideWebViewRenderer({
  html,
  // courseId/sceneId are accepted to align with the bridge contract used by
  // future TTS-sync messaging.
}: {
  html: string;
  courseId: string;
  sceneId: string;
}) {
  const source = useMemo(() => ({ html: BASE_HTML(html) }), [html]);
  return (
    <WebView
      source={source}
      style={{ flex: 1, backgroundColor: 'transparent' }}
      originWhitelist={['*']}
      javaScriptEnabled
      domStorageEnabled
      setSupportMultipleWindows={false}
    />
  );
}
