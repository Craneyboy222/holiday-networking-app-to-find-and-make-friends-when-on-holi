import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
  return (
    <div className="my-4">
      <label className="inline-flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="form-checkbox h-5 w-5 text-indigo-600"
        />
        <span className="ml-2 text-gray-700">{label}</span>
      </label>
    </div>
  );
};

export default Checkbox;