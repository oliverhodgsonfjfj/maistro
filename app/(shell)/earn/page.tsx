'use client';

import { Copy } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { StatCard } from '@/components/ui/StatCard';
import { referrals } from '@/lib/mock-data';

export default function EarnPage() {
  const totalEarnings = referrals.reduce((sum, r) => sum + r.earnings, 0);
  const activeReferrals = referrals.filter((r) => r.status === 'active').length;

  return (
    <div className="flex flex-col gap-8">
      {/* Referral link */}
      <section data-tour="earn-referral">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Your Referral Link</h2>
        <div className="card flex items-center gap-3 p-4">
          <input
            readOnly
            value="https://maistro.ai/ref/ollie-hodgson"
            className="flex-1 rounded-lg border border-border bg-surface-muted px-3 py-2 text-sm text-text-primary"
          />
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
            <Copy size={14} />
            Copy
          </button>
        </div>
      </section>

      {/* Earnings summary */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Earnings Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Earnings" metric={totalEarnings} highlightColor="blue" />
          <StatCard label="Active Referrals" metric={activeReferrals} />
          <StatCard label="Total Referrals" metric={referrals.length} />
        </div>
      </section>

      {/* Referral table */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Referrals</h2>
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-muted">
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Date Joined</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((r) => (
                <tr key={r.id} className="border-b border-border transition-colors hover:bg-[#EFF6FF]">
                  <td className="px-4 py-3 text-sm font-medium text-text-primary">{r.name}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{r.dateJoined}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                  <td className="px-4 py-3 text-sm text-text-primary">£{r.earnings.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
