import React from 'react';
import clsx from 'clsx';

interface ProgressProps {
  value: number;
  max: number;
  color?: 'blue' | 'green' | 'red';
}

const Progress: React.FC<ProgressProps> = ({ value, max, color = 'blue' }) => {
  const percentage = (value / max) * 100;

  return (
    <div className='w-full bg-gray-200 rounded'>
      <div
        role='progressbar'
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={clsx('h-4 rounded', {
          'bg-blue-600': color === 'blue',
          'bg-green-600': color === 'green',
          'bg-red-600': color === 'red'
        })}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default Progress;
