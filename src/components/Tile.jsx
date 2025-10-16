import React from 'react';
import { getTileColor, getTextColor, getFontSize } from '../constants/colors';

const Tile = ({ value }) => {
  return (
    <div
      style={{
        width: '100px',
        height: '100px',
        backgroundColor: getTileColor(value),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '8px',
        fontSize: getFontSize(value),
        fontWeight: 'bold',
        color: getTextColor(value),
        transition: 'all 0.15s ease-in-out'
      }}
    >
      {value !== 0 ? value : ''}
    </div>
  );
};

export default Tile;
