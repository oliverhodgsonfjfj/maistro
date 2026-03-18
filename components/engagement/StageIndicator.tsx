interface StageIndicatorProps {
  stage: 1 | 2 | 3;
  trainingProgress: { complete: number; total: number };
  acceptRate: number;
  onSwitchStage: () => void;
}

const stageMeta = [
  { label: 'Training', color: 'bg-blue-100 text-blue-700' },
  { label: 'AI Suggestions', color: 'bg-amber-100 text-amber-700' },
  { label: 'Autopilot', color: 'bg-green-100 text-green-700' },
];

export function StageIndicator({ stage, trainingProgress, acceptRate, onSwitchStage }: StageIndicatorProps) {
  const meta = stageMeta[stage - 1];
  const pct = stage === 1
    ? (trainingProgress.complete / trainingProgress.total) * 100
    : stage === 2
    ? acceptRate
    : 100;

  return (
    <div className="card relative mb-4 p-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-text-primary">Stage {stage}:</span>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.color}`}>
          {meta.label}
        </span>

        {/* Stage dots */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`h-2.5 w-2.5 rounded-full ${
                  s <= stage ? 'bg-brand-600' : 'border border-gray-300 bg-white'
                }`}
              />
              {s < 3 && <div className="h-px w-10 bg-gray-200" />}
            </div>
          ))}
        </div>

        {/* Inline stats */}
        {stage === 1 && (
          <>
            <span className="ml-2 text-xs font-medium text-text-secondary">
              {trainingProgress.complete} / {trainingProgress.total} replies
            </span>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[#E0E7FF]">
              <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${pct}%` }} />
            </div>
          </>
        )}
        {stage === 2 && (
          <span className="ml-2 text-xs font-medium text-text-secondary">{acceptRate}% accept rate</span>
        )}
        {stage === 3 && (
          <span className="ml-2 text-xs font-medium text-green-600">Autopilot enabled</span>
        )}

        <div className="flex-1" />
        <button
          onClick={onSwitchStage}
          className="text-xs text-text-muted hover:text-text-secondary"
        >
          Switch stage
        </button>
      </div>

      {stage === 2 && acceptRate >= 90 && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
          <span className="text-sm text-green-800">You&apos;re ready for Autopilot</span>
          <button
            onClick={onSwitchStage}
            className="rounded-md bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-700"
          >
            Enable
          </button>
        </div>
      )}
    </div>
  );
}
