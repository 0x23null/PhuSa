import { TextStyle } from 'react-native';

export const colors = {
  // Alluvial Earth palette (from root tailwind.config.js)
  alluvialBrown: '#986446',
  deepEarth: '#35251D',
  deepEarthDarker: '#231712',
  deepEarthDeepest: '#180F0B',
  richSoil: '#503626',
  naturalClay: '#D49A73',
  softSand: '#E9D8C5',
  warmIvory: '#F8F5EF',
  warmPaper: '#FFFAF4',
  warmCream: '#FCFAF6',
  charcoal: '#191816',
  inkDark: '#14100D',
  mutedText: '#73665E',
  sageGreen: '#99BFB1',
  darkOlive: '#385E56',
  oliveSoft: '#E5F1EC',
  outline: '#D8CFC4',
  outlineSoft: '#E5DBCD',
  danger: '#A33715',
  dangerSoft: '#F9E5DE',
  copperBright: '#E9A46E',
  copperGlow: '#F7BD89',
  copperWarm: '#DA9668',
  copperDeep: '#CB5C2D',
  white: '#FFFFFF',
  // Semantic aliases
  surface: '#F8F5EF',
  surfaceContainer: '#E9D8C5',
  surfaceDark: '#35251D',
  surfaceSoil: '#503626',
  primary: '#986446',
  onPrimary: '#FFFFFF',
  onSurface: '#191816',
  onSurfaceMuted: '#73665E',
  onSurfaceDark: '#F8F5EF',
  accent: '#D49A73',
  onAccent: '#191816',
} as const;

export const radius = {
  sm: 8,
  default: 14,
  md: 18,
  lg: 22,
  xl: 28,
  full: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  section: 32,
  pageMargin: 24,
  navClearance: 108,
} as const;

export const fonts = {
  displayRegular: 'PlusJakartaSans_400Regular',
  displayMedium: 'PlusJakartaSans_500Medium',
  displaySemiBold: 'PlusJakartaSans_600SemiBold',
  displayExtra:'PlusJakartaSans_800ExtraBold',
  displayBold: 'PlusJakartaSans_700Bold',
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  symbolsOutlined: 'PhuSaSymbolsOutlined',
  symbolsFilled: 'PhuSaSymbolsFilled',
} as const;

export const tabularNums: TextStyle = {
  fontVariant: ['tabular-nums'],
};

export const typography = {
  d5Greeting: {
    fontFamily: fonts.displayBold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.8,
  } as TextStyle,
  d5Hero: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 54,
    lineHeight: 56,
    letterSpacing: -1.5,
  } as TextStyle,
  d5Denom: {
    fontFamily: fonts.displayMedium,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.5,
  } as TextStyle,
  d5Workout: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 21,
    lineHeight: 28,
    letterSpacing: -0.4,
  } as TextStyle,
  d5Section: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.3,
  } as TextStyle,
  d5Body: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 24,
  } as TextStyle,
  d5Support: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,
  d5Button: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
  } as TextStyle,
  labelSm: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
  } as TextStyle,
  labelXs: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.4,
  } as TextStyle,
} as const;

export const ADMIN_DESKTOP_MESSAGE = 'Giao diện quản trị chỉ xem được trên máy tính';

export const shadows = {
  card: {
    shadowColor: '#35251D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  elevated: {
    shadowColor: '#1E1109',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 22,
    elevation: 10,
  },
  floatingNav: {
    shadowColor: '#351C0B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 20,
    elevation: 12,
  },
} as const;
