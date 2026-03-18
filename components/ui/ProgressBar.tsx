interface ProgressBarProps {
  value: number;
  max: number;
}

export function ProgressBar({ value, max }: ProgressBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="h-1.5 w-full rounded-full bg-[#E0E7FF]">
      <div
        className="h-1.5 rounded-full bg-[#2563EB] transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
