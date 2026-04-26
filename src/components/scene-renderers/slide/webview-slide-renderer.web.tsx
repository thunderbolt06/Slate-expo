// Web override: react-native-webview is heavyweight and unnecessary in the
// browser — we can render the HTML directly into an iframe sandbox.
import { useMemo } from 'react';

export function SlideWebViewRenderer({
  html,
}: {
  html: string;
  courseId: string;
  sceneId: string;
}) {
  const srcDoc = useMemo(
    () => `<!doctype html><html><head><meta charset="utf-8" />
<style>
html,body { margin:0; padding:24px; background:#fdfdfd; color:#073b4c; font-family:'Nunito',sans-serif; }
h1,h2,h3 { font-family:'Fredoka',sans-serif; font-weight:700; }
img { max-width:100%; height:auto; }
@media (prefers-color-scheme: dark) { html,body { background:#111; color:#f0f0f0; } }
</style>
</head><body>${html}</body></html>`,
    [html],
  );
  return (
    <iframe
      title="slide"
      srcDoc={srcDoc}
      sandbox="allow-same-origin allow-scripts"
      style={{ border: 0, flex: 1, width: '100%', height: '100%', background: 'transparent' }}
    />
  );
}
