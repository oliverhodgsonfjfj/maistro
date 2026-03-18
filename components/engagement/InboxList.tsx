import { Search, ChevronDown } from 'lucide-react';
import { InboxRow } from './InboxRow';
import type { TagKey } from './TagBadge';

export type FilterType = 'all' | 'unread' | 'followup' | 'hot';
export type TypeFilter = 'all' | 'message' | 'comment' | 'followup';

interface Message {
  id: string;
  type: 'message' | 'comment' | 'followup';
  from: { name: string; title: string; company: string; avatar: string };
  snippet: string;
  time: string;
  unread: boolean;
  tag: TagKey;
  followUp: boolean;
  followUpDate: string | null;
}

interface InboxListProps {
  messages: Message[];
  selectedId: string | null;
  stage: 1 | 2 | 3;
  filter: FilterType;
  typeFilter: TypeFilter;
  search: string;
  onSelect: (id: string) => void;
  onFilterChange: (f: FilterType) => void;
  onTypeFilterChange: (f: TypeFilter) => void;
  onSearchChange: (s: string) => void;
}

export function InboxList({
  messages, selectedId, stage, filter, typeFilter, search,
  onSelect, onFilterChange, onTypeFilterChange, onSearchChange,
}: InboxListProps) {
  // Filter messages
  let filtered = messages.filter((m) => {
    if (search) {
      const q = search.toLowerCase();
      if (
        !m.from.name.toLowerCase().includes(q) &&
        !m.from.company.toLowerCase().includes(q) &&
        !m.snippet.toLowerCase().includes(q)
      ) return false;
    }
    if (filter === 'unread' && !m.unread) return false;
    if (filter === 'followup' && !m.followUp) return false;
    if (filter === 'hot' && m.tag !== 'hot') return false;
    if (typeFilter !== 'all' && m.type !== typeFilter) return false;
    return true;
  });

  // Sort: follow-ups due today pinned, then unread, then read newest first
  filtered = [...filtered].sort((a, b) => {
    const aDue = a.followUp && a.followUpDate !== null ? 1 : 0;
    const bDue = b.followUp && b.followUpDate !== null ? 1 : 0;
    if (aDue !== bDue) return bDue - aDue;
    if (a.unread !== b.unread) return a.unread ? -1 : 1;
    return 0;
  });

  return (
    <div className="flex h-full w-[420px] flex-shrink-0 flex-col border-r" style={{ borderColor: '#E5E7EB' }}>
      {/* Toolbar */}
      <div className="flex items-center gap-2 border-b border-border p-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-border bg-surface-input py-1.5 pl-8 pr-3 text-sm placeholder:text-text-muted focus:border-border-focus focus:outline-none"
          />
        </div>

        <div className="relative">
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value as FilterType)}
            className="appearance-none rounded-lg border border-border bg-white py-1.5 pl-3 pr-7 text-xs text-text-secondary focus:border-border-focus focus:outline-none"
          >
            <option value="all">All</option>
            <option value="unread">Unread</option>
            <option value="followup">Follow-up due</option>
            <option value="hot">Hot leads</option>
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-text-muted" />
        </div>

        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value as TypeFilter)}
            className="appearance-none rounded-lg border border-border bg-white py-1.5 pl-3 pr-7 text-xs text-text-secondary focus:border-border-focus focus:outline-none"
          >
            <option value="all">All</option>
            <option value="message">Messages</option>
            <option value="comment">Comments</option>
            <option value="followup">Follow-ups</option>
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-text-muted" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 && (
          <div className="flex items-center justify-center py-12 text-sm text-text-muted">
            No messages found
          </div>
        )}
        {filtered.map((m) => (
          <InboxRow
            key={m.id}
            {...m}
            selected={selectedId === m.id}
            stage={stage}
            onClick={() => onSelect(m.id)}
          />
        ))}
      </div>
    </div>
  );
}
