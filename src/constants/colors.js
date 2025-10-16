export const TILE_COLORS = {
    0: '#cdc1b4',
    2: '#eee4da',
    4: '#ede0c8',
    8: '#f2b179',
    16: '#f59563',
    32: '#f67c5f',
    64: '#f65e3b',
    128: '#edcf72',
    256: '#edcc61',
    512: '#edc850',
    1024: '#edc53f',
    2048: '#edc22e'
  };
  
  export const getTileColor = (value) => {
    return TILE_COLORS[value] || '#3c3a32';
  };
  
  export const getTextColor = (value) => {
    return value <= 4 ? '#776e65' : '#f9f6f2';
  };
  
  export const getFontSize = (value) => {
    if (value >= 1024) return '1.75rem';
    if (value >= 128) return '2rem';
    return '2.5rem';
  };
  