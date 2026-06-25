export const COLORS = {
  background: {
    primary: '#FFF8EE',
    secondary: '#FFEFD5',
    card: '#FFFFFF',
    cardBorder: '#E2D5C0',
  },
  player: {
    X: '#CC2200',
    O: '#1446A0',
    XGlow: 'rgba(204, 34, 0, 0.13)',
    OGlow: 'rgba(20, 70, 160, 0.13)',
  },
  // Board background acts as the grid lines (shows through cell gaps)
  board: {
    gridColor: '#7A5C3A',
    cell: '#FFF8EE',
    cellActive: '#FFF3E0',
    border: '#5C3D1E',
  },
  win: {
    line: '#1A7A3C',
    lineGlow: 'rgba(26, 122, 60, 0.22)',
    cellTint: 'rgba(26, 122, 60, 0.10)',
  },
  status: {
    win: '#1A7A3C',
    lose: '#CC2200',
    draw: '#7A5C3A',
  },
  text: {
    primary: '#1A100A',
    secondary: '#5C4030',
    muted: '#9C7A60',
  },
  button: {
    primary: '#1A100A',
    primaryText: '#FFF8EE',
    ghost: 'transparent',
    ghostBorder: '#C8B49A',
  },
  gradient: ['#FFF8EE', '#FFF0D5'] as const,
  tab: {
    active: '#CC2200',
    inactive: '#9C7A60',
    activeBackground: 'rgba(204, 34, 0, 0.10)',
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
  display: 52,
} as const;

export const FONT_WEIGHT = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  full: 9999,
} as const;

// Board grid: the board container background is the "grid line" color,
// cell gap creates visible grid lines between cream-colored cells.
export const CELL_GAP = 6;
export const BOARD_PADDING = 6;
export const BOARD_BORDER_RADIUS = 10;
