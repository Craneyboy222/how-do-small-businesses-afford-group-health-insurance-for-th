import React, { useState } from 'react';

interface WizardProps {
  steps: React.ReactNode[];
  initialStep?: number;
}

const Wizard: React.FC<WizardProps> = ({ steps, initialStep = 0 }) => {
  const [currentStep, setCurrentStep] = useState(initialStep);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <div>{steps[currentStep]}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} className="btn-secondary" disabled={currentStep === 0}>Previous</button>
        <button onClick={nextStep} className="btn-primary" disabled={currentStep === steps.length - 1}>Next</button>
      </div>
    </div>
  );
};

export default Wizard;
