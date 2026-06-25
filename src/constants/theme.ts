export const COLORS = {
  background: {
    primary: '#1C0F2E',
    secondary: '#2A1640',
    card: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(255, 255, 255, 0.14)',
  },
  player: {
    X: '#FB923C',
    O: '#A78BFA',
    XGlow: 'rgba(251, 146, 60, 0.32)',
    OGlow: 'rgba(167, 139, 250, 0.32)',
  },
  board: {
    cell: 'rgba(255, 255, 255, 0.07)',
    cellHover: 'rgba(255, 255, 255, 0.13)',
    border: 'rgba(255, 255, 255, 0.16)',
  },
  win: {
    line: '#FBBF24',
    lineGlow: 'rgba(251, 191, 36, 0.40)',
  },
  status: {
    win: '#4ADE80',
    lose: '#FB7185',
    draw: '#C4B5FD',
  },
  text: {
    primary: '#FFF8F0',
    secondary: 'rgba(255, 248, 240, 0.68)',
    muted: 'rgba(255, 248, 240, 0.42)',
  },
  button: {
    primary: '#FB923C',
    primaryText: '#1C0F2E',
    ghost: 'rgba(255, 255, 255, 0.10)',
    ghostBorder: 'rgba(255, 255, 255, 0.18)',
  },
  gradient: ['#1C0F2E', '#2D1B45'] as const,
  tab: {
    active: '#FB923C',
    inactive: 'rgba(255, 255, 255, 0.38)',
    activeBackground: 'rgba(251, 146, 60, 0.18)',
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

export const CELL_GAP = 8;
export const BOARD_PADDING = 14;
export const BOARD_BORDER_RADIUS = 24;
