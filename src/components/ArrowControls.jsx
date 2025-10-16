import React from 'react';
import { styles } from '../constants/styles';

const ArrowControls = ({ onMove }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
      <button onClick={() => onMove('up')} style={styles.button}>
        ↑
      </button>
      <div style={{ display: 'flex', gap: '5px' }}>
        <button onClick={() => onMove('left')} style={styles.button}>←</button>
        <button onClick={() => onMove('down')} style={styles.button}>↓</button>
        <button onClick={() => onMove('right')} style={styles.button}>→</button>
      </div>
    </div>
  );
};

export default ArrowControls;
