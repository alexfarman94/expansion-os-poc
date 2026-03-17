import { ScoreComponents } from '@/types';

interface Props {
  components: ScoreComponents;
}

const BARS = [
  { key: 'growth',       label: 'Growth',         max: 20, color: 'bg-emerald-500' },
  { key: 'engagement',   label: 'Engagement',      max: 20, color: 'bg-sf-blue'     },
  { key: 'productUsage', label: 'Product Usage',   max: 20, color: 'bg-purple-500'  },
  { key: 'timing',       label: 'Timing',          max: 20, color: 'bg-orange-400'  },
  { key: 'intent',       label: 'Intent Signals',  max: 20, color: 'bg-teal-500'    },
] as const;

export default function ScoreBreakdown({ components }: Props) {
  return (
    <div className="sf-card overflow-hidden">
      <div className="sf-section-title">Score Breakdown</div>
      <div className="p-4 space-y-4">
        {BARS.map(({ key, label, max, color }) => {
          const val = components[key];
          const pct = (val / max) * 100;
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-sf-text-mid font-medium">{label}</span>
                <span className="text-xs font-bold text-sf-text">{val}<span className="text-sf-gray-dark font-normal">/{max}</span></span>
              </div>
              <div className="h-2 bg-sf-gray-mid rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${color} transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}

        {/* Risk deduction */}
        {components.riskDeduction > 0 && (
          <div className="pt-2 border-t border-sf-gray-border">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-sf-danger font-medium">Risk Deduction</span>
              <span className="text-xs font-bold text-sf-danger">−{components.riskDeduction}</span>
            </div>
            <div className="h-2 bg-sf-gray-mid rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-sf-danger transition-all duration-500"
                style={{ width: `${(components.riskDeduction / 20) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Total */}
        <div className="pt-3 border-t border-sf-gray-border flex justify-between items-center">
          <span className="text-xs font-bold text-sf-text uppercase tracking-wide">Total Score</span>
          <span className="text-lg font-bold text-sf-text">{components.total}<span className="text-xs text-sf-gray-dark font-normal">/100</span></span>
        </div>
      </div>
    </div>
  );
}
