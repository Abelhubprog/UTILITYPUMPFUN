import React from 'react';

interface StepperProps {
    steps: string[];
    currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isActive = stepNumber === currentStep;
                    const isCompleted = stepNumber < currentStep;

                    return (
                        <React.Fragment key={step}>
                            <div className="flex flex-col items-center text-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-300
                                        ${isCompleted ? 'bg-secondary text-white' : ''}
                                        ${isActive ? 'bg-primary text-white border-2 border-primary-hover' : ''}
                                        ${!isActive && !isCompleted ? 'bg-border text-text-secondary' : ''}
                                    `}
                                >
                                    {isCompleted ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        stepNumber
                                    )}
                                </div>
                                <p className={`mt-2 text-xs font-semibold ${isActive || isCompleted ? 'text-text-primary' : 'text-text-secondary'}`}>
                                    {step}
                                </p>
                            </div>
                            {stepNumber < steps.length && (
                                <div className={`flex-1 h-1 mx-2 transition-colors duration-300 ${isCompleted ? 'bg-secondary' : 'bg-border'}`} />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default Stepper;