export const GameUtils = {
    // Initialize empty board
    createEmptyBoard: (size) => {
      return Array(size).fill(null).map(() => Array(size).fill(0));
    },
  
    // Get all empty cells
    getEmptyCells: (board) => {
      const empty = [];
      board.forEach((row, i) => {
        row.forEach((cell, j) => {
          if (cell === 0) empty.push({ row: i, col: j });
        });
      });
      return empty;
    },
  
    // Add random tile (2 or 4) to board
    addRandomTile: (board) => {
      const empty = GameUtils.getEmptyCells(board);
      if (empty.length === 0) return board;
      
      const { row, col } = empty[Math.floor(Math.random() * empty.length)];
      const value = Math.random() < 0.9 ? 2 : 4;
      const newBoard = board.map(r => [...r]);
      newBoard[row][col] = value;
      return newBoard;
    },
  
    // Check if game is won
    hasWon: (board) => {
      return board.some(row => row.some(cell => cell >= 2048));
    },
  
    // Check if any moves are possible
    canMove: (board) => {
      const size = board.length;
      
      // Check for empty cells
      if (GameUtils.getEmptyCells(board).length > 0) return true;
      
      // Check for adjacent equal tiles horizontally
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size - 1; j++) {
          if (board[i][j] === board[i][j + 1]) return true;
        }
      }
      
      // Check for adjacent equal tiles vertically
      for (let i = 0; i < size - 1; i++) {
        for (let j = 0; j < size; j++) {
          if (board[i][j] === board[i + 1][j]) return true;
        }
      }
      
      return false;
    }
  };
  