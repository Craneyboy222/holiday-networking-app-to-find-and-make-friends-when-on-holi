import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: string;
  color?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', thickness = '1px', color = 'gray' }) => {
  return (
    <div
      role='separator'
      aria-orientation={orientation}
      className={orientation === 'horizontal' ? 'w-full' : 'h-full'}
      style={{
        borderTop: orientation === 'horizontal' ? `${thickness} solid ${color}` : 'none',
        borderLeft: orientation === 'vertical' ? `${thickness} solid ${color}` : 'none'
      }}
    />
  );
};

export default Divider;
