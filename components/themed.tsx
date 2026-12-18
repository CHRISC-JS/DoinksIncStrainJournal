import { typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { Text, TextProps, View, ViewProps } from 'react-native';

export function ThemedView({ style, ...props }: ViewProps) {
  const { colors } = useTheme();
  return <View style={[{ backgroundColor: colors.background }, style]} {...props} />;
}

type Variant = keyof typeof typography;

export function ThemedText({
  variant = 'body',
  style,
  ...props
}: TextProps & { variant?: Variant }) {
  const { colors } = useTheme();
  return <Text style={[{ color: colors.text }, typography[variant], style]} {...props} />;
}