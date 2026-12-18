export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F2F2F7',
    text: '#000000',
    subtext: '#3C3C43',
    tint: '#000000',
    border: '#D1D1D6',
  },
  dark: {
    background: '#000000',
    surface: '#1C1C1E',
    text: '#FFFFFF',
    subtext: '#EBEBF5',
    tint: '#FFFFFF',
    border: '#38383A',
  },
};

export const typography = {
  title: { fontSize: 32, fontWeight: '800' as const },
  heading: { fontSize: 24, fontWeight: '700' as const },
  body: { fontSize: 20, fontWeight: '700' as const },
  caption: { fontSize: 16, fontWeight: '600' as const },
};

export const spacing = { sm: 8, md: 16, lg: 24 };