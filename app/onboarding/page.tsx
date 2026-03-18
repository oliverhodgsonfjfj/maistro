'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { OnboardingCard } from '@/components/onboarding/OnboardingCard';
import { onboardingSteps } from '@/lib/mock-data';
import { Eye, EyeOff } from 'lucide-react';

const TOTAL_STEPS = 7;

function OnboardingInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const step = Number(searchParams.get('step') || 1);

  const [showPassword, setShowPassword] = useState(false);

  const goTo = (s: number) => {
    router.push(`/onboarding?step=${s}`);
  };

  const currentStepData = onboardingSteps.find((s) => s.step === step);

  return (
    <OnboardingCard step={step} totalSteps={TOTAL_STEPS} onBack={() => goTo(Math.max(1, step - 1))} onNext={() => goTo(Math.min(TOTAL_STEPS, step + 1))}>
      {/* Steps 1, 2, 4 — prefill chip + Yes button */}
      {(step === 1 || step === 2 || step === 4) && currentStepData && (
        <div className="flex flex-col items-center gap-4 py-4">
          <h2 className="text-xl font-semibold text-text-primary">{currentStepData.question}</h2>
          <div className="rounded-full bg-surface-muted px-4 py-2 text-sm text-text-primary">
            {currentStepData.prefill}
          </div>
          <button
            onClick={() => goTo(step + 1)}
            className="rounded-lg bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Yes
          </button>
        </div>
      )}

      {/* Step 3 — LinkedIn URLs + CSV */}
      {step === 3 && currentStepData && (
        <div className="flex flex-col items-center gap-4 py-4">
          <h2 className="text-xl font-semibold text-text-primary">{currentStepData.question}</h2>
          <div className="w-full max-w-sm space-y-3">
            {[1, 2, 3].map((i) => (
              <input
                key={i}
                type="url"
                placeholder={`LinkedIn URL ${i}`}
                className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
              />
            ))}
          </div>
          <button className="rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800">
            Or Upload a CSV
          </button>
          <button
            onClick={() => goTo(step + 1)}
            className="rounded-lg bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Done
          </button>
        </div>
      )}

      {/* Step 5 — Profile styles */}
      {step === 5 && currentStepData && (
        <div className="flex flex-col items-center gap-4 py-4">
          <h2 className="text-xl font-semibold text-text-primary">{currentStepData.question}</h2>
          <div className="w-full max-w-sm space-y-3">
            {[1, 2, 3].map((i) => (
              <input
                key={i}
                type="url"
                placeholder={`LinkedIn URL ${i}`}
                className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
              />
            ))}
          </div>
          <button
            onClick={() => goTo(step + 1)}
            className="rounded-lg bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Done
          </button>
        </div>
      )}

      {/* Step 6 — LinkedIn details */}
      {step === 6 && currentStepData && (
        <div className="flex flex-col items-center gap-4 py-4">
          <h2 className="text-xl font-semibold text-text-primary">{currentStepData.question}</h2>
          <div className="w-full max-w-sm space-y-3">
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 pr-10 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Account Type</label>
              <select className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm text-text-primary focus:border-border-focus focus:outline-none">
                <option>LinkedIn Premium</option>
                <option>LinkedIn Basic</option>
                <option>Sales Navigator</option>
              </select>
            </div>
          </div>
          <button
            onClick={() => goTo(step + 1)}
            className="rounded-lg bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Done
          </button>
        </div>
      )}

      {/* Step 7 — Calendly-style date picker (static) */}
      {step === 7 && (
        <div className="flex flex-col items-center gap-4 py-4">
          <h2 className="text-xl font-semibold text-text-primary">Complete your onboarding</h2>
          <p className="text-sm text-text-secondary">Book a call to get started</p>
          <div className="w-full max-w-md rounded-lg border border-border p-4">
            {/* Static calendar grid */}
            <div className="mb-3 flex items-center justify-between">
              <button className="text-sm text-text-secondary hover:text-text-primary">←</button>
              <span className="text-sm font-medium text-text-primary">March 2026</span>
              <button className="text-sm text-text-secondary hover:text-text-primary">→</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                <div key={d} className="py-1 text-xs font-medium text-text-muted">{d}</div>
              ))}
              {/* Empty cells for offset (March 2026 starts on Sunday) */}
              {Array.from({ length: 6 }, (_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const isSelected = day === 18;
                const isPast = day < 18;
                return (
                  <button
                    key={day}
                    disabled={isPast}
                    className={`rounded-md py-1.5 text-xs transition-colors
                      ${isSelected ? 'bg-brand-600 font-medium text-white' : ''}
                      ${isPast ? 'text-text-muted' : ''}
                      ${!isSelected && !isPast ? 'text-text-primary hover:bg-surface-muted' : ''}
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            {/* Time slots */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM'].map((time) => (
                <button
                  key={time}
                  className="rounded-md border border-border px-2 py-1.5 text-xs text-text-primary transition-colors hover:border-brand-600 hover:text-brand-600"
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </OnboardingCard>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-text-muted">Loading...</div>}>
      <OnboardingInner />
    </Suspense>
  );
}
