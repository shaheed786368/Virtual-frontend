import React from 'react';

const StepIndicator = ({ currentStep, totalSteps, stepTitles }) => {
  // Default steps for signup (2 steps)
  const defaultSteps = [
    { number: 1, title: 'Account Details' },
    { number: 2, title: 'Verify Email' }
  ];

  // If totalSteps is provided, generate steps dynamically
  let steps = defaultSteps;
  if (totalSteps === 3) {
    steps = stepTitles || [
      { number: 1, title: 'Enter Email' },
      { number: 2, title: 'Verify Code' },
      { number: 3, title: 'Reset Password' }
    ];
  } else if (stepTitles) {
    steps = stepTitles;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                currentStep >= step.number
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > step.number ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.number
                )}
              </div>
              <span className={`mt-2 text-xs font-medium ${
                currentStep >= step.number ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-2 rounded transition-all duration-300 ${
                currentStep > step.number ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 'bg-gray-200'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;
