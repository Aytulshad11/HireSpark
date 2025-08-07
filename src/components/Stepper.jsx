import React from 'react';
import { Check } from 'lucide-react';

const Stepper = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;
        
        return (
          <div key={index} className="flex items-center">
            <div className="flex flex-col items-center">
              <button
                onClick={() => onStepClick && onStepClick(stepNumber)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  isCompleted
                    ? 'bg-green-600 text-white'
                    : isCurrent
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  stepNumber
                )}
              </button>
              <span className={`mt-2 text-sm font-medium ${
                isCurrent
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {step}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div className={`h-0.5 w-16 mx-4 ${
                stepNumber < currentStep
                  ? 'bg-green-600'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;