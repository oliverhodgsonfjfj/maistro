'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PenSquare,
  Network,
  Mail,
  MessageSquare,
  Users,
  MessageCircle,
  DollarSign,
  ArrowUpCircle,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard',       label: 'Dashboard',       icon: LayoutDashboard },
  { href: '/post-creator',    label: 'Post Creator',    icon: PenSquare },
  { href: '/network-builder', label: 'Network Builder', icon: Network },
  { href: '/mailshot',        label: 'Mailshot',        icon: Mail },
  { href: '/engagement',      label: 'Engagement',      icon: MessageSquare },
  { href: '/pod',             label: 'Pod',             icon: Users },
  { href: '/community',       label: 'Community',       icon: MessageCircle },
  { href: '/earn',            label: 'Earn',            icon: DollarSign },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[220px] flex-col border-r border-border bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-600">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4L8 2L14 4L8 6L2 4Z" fill="white" />
            <path d="M2 4V10L8 12V6L2 4Z" fill="white" fillOpacity="0.7" />
            <path d="M14 4V10L8 12V6L14 4Z" fill="white" fillOpacity="0.5" />
          </svg>
        </div>
        <span className="text-lg font-bold text-brand-600">mAIstro</span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-0.5 px-2 pt-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex h-9 items-center gap-2.5 rounded-md px-2 text-sm transition-colors
                ${isActive
                  ? 'bg-brand-50 font-medium text-brand-600'
                  : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary'
                }`}
            >
              <Icon size={16} className={isActive ? 'opacity-100' : 'opacity-60'} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade button */}
      <div className="p-3">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700">
          <ArrowUpCircle size={16} />
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
}
