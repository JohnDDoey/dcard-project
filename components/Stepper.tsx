'use client';

import { ReactNode } from 'react';

interface StepData {
  title: string;
  subtitle: string;
}

interface StepperProps {
  currentStep: number;
  steps?: StepData[];
  className?: string;
  title?: string;
}

const Stepper: React.FC<StepperProps> = ({
  currentStep,
  steps = [
    { title: "Business Model", subtitle: "Definition of value proposition, target users, costs & resources" },
    { title: "Business Plan", subtitle: "Structuring strategy, financial projections, and roadmap" },
    { title: "Presentation Mockup", subtitle: "Designing a visual demo to communicate the concept clearly" },
    { title: "Validation Feedback", subtitle: "Collecting early interest, signups, and first community insights" }
  ],
  className = '',
  title = "Project Roadmap"
}) => {
  const getStepStatus = (stepIndex: number) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'current';
    return 'upcoming';
  };

  const getStepClasses = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-violet-500 to-blue-500 text-white border-transparent';
      case 'current':
        return 'bg-gradient-to-r from-violet-500 to-blue-500 text-white border-transparent ring-4 ring-violet-500/30';
      default:
        return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  const getConnectorClasses = (stepIndex: number) => {
    return stepIndex < currentStep 
      ? 'bg-gradient-to-r from-violet-500 to-blue-500' 
      : 'bg-white/20';
  };

  return (
    <div className={`stepper-container ${className}`}>
      {/* Transparent container */}
      <div className="p-6 md:p-8">
        <div className="mb-6 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{title}</h3>
        </div>

        {/* Desktop: Horizontal Stepper */}
        <nav 
          className="hidden md:block"
          role="navigation"
          aria-label="Project roadmap progress"
        >
          <ol className="flex items-center justify-between relative">
            {steps.map((step, index) => {
              const stepNumber = index + 1;
              const status = getStepStatus(stepNumber);
              
              return (
                <li key={index} className="flex-1 relative">
                  <div className="flex flex-col items-center">
                    {/* Step Circle */}
                    <div 
                      className={`
                        w-12 h-12 rounded-full border-2 flex items-center justify-center
                        font-bold text-lg transition-all duration-300 mb-4
                        ${getStepClasses(status)}
                      `}
                      aria-current={status === 'current' ? 'step' : undefined}
                    >
                      {status === 'completed' ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        stepNumber
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="text-center max-w-32">
                      <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                      <p className="text-white/60 text-xs leading-tight">{step.subtitle}</p>
                    </div>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-6 left-1/2 w-full h-0.5 -translate-y-1/2 z-0">
                      <div className={`h-full transition-all duration-500 ${getConnectorClasses(stepNumber)}`} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Mobile: Vertical Stepper */}
        <nav 
          className="md:hidden"
          role="navigation"
          aria-label="Project roadmap progress"
        >
          <ol className="space-y-4">
            {steps.map((step, index) => {
              const stepNumber = index + 1;
              const status = getStepStatus(stepNumber);
              
              return (
                <li key={index} className="flex items-center relative">
                  {/* Step Circle */}
                  <div 
                    className={`
                      w-10 h-10 rounded-full border-2 flex items-center justify-center
                      font-bold text-sm transition-all duration-300 flex-shrink-0 mr-4
                      ${getStepClasses(status)}
                    `}
                    aria-current={status === 'current' ? 'step' : undefined}
                  >
                    {status === 'completed' ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      stepNumber
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                    <p className="text-white/60 text-xs">{step.subtitle}</p>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-5 top-10 w-0.5 h-6 -translate-x-1/2">
                      <div className={`w-full h-full transition-all duration-500 ${getConnectorClasses(stepNumber)}`} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default Stepper;
