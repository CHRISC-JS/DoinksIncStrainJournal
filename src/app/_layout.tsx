import { colors } from '@/constants/theme';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

const LightNav = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.light.background, card: colors.light.background, text: colors.light.text },
};
const DarkNav = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.dark.background, card: colors.dark.background, text: colors.dark.text },
};

export default function RootLayout() {
  const scheme = useColorScheme();
  return (
    <ThemeProvider value={scheme === 'light' ? LightNav : DarkNav}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
