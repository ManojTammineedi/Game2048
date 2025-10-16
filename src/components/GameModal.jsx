import React from 'react';
import { styles } from '../constants/styles';

const GameModal = ({ type, score, onPlayAgain }) => {
  if (type === 'won') {
    return (
      <div style={styles.modal}>
        <h2 style={{ color: '#f9f6f2' }}>🎉 You Won! 🎉</h2>
        <button onClick={onPlayAgain} style={styles.modalButton}>
          Play Again
        </button>
      </div>
    );
  }

  if (type === 'over') {
    return (
      <div style={styles.modal}>
        <h2 style={{ color: '#f9f6f2' }}>Game Over!</h2>
        <p style={{ color: '#f9f6f2' }}>Final Score: {score}</p>
        <button onClick={onPlayAgain} style={styles.modalButton}>
          Try Again
        </button>
      </div>
    );
  }

  return null;
};

export default GameModal;
