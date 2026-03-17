'use client';

interface Props {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

function scoreColor(score: number): string {
  if (score >= 80) return '#2E844A';
  if (score >= 60) return '#0176D3';
  if (score >= 40) return '#DD7A01';
  return '#BA0517';
}

export default function ScoreRing({ score, size = 'md' }: Props) {
  const dims = { sm: 40, md: 52, lg: 68 };
  const fSize = { sm: 'text-xs', md: 'text-sm', lg: 'text-lg' };
  const d = dims[size];
  const radius = (d - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: d, height: d }}>
      <svg width={d} height={d} className="rotate-[-90deg]">
        <circle
          cx={d / 2}
          cy={d / 2}
          r={radius}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth={5}
        />
        <circle
          cx={d / 2}
          cy={d / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`absolute font-bold ${fSize[size]}`}
        style={{ color }}
      >
        {score}
      </span>
    </div>
  );
}
