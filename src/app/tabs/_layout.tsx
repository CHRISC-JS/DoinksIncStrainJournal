import { useTheme } from '@/hooks/useTheme';
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <NativeTabs
      backgroundColor={colors.background}
      tintColor={colors.tint}
      labelStyle={{ color: colors.text, fontWeight: '700', fontSize: 14 }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label hidden />
        <NativeTabs.Trigger.Icon sf="house" md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="journals">
        <NativeTabs.Trigger.Label hidden />
        <NativeTabs.Trigger.Icon sf="books.vertical" md="library_books" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}