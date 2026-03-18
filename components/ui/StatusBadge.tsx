'use client';

const styles: Record<string, string> = {
  active:    'bg-[#DCFCE7] text-[#15803D]',
  paused:    'bg-[#FEF9C3] text-[#A16207]',
  scheduled: 'bg-[#FEF9C3] text-[#A16207]',
  draft:     'bg-[#F3F4F6] text-[#6B7280]',
  error:     'bg-[#FEE2E2] text-[#DC2626]',
};

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] || styles.draft}`}>
      {label}
    </span>
  );
}
