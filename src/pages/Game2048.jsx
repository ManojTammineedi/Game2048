import React, { useEffect } from 'react';
import GameBoard from '../components/GameBoard';
import Controls from '../components/Controls';
import ArrowControls from '../components/ArrowControls';
import GameModal from '../components/GameModal';
import { useGameState } from '../hooks/useGameState';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { styles } from '../constants/styles';

const Game2048 = () => {
  const {
    board,
    score,
    gameOver,
    gameWon,
    boardSize,
    initializeGame,
    handleMove,
    handleBoardSizeChange
  } = useGameState(4);

  // Initialize game on mount
  useEffect(() => {
    initializeGame();
  }, []);

  // Setup keyboard controls
  useKeyboardControls(handleMove);

  return (
    <div style={styles.gameContainer}>
      <h1 style={{ color: '#776e65', marginBottom: '10px' }}>2048 Game</h1>
      
      <Controls
        score={score}
        boardSize={boardSize}
        onBoardSizeChange={handleBoardSizeChange}
      />

      <GameBoard board={board} />

      <ArrowControls onMove={handleMove} />

      <p style={{ marginTop: '20px', color: '#776e65', fontSize: '14px' }}>
        Use arrow keys or buttons to play
      </p>

      {gameWon && <GameModal type="won" onPlayAgain={initializeGame} />}
      {gameOver && <GameModal type="over" score={score} onPlayAgain={initializeGame} />}
    </div>
  );
};

export default Game2048;
