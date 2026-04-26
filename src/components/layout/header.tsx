import { Pressable, Text, View } from 'react-native';
import { Menu, Moon, Sun, MonitorCog } from 'lucide-react-native';
import { useTheme } from '@/theme/theme-provider';
import { useI18n } from '@/lib/i18n/i18n-provider';

const cycle = { light: 'dark', dark: 'system', system: 'light' } as const;
const ThemeIcon = { light: Sun, dark: Moon, system: MonitorCog } as const;

export function Header({ onMenuPress }: { onMenuPress?: () => void }) {
  const { theme, setTheme, tokens } = useTheme();
  const { t } = useI18n();
  const Icon = ThemeIcon[theme];

  return (
    <View className="flex-row items-center justify-between border-b-3 border-foreground bg-card px-4 py-3">
      <View className="flex-row items-center gap-3">
        {onMenuPress ? (
          <Pressable
            onPress={onMenuPress}
            className="rounded-xl border-2 border-foreground bg-card p-2"
            accessibilityLabel="Open navigation menu"
          >
            <Menu size={20} color={tokens.foreground} />
          </Pressable>
        ) : null}
        <Text className="font-display-bold text-xl text-foreground">{t('app.title')}</Text>
      </View>

      <Pressable
        onPress={() => setTheme(cycle[theme])}
        className="rounded-xl border-2 border-foreground bg-card p-2"
        accessibilityLabel="Toggle theme"
      >
        <Icon size={18} color={tokens.foreground} />
      </Pressable>
    </View>
  );
}
