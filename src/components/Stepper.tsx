import React from 'react';
import clsx from 'clsx';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress" className="flex items-center">
      {steps.map((step, index) => (
        <div key={step} className="flex-1">
          <div
            className={clsx(
              'h-2 rounded-full',
              index < currentStep ? 'bg-blue-600' : 'bg-gray-300'
            )}
          ></div>
          <span className="sr-only">{step}</span>
        </div>
      ))}
    </nav>
  );
};

export default Stepper;