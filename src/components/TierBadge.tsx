import { Tier } from '@/types';

const CONFIG: Record<Tier, { label: string; bg: string; text: string; border: string }> = {
  1: { label: 'Tier 1', bg: 'bg-sf-success-bg', text: 'text-sf-success', border: 'border-sf-success' },
  2: { label: 'Tier 2', bg: 'bg-blue-50',       text: 'text-sf-blue',    border: 'border-sf-blue'    },
  3: { label: 'Tier 3', bg: 'bg-sf-warning-bg', text: 'text-sf-warning', border: 'border-sf-warning' },
  4: { label: 'Tier 4', bg: 'bg-sf-danger-bg',  text: 'text-sf-danger',  border: 'border-sf-danger'  },
};

export default function TierBadge({ tier }: { tier: Tier }) {
  const c = CONFIG[tier];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
      {c.label}
    </span>
  );
}
