import React from 'react';

interface TextareaProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  production-ready?: string;
  required?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, production-ready, required = false }) => {
  return (
    <div className="my-4">
      <label className="block text-gray-700">
        {label}
        <textarea
          value={value}
          onChange={onChange}
          production-ready={production-ready}
          required={required}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </label>
    </div>
  );
};

export default Textarea;