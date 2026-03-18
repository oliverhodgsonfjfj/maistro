'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { CampaignWizard } from '@/components/onboarding/CampaignWizard';
import { TagPill } from '@/components/ui/TagPill';
import { suggestedMessages } from '@/lib/mock-data';

const steps = ['Filter', 'Personalise', 'Pick Message', 'Build', 'Review'];

const locations = ['United States', 'Canada', 'United Kingdom', 'Australia'];
const roles = ['CEO', 'CTO', 'VP Marketing', 'Head of Growth'];
const industries = ['SaaS', 'E-commerce', 'FinTech', 'Healthcare'];
const companies = ['Series A+', '50-200 employees', '200-1000 employees'];

function MailshotCreateInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentStep = Number(searchParams.get('step') || 1);

  const [activeTags, setActiveTags] = useState<Record<string, boolean>>({});
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [personalisation, setPersonalisation] = useState('');
  const [url, setUrl] = useState('');
  const [extraInfo, setExtraInfo] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [followUps, setFollowUps] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) => ({ ...prev, [tag]: !prev[tag] }));
  };

  const handleStepChange = (step: number) => {
    router.push(`/mailshot/create?step=${step}`);
  };

  return (
    <CampaignWizard steps={steps} currentStep={currentStep} onStepChange={handleStepChange}>
      {currentStep === 1 && (
        <div className="space-y-6">
          <h3 className="text-md font-semibold text-text-primary">Filter Connections</h3>
          <div>
            <p className="mb-2 text-sm text-text-secondary">Location</p>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <TagPill key={loc} label={loc} active={!!activeTags[loc]} onClick={() => toggleTag(loc)} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm text-text-secondary">Role</p>
            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <TagPill key={r} label={r} active={!!activeTags[r]} onClick={() => toggleTag(r)} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm text-text-secondary">Industry</p>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <TagPill key={ind} label={ind} active={!!activeTags[ind]} onClick={() => toggleTag(ind)} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm text-text-secondary">Company Size</p>
            <div className="flex flex-wrap gap-2">
              {companies.map((c) => (
                <TagPill key={c} label={c} active={!!activeTags[c]} onClick={() => toggleTag(c)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-text-primary">Personalise</h3>
          <div>
            <label className="mb-1.5 block text-sm text-text-secondary">What do you want to send?</label>
            <textarea
              value={personalisation}
              onChange={(e) => setPersonalisation(e.target.value)}
              className="h-24 w-full rounded-lg border border-border bg-surface-input p-3 text-sm focus:border-border-focus focus:outline-none"
              placeholder="Describe your offer or message..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-text-secondary">URL (optional)</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm focus:border-border-focus focus:outline-none"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-text-secondary">Extra info</label>
            <textarea
              value={extraInfo}
              onChange={(e) => setExtraInfo(e.target.value)}
              className="h-24 w-full rounded-lg border border-border bg-surface-input p-3 text-sm focus:border-border-focus focus:outline-none"
              placeholder="Any additional context..."
            />
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-text-primary">Pick a Message</h3>
          <div className="grid grid-cols-3 gap-3">
            {suggestedMessages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => {
                  setSelectedMessage(msg.id);
                  setMessageBody(msg.body);
                }}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  selectedMessage === msg.id
                    ? 'border-[1.5px] border-brand-600 bg-brand-50'
                    : 'border-border hover:border-gray-300'
                }`}
              >
                <p className="text-sm font-medium text-text-primary">{msg.title}</p>
                <p className="mt-2 text-xs text-text-secondary line-clamp-4">{msg.body}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 4 && (
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-text-primary">Build Campaign</h3>
          <div>
            <label className="mb-1.5 block text-sm text-text-secondary">Initial Message</label>
            <textarea
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              className="h-32 w-full rounded-lg border border-border bg-surface-input p-3 text-sm focus:border-border-focus focus:outline-none"
            />
          </div>
          {followUps.map((fu, i) => (
            <div key={i}>
              <label className="mb-1.5 block text-sm text-text-secondary">Follow-up {i + 1}</label>
              <textarea
                value={fu}
                onChange={(e) => {
                  const updated = [...followUps];
                  updated[i] = e.target.value;
                  setFollowUps(updated);
                }}
                className="h-24 w-full rounded-lg border border-border bg-surface-input p-3 text-sm focus:border-border-focus focus:outline-none"
              />
            </div>
          ))}
          <button
            onClick={() => setFollowUps([...followUps, ''])}
            className="text-sm text-brand-600 hover:underline"
          >
            + Add follow-up
          </button>
        </div>
      )}

      {currentStep === 5 && (
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-text-primary">Review Campaign</h3>
          <div className="rounded-lg border border-border p-4">
            <p className="mb-2 text-sm font-medium text-text-secondary">Target Filters:</p>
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
          <div className="rounded-lg border border-border p-4">
            <p className="mb-2 text-sm font-medium text-text-secondary">Message:</p>
            <p className="text-sm text-text-primary whitespace-pre-wrap">{messageBody || 'No message set'}</p>
          </div>
          {followUps.length > 0 && (
            <div className="rounded-lg border border-border p-4">
              <p className="mb-2 text-sm font-medium text-text-secondary">Follow-ups: {followUps.length}</p>
            </div>
          )}
        </div>
      )}
    </CampaignWizard>
  );
}

export default function MailshotCreatePage() {
  return (
    <Suspense fallback={<div className="p-6 text-text-muted">Loading...</div>}>
      <MailshotCreateInner />
    </Suspense>
  );
}
