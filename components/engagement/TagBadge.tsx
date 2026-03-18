const tags = {
  hot:         { label: 'Hot',          bg: '#FEF9C3', text: '#A16207' },
  positiveYet: { label: 'Positive',     bg: '#DCFCE7', text: '#15803D' },
  positiveWrong: { label: 'Wrong person', bg: '#EDE9FE', text: '#6D28D9' },
  cold:        { label: 'Cold',         bg: '#FEE2E2', text: '#DC2626' },
  neutral:     { label: 'Neutral',      bg: '#F3F4F6', text: '#6B7280' },
  untagged:    { label: 'Untagged',     bg: '#F3F4F6', text: '#9CA3AF' },
} as const;

export type TagKey = keyof typeof tags;

export function TagBadge({ tag, showAi = false }: { tag: TagKey; showAi?: boolean }) {
  const t = tags[tag];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
      style={{ backgroundColor: t.bg, color: t.text }}
    >
      {showAi && <span className="text-[10px]">✨</span>}
      {t.label}
    </span>
  );
}

export const tagKeys = Object.keys(tags) as TagKey[];
export { tags };
