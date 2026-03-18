'use client';

import { useState } from 'react';
import { Check, CreditCard } from 'lucide-react';

type Plan = 'monthly' | 'yearly';
type Extra = 'spark' | 'send' | 'sustain' | null;

const features = [
  'Post creator',
  'Network Builder',
  'Mailshot',
  'Pod',
  'Community',
  '24/7 Support',
];

const extras = [
  { id: 'spark' as const,   name: 'Spark',   price: 250, desc: 'Advanced analytics & insights' },
  { id: 'send' as const,    name: 'Send',    price: 200, desc: 'Bulk messaging automation' },
  { id: 'sustain' as const, name: 'Sustain', price: 200, desc: 'Ongoing engagement tools' },
];

export default function PricingPage() {
  const [plan, setPlan] = useState<Plan>('monthly');
  const [activeExtra, setActiveExtra] = useState<Extra>(null);
  const [payTab, setPayTab] = useState<'card' | 'google' | 'bank'>('card');

  const baseCost = plan === 'monthly' ? 350 : 1600;
  const extraCost = activeExtra ? extras.find((e) => e.id === activeExtra)?.price || 0 : 0;
  const total = baseCost + extraCost;

  return (
    <div className="flex min-h-screen items-start justify-center bg-surface-page p-8">
      <div className="flex w-full max-w-4xl gap-6">
        {/* Left: Plan + Payment */}
        <div className="flex-[55] space-y-6">
          {/* Plan selection */}
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold text-text-primary">Choose your plan</h2>
            <div className="space-y-3">
              {[
                { id: 'monthly' as const, label: 'Monthly', price: '£350/mo' },
                { id: 'yearly' as const, label: 'Yearly', price: '£1,600/yr' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition-colors ${
                    plan === p.id
                      ? 'border-[1.5px] border-brand-600 bg-brand-50'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                      plan === p.id ? 'border-brand-600' : 'border-gray-300'
                    }`}>
                      {plan === p.id && <div className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
                    </div>
                    <span className="text-sm font-medium text-text-primary">{p.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">{p.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Payment form */}
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold text-text-primary">Pay with</h2>
            <div className="mb-4 flex gap-1 rounded-lg border border-border p-0.5">
              {[
                { id: 'card' as const, label: 'Card' },
                { id: 'google' as const, label: 'Google Pay' },
                { id: 'bank' as const, label: 'US Bank Account' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPayTab(tab.id)}
                  className={`flex-1 rounded-md py-2 text-xs font-medium transition-colors ${
                    payTab === tab.id
                      ? 'bg-brand-600 text-white'
                      : 'text-text-secondary hover:bg-surface-muted'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {payTab === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm text-text-secondary">Card number</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 pr-16 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                    />
                    <div className="absolute right-3 top-1/2 flex -translate-y-1/2 gap-1">
                      <CreditCard size={16} className="text-text-muted" />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="mb-1 block text-sm text-text-secondary">MM/YY</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="mb-1 block text-sm text-text-secondary">CVC</label>
                    <input
                      type="text"
                      placeholder="CVC"
                      className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-xs text-text-secondary">Save this card for future payments</span>
                </label>
              </div>
            )}

            {payTab === 'google' && (
              <div className="flex flex-col items-center gap-3 py-8">
                <p className="text-sm text-text-secondary">Click below to pay with Google Pay</p>
                <button className="rounded-lg bg-gray-900 px-8 py-3 text-sm font-medium text-white">
                  Google Pay
                </button>
              </div>
            )}

            {payTab === 'bank' && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm text-text-secondary">Routing number</label>
                  <input
                    type="text"
                    placeholder="110000000"
                    className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-text-secondary">Account number</label>
                  <input
                    type="text"
                    placeholder="000123456789"
                    className="w-full rounded-lg border border-border bg-surface-input px-3 py-2 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Plan details */}
        <div className="flex-[45]">
          <div className="card sticky top-8 p-6">
            {/* Product image placeholder */}
            <div className="mb-4 h-32 w-full rounded-lg bg-brand-100" />
            <h3 className="text-lg font-semibold text-text-primary">mAIstro Pro</h3>
            <p className="mb-4 text-sm text-text-secondary">
              {plan === 'monthly' ? '£350/month' : '£1,600/year'} — billed {plan === 'monthly' ? 'monthly' : 'annually'}
            </p>

            {/* Features */}
            <div className="mb-6 space-y-2">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <Check size={14} className="text-status-active-text" />
                  <span className="text-sm text-text-primary">{f}</span>
                </div>
              ))}
            </div>

            {/* Optional extras */}
            <div className="mb-6 space-y-2">
              <p className="text-sm font-medium text-text-secondary">Optional extras</p>
              {extras.map((extra) => (
                <button
                  key={extra.id}
                  onClick={() => setActiveExtra(activeExtra === extra.id ? null : extra.id)}
                  className={`flex w-full items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                    activeExtra === extra.id
                      ? 'border-[1.5px] border-brand-600 bg-brand-50'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                      activeExtra === extra.id ? 'border-brand-600' : 'border-gray-300'
                    }`}>
                      {activeExtra === extra.id && <div className="h-2 w-2 rounded-full bg-brand-600" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{extra.name}</p>
                      <p className="text-xs text-text-muted">{extra.desc}</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-text-primary">£{extra.price}/mo</span>
                </button>
              ))}
            </div>

            {/* Total */}
            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span className="text-md font-semibold text-text-primary">Total due today</span>
                <span className="text-xl font-bold text-text-primary">£{total.toLocaleString()}</span>
              </div>
            </div>

            <button className="mt-4 w-full rounded-lg bg-brand-600 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
