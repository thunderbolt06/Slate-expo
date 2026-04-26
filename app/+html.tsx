// Web-only HTML shell for Expo Router static export. Injects brand CSS vars
// before React mounts so paint colors match without flash. Native ignores this.
import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <meta name="theme-color" content="#fdfdfd" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: backgroundShim }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const backgroundShim = `
  body { background-color: #fdfdfd; }
  @media (prefers-color-scheme: dark) {
    body { background-color: #111111; }
  }
  .dark body { background-color: #111111; }
`;
