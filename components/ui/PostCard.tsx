'use client';

import { StatusBadge } from './StatusBadge';

interface PostCardProps {
  thumbnail?: boolean;
  text: string;
  status: string;
  actions?: { label: string; onClick: () => void }[];
  compact?: boolean;
}

export function PostCard({ text, status, actions, compact }: PostCardProps) {
  return (
    <div className="card flex flex-col overflow-hidden">
      {/* Thumbnail placeholder */}
      <div className={`bg-brand-100 ${compact ? 'h-20' : 'aspect-video'} w-full`} />
      <div className="flex flex-col gap-2 p-3">
        <p className="text-sm text-text-primary line-clamp-2">{text}</p>
        <StatusBadge status={status} />
        {actions && actions.length > 0 && (
          <div className="flex gap-2 pt-1">
            {actions.map((a) => (
              <button
                key={a.label}
                onClick={a.onClick}
                className="text-xs text-text-secondary hover:text-text-primary transition-colors"
              >
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
