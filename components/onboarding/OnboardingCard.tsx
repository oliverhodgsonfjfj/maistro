'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';

interface OnboardingCardProps {
  step: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  children: React.ReactNode;
}

export function OnboardingCard({ step, totalSteps, onBack, onNext, children }: OnboardingCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-page p-4">
      <div className="relative flex items-center gap-6">
        {/* Back arrow */}
        <button
          onClick={onBack}
          disabled={step <= 1}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-text-secondary transition-colors hover:bg-surface-muted disabled:opacity-30"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Card */}
        <div className="w-[560px] rounded-xl border border-border bg-white p-6">
          <div className="mb-6">
            <ProgressBar value={step} max={totalSteps} />
          </div>
          <div className="mb-2 text-center text-sm text-text-muted">
            Step {step} of {totalSteps}
          </div>
          {children}
        </div>

        {/* Next arrow */}
        <button
          onClick={onNext}
          disabled={step >= totalSteps}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-text-secondary transition-colors hover:bg-surface-muted disabled:opacity-30"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
