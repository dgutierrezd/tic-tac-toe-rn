export const COLORS = {
  background: {
    primary: '#070B14',
    secondary: '#0F1624',
    card: 'rgba(255, 255, 255, 0.06)',
    cardBorder: 'rgba(255, 255, 255, 0.10)',
  },
  player: {
    X: '#38BDF8',
    O: '#F87171',
    XGlow: 'rgba(56, 189, 248, 0.30)',
    OGlow: 'rgba(248, 113, 113, 0.30)',
  },
  board: {
    cell: 'rgba(255, 255, 255, 0.04)',
    cellHover: 'rgba(255, 255, 255, 0.09)',
    border: 'rgba(255, 255, 255, 0.12)',
  },
  win: {
    line: '#FACC15',
    lineGlow: 'rgba(250, 204, 21, 0.35)',
  },
  status: {
    win: '#4ADE80',
    lose: '#F87171',
    draw: '#94A3B8',
  },
  text: {
    primary: '#F1F5F9',
    secondary: 'rgba(241, 245, 249, 0.65)',
    muted: 'rgba(241, 245, 249, 0.38)',
  },
  button: {
    primary: '#38BDF8',
    primaryText: '#0A0E1A',
    ghost: 'rgba(255, 255, 255, 0.08)',
    ghostBorder: 'rgba(255, 255, 255, 0.15)',
  },
  gradient: ['#070B14', '#0D1B3E'] as const,
  tab: {
    active: '#38BDF8',
    inactive: 'rgba(255, 255, 255, 0.38)',
    activeBackground: 'rgba(56, 189, 248, 0.15)',
  },
} as const;

export const SPACING = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  xxxl: 40,
  display: 56,
} as const;

export const FONT_WEIGHT = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const BORDER_RADIUS = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const CELL_GAP = 6;
export const BOARD_PADDING = 12;
export const BOARD_BORDER_RADIUS = 20;
