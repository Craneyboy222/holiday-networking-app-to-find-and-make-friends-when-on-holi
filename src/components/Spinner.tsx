import React from 'react';
import clsx from 'clsx';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'blue' | 'green' | 'red';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'medium', color = 'blue' }) => {
  return (
    <div
      role='status'
      aria-live='polite'
      className={clsx('animate-spin', {
        'w-4 h-4': size === 'small',
        'w-6 h-6': size === 'medium',
        'w-8 h-8': size === 'large',
        'text-blue-600': color === 'blue',
        'text-green-600': color === 'green',
        'text-red-600': color === 'red'
      })}
    >
      <svg
        className='w-full h-full'
        viewBox='0 0 24 24'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <circle
          cx='12'
          cy='12'
          r='10'
          stroke='currentColor'
          strokeWidth='4'
        />
        <path
          d='M22 12a10 10 0 0 1-10 10'
          stroke='currentColor'
          strokeWidth='4'
          strokeLinecap='round'
        />
      </svg>
    </div>
  );
};

export default Spinner;
