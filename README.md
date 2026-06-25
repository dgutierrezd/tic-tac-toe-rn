# Tic Tac Toe — React Native

A polished, single-player Tic Tac Toe game for iOS built with React Native (Expo SDK 56).
You play as **✕** against an AI opponent (**◯**).

## Features

| Feature | Details |
|---|---|
| Board sizes | 3×3, 4×4, 5×5 — all fully scalable |
| AI difficulty | Easy · Medium · Hard (minimax + alpha-beta pruning) |
| Animations | Cell entrance springs, win-line draw, score bounce, status fade |
| Haptics | On every move, win, loss, and draw |
| Score tracking | Persists across rounds within a session |

## Running on a Mac Mini (iOS Simulator)

### Prerequisites

- **Node.js 20+** (`node -v`)
- **Xcode** with iOS Simulator installed (App Store or [developer.apple.com](https://developer.apple.com))
- **Watchman** (recommended): `brew install watchman`

### Steps

```bash
# 1. Clone the repo
git clone <repo-url>
cd TicTacToe

# 2. Install dependencies
npm install

# 3. Launch in iOS Simulator
npx expo start --ios
```

Expo will automatically open the app in the iOS Simulator.
Press **`i`** at any time to reopen the iOS simulator, **`r`** to reload.

> **Note:** On first run the simulator may need a minute to install Expo Go.

### Alternative — run on a physical device

Install the **Expo Go** app from the App Store, then:
```bash
npx expo start
```
Scan the QR code shown in the terminal with your iPhone camera.

## Project structure

```
TicTacToe/
├── src/
│   ├── constants/
│   │   ├── game.ts       # All game constants (no magic numbers)
│   │   └── theme.ts      # Design tokens (colors, spacing, typography)
│   ├── types/index.ts    # Shared TypeScript types
│   ├── utils/
│   │   ├── boardUtils.ts # Board creation, win detection (NxN)
│   │   └── aiUtils.ts    # Minimax AI with alpha-beta pruning
│   ├── hooks/
│   │   └── useGameState.ts  # All game state & AI turn management
│   ├── components/
│   │   ├── Cell.tsx         # Animated board cell
│   │   ├── Board.tsx        # NxN grid + win-line overlay
│   │   ├── WinLine.tsx      # Animated win-line (View-based, no SVG)
│   │   ├── ScoreBoard.tsx   # Animated score counters
│   │   ├── GameStatus.tsx   # Animated turn / result banner
│   │   └── OptionPicker.tsx # Difficulty / board-size selector
│   └── screens/
│       ├── HomeScreen.tsx   # Settings + staggered entrance animations
│       └── GameScreen.tsx   # Main game screen
├── App.tsx                  # Navigation root (React Navigation native stack)
├── babel.config.js          # Expo preset + react-native-worklets plugin
└── tsconfig.json            # Strict TypeScript
```

## Architecture notes

**AI** — Minimax with alpha-beta pruning. Depth is capped per board size and difficulty to keep response times <600 ms. A heuristic evaluation function (line scoring + centre bonus) is used when the depth limit is reached on 4×4/5×5 boards.

**Animations** — Reanimated 4 (`useSharedValue`, `useAnimatedStyle`, `withSpring`, `withTiming`) runs entirely on the UI thread, keeping animations smooth even while the JS thread is busy running minimax.

**Win line** — Absolute-positioned `View` scaled from 0→1 along its major axis, rotated to match the winning cells' angle. No SVG dependency.

**No magic numbers** — Every dimension, duration, depth, and colour lives in `src/constants/`.

## Tech stack

| Library | Version | Purpose |
|---|---|---|
| Expo | 56 | Managed workflow, bundler |
| React Native | 0.85 | Mobile UI primitives |
| react-native-reanimated | 4.x | UI-thread animations |
| expo-linear-gradient | 56 | Background gradients |
| expo-haptics | 56 | Tactile feedback |
| @react-navigation/native-stack | 7 | Screen navigation |
| TypeScript | 6 | Type safety |
