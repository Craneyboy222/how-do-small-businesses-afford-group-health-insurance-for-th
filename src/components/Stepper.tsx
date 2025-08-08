import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className={`flex-1 ${index < steps.length - 1 ? 'pr-8' : ''}`}
            aria-current={index === currentStep ? 'step' : undefined}>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white">
              {index + 1}
            </div>
            <div className="mt-2 text-center text-sm font-medium text-gray-600">
              {step}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
