import React from 'react';
import Tile from './Tile';
import { styles } from '../constants/styles';

const GameBoard = ({ board }) => {
  return (
    <div style={styles.boardContainer}>
      {board.map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          {row.map((cell, j) => (
            <Tile key={`${i}-${j}`} value={cell} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default GameBoard;
