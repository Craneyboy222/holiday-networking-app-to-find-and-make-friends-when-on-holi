import React from 'react';
import clsx from 'clsx';
import { AiOutlineInfoCircle, AiOutlineCheckCircle, AiOutlineWarning, AiOutlineCloseCircle } from 'react-icons/ai';

interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
}

const alertIcons = {
  info: <AiOutlineInfoCircle aria-hidden='true' />,
  success: <AiOutlineCheckCircle aria-hidden='true' />,
  warning: <AiOutlineWarning aria-hidden='true' />,
  error: <AiOutlineCloseCircle aria-hidden='true' />
};

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role='alert'
      aria-live='assertive'
      className={clsx(
        'flex items-center p-4 mb-4 border rounded',
        {
          'bg-blue-50 text-blue-800 border-blue-300': type === 'info',
          'bg-green-50 text-green-800 border-green-300': type === 'success',
          'bg-yellow-50 text-yellow-800 border-yellow-300': type === 'warning',
          'bg-red-50 text-red-800 border-red-300': type === 'error'
        }
      )}
    >
      <span className='mr-2'>{alertIcons[type]}</span>
      <span className='flex-grow'>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          aria-label='Close alert'
          className='text-2xl'
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
