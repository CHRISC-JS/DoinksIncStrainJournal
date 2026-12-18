import { useColorScheme } from 'react-native';
import { colors } from '@/constants/theme';

export function useTheme() {
  const scheme = useColorScheme() ?? 'dark';
  return { scheme, colors: colors[scheme] };
}