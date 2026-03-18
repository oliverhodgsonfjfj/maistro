'use client';

import { useState } from 'react';

interface ReplyPanelProps {
  stage: 1 | 2 | 3;
  aiSentiment: string;
  onAccept: () => void;
}

const sentimentLabels: Record<string, string> = {
  positiveInterest: 'Positive Interest',
  problemRecognition: 'Problem Recognition',
  objection: 'Objection',
  notRelevant: 'Not Relevant',
  neutral: 'Neutral',
};

const optionA = "Thanks for sharing that. From what we've seen with similar teams, the challenge often isn't the strategy — it's the bandwidth to execute...";
const optionB = "That's a common one. Worth asking — is it more a resource problem or a prioritisation one?...";

export function ReplyPanel({ stage, aiSentiment, onAccept }: ReplyPanelProps) {
  const [replyText, setReplyText] = useState('');
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | null>(null);

  const handleUse = (text: string, option: 'a' | 'b') => {
    setReplyText(text);
    setSelectedOption(option);
  };

  const handleAccept = (option: 'a' | 'b') => {
    setReplyText(option === 'a' ? optionA : optionB);
    setSelectedOption(option);
    onAccept();
  };

  if (stage === 1) {
    return (
      <div className="flex-shrink-0 border-t border-border p-4">
        <p className="mb-2 text-sm font-medium text-text-primary">Write your reply</p>
        <textarea
          rows={4}
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Type reply..."
          className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
        />
        <div className="mt-2 flex items-center gap-2">
          <button className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
            Send reply
          </button>
          <div className="flex-1" />
          <button className="text-sm text-text-muted hover:text-text-secondary">
            Skip
          </button>
        </div>
      </div>
    );
  }

  if (stage === 2) {
    return (
      <div className="flex-shrink-0 border-t border-border p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">AI suggested reply</span>
          <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-text-secondary">
            {sentimentLabels[aiSentiment] || aiSentiment}
          </span>
        </div>

        {/* Side-by-side option cards */}
        <div className="mb-3 grid grid-cols-2 gap-3">
          <div
            className={`cursor-pointer rounded-lg border p-3 transition-colors ${
              selectedOption === 'a'
                ? 'border-[1.5px] border-brand-600 bg-[#EFF6FF]'
                : 'border-border hover:border-gray-300'
            }`}
            onClick={() => handleUse(optionA, 'a')}
          >
            <p className="mb-1.5 text-xs font-medium text-text-muted">Option A</p>
            <p className="text-sm text-text-primary">&ldquo;{optionA}&rdquo;</p>
          </div>
          <div
            className={`cursor-pointer rounded-lg border p-3 transition-colors ${
              selectedOption === 'b'
                ? 'border-[1.5px] border-brand-600 bg-[#EFF6FF]'
                : 'border-border hover:border-gray-300'
            }`}
            onClick={() => handleUse(optionB, 'b')}
          >
            <p className="mb-1.5 text-xs font-medium text-text-muted">Option B</p>
            <p className="text-sm text-text-primary">&ldquo;{optionB}&rdquo;</p>
          </div>
        </div>

        <p className="mb-2 text-xs text-text-muted">Or write your own:</p>
        <textarea
          rows={3}
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Type reply..."
          className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
        />
        <div className="mt-2 flex items-center gap-2">
          <button className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
            Send
          </button>
          <button
            onClick={() => handleAccept('a')}
            className="rounded-md border border-border px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-muted"
          >
            Accept A
          </button>
          <button
            onClick={() => handleAccept('b')}
            className="rounded-md border border-border px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-muted"
          >
            Accept B
          </button>
          <div className="flex-1" />
          <button className="text-sm text-text-muted hover:text-text-secondary">Skip</button>
        </div>
      </div>
    );
  }

  // Stage 3 — Autopilot
  return (
    <div className="flex-shrink-0 border-t border-border p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-sm font-medium text-text-primary">Autopilot active</span>
        <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">Auto</span>
      </div>
      <p className="mb-3 text-xs text-text-secondary">
        AI will reply automatically based on your preferences
      </p>
      <div className="rounded-lg border border-border p-3">
        <p className="mb-1 text-xs text-text-muted">Queued reply (sending in 2h):</p>
        <p className="text-sm text-text-primary">&ldquo;{optionA}&rdquo;</p>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-muted">
          Override &amp; edit
        </button>
        <button className="text-xs text-red-500 hover:text-red-600">Cancel this reply</button>
      </div>
    </div>
  );
}
