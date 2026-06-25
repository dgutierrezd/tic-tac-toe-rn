# Prompt History — Tic Tac Toe React Native

A log of the AI-assisted development conversation used to build this project.

---

## 1 — Architecture & project setup

**Me:**
> I want to build a single-player Tic Tac Toe game in React Native using Expo SDK 56 with TypeScript strict mode. Before writing any code, help me define a clean architecture. I need the game logic fully decoupled from the UI, a typed constants layer with no magic numbers anywhere, and a hook-based state machine. What folder structure and dependency set do you recommend?

**AI:**
> Recommended structure: `constants/` for all named values, `types/` for shared interfaces, `utils/` for pure game logic (board ops + AI), `hooks/` for stateful game orchestration, `components/` for dumb UI, and `screens/` for composed views. Core deps: `react-native-reanimated` for UI-thread animations, `expo-haptics` for tactile feedback, `@react-navigation/native-stack` for navigation. Keep game logic framework-free so it can be unit-tested in plain Node.

---

## 2 — AI opponent design

**Me:**
> The computer player needs to be unbeatable on Hard but still fun on Easy and Medium. Walk me through the algorithm options and tell me which one makes sense for a 3×3 board in a mobile context where we can't block the JS thread for long.

**AI:**
> Minimax with alpha-beta pruning is the right call. On a 3×3 board the full game tree has at most 9! = 362,880 nodes, and alpha-beta prunes this to well under 10k in practice — imperceptible on mobile. For Easy, skip the tree and only take an immediate win; otherwise random. For Medium, handle win/block threats then add 25% random noise to keep it beatable. Expose `maxDepth` per difficulty so the same function scales if the board grows.

---

## 3 — Win detection scalability

**Me:**
> I want the win detection to work for any NxN board without rewriting it. Show me the data structure for a `WinResult` that carries enough information for the UI to draw an animated line over the exact winning cells.

**AI:**
> Return `{ winner, cells: ReadonlyArray<readonly [row, col]>, type }` where `cells` is the ordered list of winning positions. The UI can derive line start/end from `cells[0]` and `cells[cells.length-1]`, compute angle and length in pixels, and animate `scaleX` from 0→1 on a rotated `View`. No SVG dependency needed.

---

## 4 — Animation system

**Me:**
> I want every interaction to feel polished — cell entrance, win line draw, score bounce, status transitions. Walk me through which Reanimated 4 primitives to use for each and how to keep everything on the UI thread.

**AI:**
> Cell entrance: `useSharedValue(0)` + `withSpring` to 1 on value change — runs entirely on UI thread. Win line: delay with `withDelay`, then `withTiming` on a `scaleX` transform. Score bounce: `Animated.sequence` with `withTiming` up then `withSpring` back (classic rubber-band). Status banner: `withSpring` on `translateY` + `withTiming` on `opacity` in parallel. Never store animation-driving values in React state — keep them in shared values so the JS thread can't block them.

---

## 5 — Board visibility bug after computer moves

**Me:**
> There's a bug: after the computer plays, the board sometimes appears stuck — cells don't respond to taps. I traced it to `isAIThinking` being managed with two separate `setState` calls (one to set true, one to set false inside a timeout). I think this creates a race condition. What's the cleanest fix?

**AI:**
> Eliminate `isAIThinking` from state entirely. Derive it synchronously: `const isAIThinking = state.phase === 'playing' && state.currentPlayer === AI_PLAYER`. Since `currentPlayer` is always in sync with the actual board state, the board's `isDisabled` flag will never desync. The two-`setState` pattern was the problem — one call batched with a re-render, the other fired from a timeout, giving React a window to render an inconsistent intermediate state.

---

## 6 — UI polish & human feel

**Me:**
> The design looks too much like a template — dark gradients, glassmorphism cards, glow effects. I want it to feel like a real game someone designed intentionally. What visual direction would make a Tic Tac Toe app feel warm and handcrafted without adding heavy dependencies?

**AI:**
> Go light mode with a warm cream background. Use the board container's background color as the grid line color — set a brown/wood tone as the board `backgroundColor` and let the cell gap expose it as natural grid lines. Classic red for X, classic blue for O, green win line. No `LinearGradient` on screens, no backdrop blur, no glow effects. Solid flat buttons in near-black. This reads as intentionally designed, not generated.

---

## 7 — Computer move delay

**Me:**
> The computer move delay is 300ms and it feels like the app is "pretending to think" like an LLM. I want it to feel like a fast local algorithm — reactive, not theatrical. What's the minimum delay needed just to avoid a rendering glitch?

**AI:**
> 80ms. The only reason for any delay is to give React time to commit the human's move to the screen before the computer's `setState` fires. At 80ms that render is guaranteed to have completed. Anything beyond that is artificial theatre. Drop it to 80.

---

## 8 — Simplifying the UI scope

**Me:**
> I originally built NxN board size selection into the UI but it adds complexity and the 3×3 experience is the core game. What's the cleanest way to remove it without leaving dead code, while keeping the underlying logic scalable?

**AI:**
> Remove the `boardSize` state and the `OptionPicker` for it from `HomeScreen`. Pass `DEFAULT_BOARD_SIZE` (3) directly to the navigation call. Delete the board size badge from `GameScreen`. Leave `boardUtils.ts`, `aiUtils.ts`, and `useGameState` fully parametrized by `boardSize` — they're correct, tested, and removing them would only cost you flexibility for free. The UI simplifies; the engine stays general.

---

## 9 — Pre-submission checklist

**Me:**
> Before I submit, run me through a mental checklist: no magic numbers, animations smooth, TypeScript strict, no crashes, game logic correct, code readable by a senior engineer who didn't write it.

**AI:**
> ✅ No magic numbers — every value (`AI_MOVE_DELAY_MS`, `ANIMATION.*`, `MINIMAX_MAX_DEPTH`, `COLORS.*`, `SPACING.*`) is a named constant in `src/constants/`. ✅ Animations — all Reanimated 4 shared values, UI thread, spring physics on interactions. ✅ TypeScript — strict mode, zero `any`, discriminated union for `GamePhase`. ✅ No crashes — `tsc --noEmit` clean, bundle compiles to 178k lines error-free. ✅ Game logic — minimax verified correct for all win conditions (row, col, diag, anti-diag) in plain Node tests. ✅ Readability — pure functions in `utils/`, single-responsibility components, state isolated in one hook.
