'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { CampaignWizard } from '@/components/onboarding/CampaignWizard';
import { TagPill } from '@/components/ui/TagPill';
import { suggestedMessages } from '@/lib/mock-data';

const steps = ['Location', 'Industry', 'Sequence', 'Confirm', 'Launch'];

const locations = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France'];
const roles = ['CEO', 'CTO', 'VP Marketing', 'Head of Growth', 'Director of Sales', 'Founder'];
const industries = ['SaaS', 'E-commerce', 'FinTech', 'Healthcare', 'Education', 'Agency'];
const companies = ['Series A+', 'Series B+', '50-200 employees', '200-1000 employees', '1000+ employees'];

function NetworkBuilderCreateInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentStep = Number(searchParams.get('step') || 1);

  const [activeTags, setActiveTags] = useState<Record<string, boolean>>({});
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [connectionRequest, setConnectionRequest] = useState(
    "Hi {firstName}, I came across your profile and was impressed by your work at {company}. I'd love to connect!"
  );
  const [waitDays, setWaitDays] = useState('3');

  const toggleTag = (tag: string) => {
    setActiveTags((prev) => ({ ...prev, [tag]: !prev[tag] }));
  };

  const handleStepChange = (step: number) => {
    router.push(`/network-builder/create?step=${step}`);
  };

  return (
    <CampaignWizard steps={steps} currentStep={currentStep} onStepChange={handleStepChange}>
      {currentStep === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Location</h3>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <TagPill key={loc} label={loc} active={!!activeTags[loc]} onClick={() => toggleTag(loc)} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Role</h3>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <TagPill key={role} label={role} active={!!activeTags[role]} onClick={() => toggleTag(role)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Industry</h3>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <TagPill key={ind} label={ind} active={!!activeTags[ind]} onClick={() => toggleTag(ind)} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Company Size</h3>
            <div className="flex flex-wrap gap-2">
              {companies.map((comp) => (
                <TagPill key={comp} label={comp} active={!!activeTags[comp]} onClick={() => toggleTag(comp)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Connection Request</h3>
            <textarea
              value={connectionRequest}
              onChange={(e) => setConnectionRequest(e.target.value)}
              className="h-32 w-full rounded-lg border border-border bg-surface-input p-3 text-sm text-text-primary focus:border-border-focus focus:outline-none"
            />
          </div>
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Wait (days)</h3>
            <input
              type="number"
              value={waitDays}
              onChange={(e) => setWaitDays(e.target.value)}
              className="w-20 rounded-lg border border-border bg-surface-input px-3 py-2 text-sm text-text-primary focus:border-border-focus focus:outline-none"
            />
          </div>
          <div>
            <h3 className="mb-3 text-md font-semibold text-text-primary">Suggested Intros</h3>
            <div className="grid grid-cols-3 gap-3">
              {suggestedMessages.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => {
                    setSelectedMessage(msg.id);
                    setConnectionRequest(msg.body);
                  }}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    selectedMessage === msg.id
                      ? 'border-[1.5px] border-brand-600 bg-brand-50'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  <p className="text-sm font-medium text-text-primary">{msg.title}</p>
                  <p className="mt-1 text-xs text-text-secondary line-clamp-3">{msg.body}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentStep === 4 && (
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-text-primary">Review Your Sequence</h3>
          <div className="rounded-lg border border-border p-4">
            <p className="mb-2 text-sm font-medium text-text-secondary">Connection Request:</p>
            <p className="text-sm text-text-primary">{connectionRequest}</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="mb-2 text-sm font-medium text-text-secondary">Wait Period:</p>
            <p className="text-sm text-text-primary">{waitDays} days</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="mb-2 text-sm font-medium text-text-secondary">Active Filters:</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(activeTags)
                .filter(([, v]) => v)
                .map(([tag]) => (
                  <span key={tag} className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-600">
                    {tag}
                  </span>
                ))}
              {Object.values(activeTags).filter(Boolean).length === 0 && (
                <span className="text-sm text-text-muted">No filters selected</span>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStep === 5 && (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-active-bg">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#15803D" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-text-primary">Ready to Launch!</h3>
          <p className="max-w-sm text-sm text-text-secondary">
            Your campaign is configured and ready to go. Click Launch to start connecting with your target audience.
          </p>
        </div>
      )}
    </CampaignWizard>
  );
}

export default function NetworkBuilderCreatePage() {
  return (
    <Suspense fallback={<div className="p-6 text-text-muted">Loading...</div>}>
      <NetworkBuilderCreateInner />
    </Suspense>
  );
}
