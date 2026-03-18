import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { tagKeys, type TagKey } from './TagBadge';

interface ActionsBarProps {
  followUp: boolean;
  tag: TagKey;
  onFollowUpChange: (val: boolean) => void;
  onTagChange: (tag: TagKey) => void;
  onPrev: () => void;
  onNext: () => void;
  onArchive: () => void;
}

export function ActionsBar({ followUp, tag, onFollowUpChange, onTagChange, onPrev, onNext, onArchive }: ActionsBarProps) {
  return (
    <div className="flex flex-shrink-0 items-center gap-4 border-t border-border px-4 py-3">
      {/* Follow-up toggle */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-text-secondary">Follow-up:</span>
        <div className="flex overflow-hidden rounded-full border border-border">
          <button
            onClick={() => onFollowUpChange(true)}
            className={`px-3 py-1 text-xs font-medium transition-colors ${
              followUp ? 'bg-brand-600 text-white' : 'text-text-secondary hover:bg-surface-muted'
            }`}
          >
            Yes
          </button>
          <button
            onClick={() => onFollowUpChange(false)}
            className={`px-3 py-1 text-xs font-medium transition-colors ${
              !followUp ? 'bg-gray-200 text-text-primary' : 'text-text-secondary hover:bg-surface-muted'
            }`}
          >
            No
          </button>
        </div>
      </div>

      {/* Follow-up date */}
      {followUp && (
        <div className="relative">
          <select className="appearance-none rounded-lg border border-border bg-white py-1 pl-2 pr-6 text-xs text-text-secondary focus:border-border-focus focus:outline-none">
            <option>Tomorrow</option>
            <option>3 days</option>
            <option>1 week</option>
            <option>2 weeks</option>
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-text-muted" />
        </div>
      )}

      {/* Tag */}
      <div className="relative">
        <select
          value={tag}
          onChange={(e) => onTagChange(e.target.value as TagKey)}
          className="appearance-none rounded-lg border border-border bg-white py-1 pl-2 pr-6 text-xs text-text-secondary focus:border-border-focus focus:outline-none"
        >
          {tagKeys.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        <ChevronDown size={12} className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-text-muted" />
      </div>

      <div className="flex-1" />

      {/* Navigation */}
      <button onClick={onPrev} className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary">
        <ChevronLeft size={14} /> Prev
      </button>
      <button onClick={onNext} className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary">
        Next <ChevronRight size={14} />
      </button>
      <button
        onClick={onArchive}
        className="rounded-md border border-border px-3 py-1 text-xs font-medium text-text-secondary hover:bg-surface-muted"
      >
        Archive
      </button>
    </div>
  );
}
