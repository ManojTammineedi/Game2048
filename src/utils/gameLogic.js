export const GameLogic = {
    // Slide and merge a single row to the left
    slideRow: (row) => {
      // Filter out zeros
      let arr = row.filter(val => val !== 0);
      let score = 0;
      
      // Merge adjacent equal values
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
          arr[i] *= 2;
          score += arr[i];
          arr[i + 1] = 0;
        }
      }
      
      // Remove zeros again after merging
      arr = arr.filter(val => val !== 0);
      
      // Pad with zeros to maintain row length
      while (arr.length < row.length) {
        arr.push(0);
      }
      
      return { row: arr, score };
    },
  
    // Move left
    moveLeft: (board) => {
      let totalScore = 0;
      const newBoard = board.map(row => {
        const result = GameLogic.slideRow(row);
        totalScore += result.score;
        return result.row;
      });
      return { board: newBoard, score: totalScore };
    },
  
    // Move right (reverse, move left, reverse back)
    moveRight: (board) => {
      let totalScore = 0;
      const newBoard = board.map(row => {
        const reversed = [...row].reverse();
        const result = GameLogic.slideRow(reversed);
        totalScore += result.score;
        return result.row.reverse();
      });
      return { board: newBoard, score: totalScore };
    },
  
    // Transpose board (swap rows and columns)
    transpose: (board) => {
      return board[0].map((_, colIndex) => 
        board.map(row => row[colIndex])
      );
    },
  
    // Move up (transpose, move left, transpose back)
    moveUp: (board) => {
      const transposed = GameLogic.transpose(board);
      const result = GameLogic.moveLeft(transposed);
      return { 
        board: GameLogic.transpose(result.board), 
        score: result.score 
      };
    },
  
    // Move down (transpose, move right, transpose back)
    moveDown: (board) => {
      const transposed = GameLogic.transpose(board);
      const result = GameLogic.moveRight(transposed);
      return { 
        board: GameLogic.transpose(result.board), 
        score: result.score 
      };
    },
  
    // Check if board changed after move
    boardsEqual: (board1, board2) => {
      return JSON.stringify(board1) === JSON.stringify(board2);
    }
};