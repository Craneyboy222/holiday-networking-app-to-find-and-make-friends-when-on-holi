import React, { useState } from 'react';

interface WizardStepProps {
  title: string;
  content: React.ReactNode;
}

interface WizardProps {
  steps: WizardStepProps[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <div>{steps[currentStep].content}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="btn-primary">
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;