import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      role='status'
      aria-live='polite'
      className='flex items-center p-4 mb-4 text-white bg-gray-800 rounded shadow-lg'
    >
      <span className='flex-grow'>{message}</span>
      <button onClick={onClose} aria-label='Close toast'>
        <AiOutlineClose className='text-xl' />
      </button>
    </div>
  );
};

export default Toast;
