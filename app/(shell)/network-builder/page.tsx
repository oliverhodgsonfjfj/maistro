'use client';

import Link from 'next/link';
import { Plus, ShieldAlert } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { campaigns } from '@/lib/mock-data';

export default function NetworkBuilderPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">Your Campaigns</h2>
        <div className="flex items-center gap-2">
          <button
            data-tour="nb-blacklist"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-muted"
          >
            <ShieldAlert size={16} />
            Blacklist
          </button>
          <Link
            href="/network-builder/create?step=1"
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            <Plus size={16} />
            Create
          </Link>
        </div>
      </div>

      <div className="card overflow-hidden" data-tour="nb-campaigns">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-surface-muted">
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Campaign Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Messages Sent</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Accepted</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Replied</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary">Report</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id} className="border-b border-border transition-colors hover:bg-[#EFF6FF]">
                <td className="px-4 py-3 text-sm font-medium text-text-primary">{c.name}</td>
                <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-4 py-3 text-sm text-text-secondary">{c.date}</td>
                <td className="px-4 py-3 text-sm text-text-secondary">{c.sent.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-text-secondary">{c.accepted}</td>
                <td className="px-4 py-3 text-sm text-text-secondary">{c.replied}</td>
                <td className="px-4 py-3">
                  {c.report ? (
                    <button className="text-sm text-brand-600 hover:underline">View</button>
                  ) : (
                    <span className="text-sm text-text-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
