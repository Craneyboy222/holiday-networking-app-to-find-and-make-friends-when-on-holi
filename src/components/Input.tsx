import React from 'react';

interface InputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  production-ready?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({ label, value, onChange, type = 'text', production-ready, required = false }) => {
  return (
    <div className="my-4">
      <label className="block text-gray-700">
        {label}
        <input
          type={type}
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

export default Input;