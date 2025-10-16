import { useState, useCallback } from 'react';
import { GameUtils } from '../utils/gameUtils';
import { GameLogic } from '../utils/gameLogic';

export const useGameState = (initialSize = 4) => {
  const [boardSize, setBoardSize] = useState(initialSize);
  const [board, setBoard] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Initialize game
  const initializeGame = useCallback((size = boardSize) => {
    let newBoard = GameUtils.createEmptyBoard(size);
    newBoard = GameUtils.addRandomTile(newBoard);
    newBoard = GameUtils.addRandomTile(newBoard);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
    setGameWon(false);
  }, [boardSize]);

  // Handle move
  const handleMove = useCallback((direction) => {
    if (gameOver || gameWon) return;

    let result;
    switch (direction) {
      case 'left':
        result = GameLogic.moveLeft(board);
        break;
      case 'right':
        result = GameLogic.moveRight(board);
        break;
      case 'up':
        result = GameLogic.moveUp(board);
        break;
      case 'down':
        result = GameLogic.moveDown(board);
        break;
      default:
        return;
    }

    // Only update if board changed
    if (!GameLogic.boardsEqual(board, result.board)) {
      const newBoard = GameUtils.addRandomTile(result.board);
      setBoard(newBoard);
      setScore(prevScore => prevScore + result.score);

      // Check win condition
      if (GameUtils.hasWon(newBoard)) {
        setGameWon(true);
      }

      // Check game over condition
      if (!GameUtils.canMove(newBoard)) {
        setGameOver(true);
      }
    }
  }, [board, gameOver, gameWon]);

  const handleBoardSizeChange = (size) => {
    setBoardSize(size);
    initializeGame(size);
  };

  return {
    board,
    score,
    gameOver,
    gameWon,
    boardSize,
    initializeGame,
    handleMove,
    handleBoardSizeChange
  };
};

