'use client';

import { Bell, ChevronDown } from 'lucide-react';

interface TopBarProps {
  title: string;
}

export function TopBar({ title }: TopBarProps) {
  return (
    <header className="flex h-12 items-center justify-between border-b border-border bg-white px-6">
      <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="rounded-md p-1.5 text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary">
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white">
            OH
          </div>
          <ChevronDown size={14} className="text-text-muted" />
        </div>
      </div>
    </header>
  );
}
