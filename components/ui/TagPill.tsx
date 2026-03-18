'use client';

interface TagPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function TagPill({ label, active, onClick }: TagPillProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors
        ${active
          ? 'bg-brand-600 text-white'
          : 'bg-surface-muted text-text-secondary hover:bg-gray-200'
        }`}
    >
      {label}
    </button>
  );
}
