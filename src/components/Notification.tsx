import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div
      role='alert'
      aria-live='assertive'
      className='p-4 mb-4 text-white bg-purple-600 rounded shadow-lg'
    >
      <div className='flex justify-between items-center'>
        <strong>{title}</strong>
        <button onClick={onClose} aria-label='Close notification'>
          <AiOutlineClose className='text-xl' />
        </button>
      </div>
      <p>{message}</p>
    </div>
  );
};

export default Notification;
