'use client';

import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface StatCardProps {
  label: string;
  metric: number;
  period?: string;
  sparklineData?: number[];
  highlightColor?: 'blue';
}

export function StatCard({ label, metric, period = 'Past 30 days', sparklineData, highlightColor }: StatCardProps) {
  const bgClass = highlightColor === 'blue' ? 'bg-[#DBEAFE]' : 'bg-[#F3F4F6]';
  const textClass = highlightColor === 'blue' ? 'text-brand-600' : 'text-text-primary';
  const chartData = sparklineData?.map((v) => ({ v }));

  return (
    <div className={`card flex flex-col gap-2 p-4 ${bgClass}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">{label}</span>
        <button className="text-xs text-text-muted hover:text-text-secondary transition-colors">
          {period} ↓
        </button>
      </div>
      <span className={`text-stat ${textClass}`}>{metric.toLocaleString()}</span>
      {chartData && chartData.length > 0 && (
        <div className="h-8">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={highlightColor === 'blue' ? '#2563EB' : '#9CA3AF'}
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
