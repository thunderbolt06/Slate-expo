import { useState, type ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useBreakpoint } from '@/lib/responsive/breakpoints';
import { Sidebar } from './sidebar';
import { Header } from './header';

export function Shell({ children }: { children: ReactNode }) {
  const { isDesktop } = useBreakpoint();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <View className="flex-1 flex-row bg-background">
      {isDesktop ? (
        <View className="w-64 border-r-3 border-foreground bg-card">
          <Sidebar onNavigate={() => {}} />
        </View>
      ) : null}

      <View className="flex-1">
        <Header onMenuPress={isDesktop ? undefined : () => setDrawerOpen(true)} />
        <View className="flex-1">{children}</View>
      </View>

      {!isDesktop ? (
        <Modal
          visible={drawerOpen}
          animationType="fade"
          transparent
          onRequestClose={() => setDrawerOpen(false)}
        >
          <Pressable
            onPress={() => setDrawerOpen(false)}
            className="flex-1 flex-row bg-foreground/40"
          >
            <Pressable
              onPress={(e) => e.stopPropagation()}
              className="w-72 border-r-3 border-foreground bg-card"
            >
              <Sidebar onNavigate={() => setDrawerOpen(false)} />
            </Pressable>
          </Pressable>
        </Modal>
      ) : null}
    </View>
  );
}
