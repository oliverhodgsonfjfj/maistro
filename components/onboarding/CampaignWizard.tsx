'use client';

import { ProgressBar } from '../ui/ProgressBar';

interface CampaignWizardProps {
  steps: string[];
  currentStep: number;
  onStepChange: (step: number) => void;
  children: React.ReactNode;
}

export function CampaignWizard({ steps, currentStep, onStepChange, children }: CampaignWizardProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Progress */}
      <div className="card p-6">
        <ProgressBar value={currentStep} max={steps.length} />
        <div className="mt-3 flex justify-between">
          {steps.map((label, i) => {
            const stepNum = i + 1;
            const isActive = stepNum === currentStep;
            const isComplete = stepNum < currentStep;
            return (
              <button
                key={label}
                onClick={() => onStepChange(stepNum)}
                className={`text-xs transition-colors
                  ${isActive ? 'font-medium text-brand-600' : ''}
                  ${isComplete ? 'text-brand-600' : ''}
                  ${!isActive && !isComplete ? 'text-text-muted' : ''}
                `}
              >
                {stepNum}. {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="card p-6">
        {children}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => onStepChange(Math.max(1, currentStep - 1))}
          disabled={currentStep <= 1}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-muted disabled:opacity-40"
        >
          Back
        </button>
        <button
          onClick={() => onStepChange(Math.min(steps.length, currentStep + 1))}
          className="rounded-lg bg-brand-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
        >
          {currentStep === steps.length ? 'Launch' : 'Next'}
        </button>
      </div>
    </div>
  );
}
