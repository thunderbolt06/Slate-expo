import { Platform, ScrollView, Text, View } from 'react-native';
import { SlideWebViewRenderer } from './webview-slide-renderer';

type SlidePayload = {
  /** Optional flag set by generation pipeline. */
  format?: 'v1' | 'v2';
  title?: string;
  bullets?: string[];
  /** Embedded HTML for the legacy v1 ProseMirror slides. */
  html?: string;
  /** Background image proxied through /api/proxy-media when remote. */
  backgroundUrl?: string;
};

export function SlideRenderer({
  payload,
  courseId,
  sceneId,
}: {
  payload: unknown;
  courseId: string;
  sceneId: string;
}) {
  const slide = (payload ?? {}) as SlidePayload;

  // v1 (ProseMirror HTML) → WebView fallback. WebView is replaced with an iframe
  // on web via the .web.tsx split.
  if (slide.format !== 'v2' && slide.html) {
    return <SlideWebViewRenderer html={slide.html} courseId={courseId} sceneId={sceneId} />;
  }

  // v2 → simple native render. The Skia high-fidelity path lives behind a
  // future flag; this version ships parity content (title + bullets).
  return (
    <ScrollView contentContainerStyle={{ padding: 32 }} className="flex-1">
      <View
        className="rounded-3xl border-3 border-foreground bg-card p-8"
        style={Platform.OS === 'web' ? ({ boxShadow: '8px 8px 0 #073b4c' } as object) : undefined}
      >
        {slide.title ? (
          <Text className="font-display-bold text-3xl text-foreground">{slide.title}</Text>
        ) : null}
        {slide.bullets?.map((b, i) => (
          <View key={i} className="mt-3 flex-row gap-2">
            <Text className="font-display-bold text-primary">•</Text>
            <Text className="flex-1 text-foreground">{b}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
