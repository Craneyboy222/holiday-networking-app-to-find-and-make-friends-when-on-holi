import React from 'react';
import { Dialog } from '@headlessui/react';
import { XIcon } from '@heroicons/react/outline';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-50" aria-hidden="true"></div>
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl">
        <div className="flex justify-end p-4">
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            <XIcon className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">Close panel</span>
          </button>
        </div>
        <div className="p-4">
          {children}
        </div>
      </div>
    </Dialog>
  );
};

export default Drawer;