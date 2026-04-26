import { Pressable, ScrollView, Text, View } from 'react-native';
import { Link, usePathname } from 'expo-router';
import {
  Award,
  Bell,
  BookOpen,
  Compass,
  Home,
  LogOut,
  Settings as SettingsIcon,
  Trophy,
} from 'lucide-react-native';
import { useTheme } from '@/theme/theme-provider';
import { useAuth } from '@/hooks/use-auth';

type NavItem = { href: '/' | '/catalog' | '/leaderboard' | '/notifications' | '/certificates' | '/pricing' | '/settings'; label: string; icon: typeof Home };

const NAV: NavItem[] = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/catalog', label: 'Catalog', icon: Compass },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/certificates', label: 'Certificates', icon: Award },
  { href: '/pricing', label: 'Pricing', icon: BookOpen },
  { href: '/settings', label: 'Settings', icon: SettingsIcon },
];

export function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const path = usePathname();
  const { tokens } = useTheme();
  const { signOut, user } = useAuth();

  return (
    <View className="flex-1 px-4 pb-6 pt-8">
      <Text className="px-2 font-display-bold text-2xl text-foreground">OpenMAIC</Text>
      <Text className="mt-1 px-2 text-xs text-foreground/60">AI classrooms</Text>

      <ScrollView className="mt-6" contentContainerStyle={{ paddingBottom: 24 }}>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link key={href} href={href} asChild onPress={onNavigate}>
              <Pressable
                className={`mb-1 flex-row items-center gap-3 rounded-2xl px-3 py-2.5 ${
                  active ? 'bg-primary/15' : ''
                }`}
              >
                <Icon
                  size={20}
                  color={active ? tokens.primary : tokens.foreground}
                />
                <Text
                  className={`font-display ${active ? 'text-primary' : 'text-foreground'}`}
                >
                  {label}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </ScrollView>

      <View className="border-t-2 border-foreground/15 pt-3">
        <Text numberOfLines={1} className="px-2 text-xs text-foreground/60">
          {user?.email}
        </Text>
        <Pressable
          onPress={() => {
            void signOut();
            onNavigate();
          }}
          className="mt-2 flex-row items-center gap-3 rounded-2xl px-3 py-2.5"
        >
          <LogOut size={18} color={tokens.foreground} />
          <Text className="font-display text-foreground">Sign out</Text>
        </Pressable>
      </View>
    </View>
  );
}
