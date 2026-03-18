import { TagBadge, type TagKey } from './TagBadge';

interface InboxRowProps {
  id: string;
  type: 'message' | 'comment' | 'followup';
  from: { name: string; title: string; company: string; avatar: string };
  snippet: string;
  time: string;
  unread: boolean;
  tag: TagKey;
  followUp: boolean;
  followUpDate: string | null;
  selected: boolean;
  stage: 1 | 2 | 3;
  onClick: () => void;
}

const typePills = {
  message:  { label: 'Message',   className: 'bg-blue-50 text-blue-700' },
  comment:  { label: 'Comment',   className: 'bg-purple-50 text-purple-700' },
  followup: { label: 'Follow-up', className: 'bg-amber-50 text-amber-700' },
};

// Map tag key to avatar tint colours
const avatarTints: Record<TagKey, { bg: string; text: string }> = {
  hot:           { bg: '#FEF9C3', text: '#A16207' },
  positiveYet:   { bg: '#DCFCE7', text: '#15803D' },
  positiveWrong: { bg: '#EDE9FE', text: '#6D28D9' },
  cold:          { bg: '#FEE2E2', text: '#DC2626' },
  neutral:       { bg: '#F3F4F6', text: '#6B7280' },
  untagged:      { bg: '#DBEAFE', text: '#1E40AF' },
};

export function InboxRow({ type, from, snippet, time, unread, tag, followUp, followUpDate, selected, stage, onClick }: InboxRowProps) {
  const pill = typePills[type];
  const isDueToday = followUp && followUpDate !== null;
  const tint = avatarTints[tag];

  return (
    <button
      onClick={onClick}
      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
        selected
          ? 'border-l-2 border-l-brand-600 bg-[#EFF6FF]'
          : isDueToday
          ? 'border-l-2 border-l-amber-400 hover:bg-[#F9FAFB]'
          : 'border-l-2 border-l-transparent hover:bg-[#F9FAFB]'
      }`}
    >
      {/* Avatar — tinted to match tag */}
      <div
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs font-medium"
        style={{ backgroundColor: tint.bg, color: tint.text }}
      >
        {from.avatar}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-sm font-medium text-text-primary">{from.name}</span>
            <span className="hidden truncate text-xs text-text-secondary sm:inline">
              · {from.title} · {from.company}
            </span>
          </div>
          <TagBadge tag={tag} showAi={stage === 1} />
        </div>

        <p className="mt-0.5 truncate text-[13px] text-text-secondary">{snippet}</p>

        <div className="mt-1 flex items-center justify-between">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${pill.className}`}>
            {pill.label}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted">{time}</span>
            {unread && <div className="h-2 w-2 rounded-full bg-brand-600" />}
          </div>
        </div>
      </div>
    </button>
  );
}
