import React from 'react';
import { styles } from '../constants/styles';

const Controls = ({ score, boardSize, onBoardSizeChange }) => {
  return (
    <div style={{ 
      display: 'flex', 
      gap: '20px', 
      marginBottom: '20px',
      alignItems: 'center'
    }}>
      <div style={styles.scoreBox}>
        Score: {score}
      </div>

      <div>
        <label style={{ marginRight: '10px', color: '#776e65' }}>Board Size:</label>
        <select 
          value={boardSize}
          onChange={(e) => onBoardSizeChange(Number(e.target.value))}
          style={{
            padding: '8px',
            borderRadius: '5px',
            border: '2px solid #bbada0',
            fontSize: '14px'
          }}
        >
          <option value={3}>3x3</option>
          <option value={4}>4x4</option>
          <option value={5}>5x5</option>
          <option value={6}>6x6</option>
        </select>
      </div>
    </div>
  );
};

export default Controls;
