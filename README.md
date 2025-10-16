# 2048 Game (React + Vite)

A simple, responsive implementation of the 2048 game built with React and Vite. The app occupies the full viewport and supports keyboard and on-screen arrow controls.

## Features
- Full-screen layout for an immersive experience
- Play with keyboard arrow keys or on-screen buttons
- Selectable board sizes: 3x3, 4x4, 5x5, 6x6
- Score tracking
- Win/Lose modal with Play Again to restart

## Controls
- Keyboard: Use the Arrow keys
- On-screen: Tap the arrow buttons

Note: The dedicated "New Game" button has been removed. Use the Play Again button in the win/lose modal to restart.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Tech Stack
- React 18
- Vite

## Project Structure (high level)
- `src/pages/Game2048.jsx`: Main game page
- `src/components/*`: UI components (board, tiles, controls, modal)
- `src/hooks/*`: Game state and keyboard controls hooks
- `src/utils/*`: Game logic and utilities
- `src/constants/*`: Shared styles and color constants

## License
MIT
