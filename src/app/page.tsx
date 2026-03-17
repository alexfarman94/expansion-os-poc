import { accounts } from '@/data/accounts';
import AccountTable from '@/components/AccountTable';

export default function AccountListPage() {
  const t1 = accounts.filter((a) => a.tier === 1).length;
  const t2 = accounts.filter((a) => a.tier === 2).length;
  const avgScore = Math.round(accounts.reduce((s, a) => s + a.score, 0) / accounts.length);

  return (
    <div className="min-h-screen bg-sf-gray">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-sf-gray-border px-6 py-2">
        <nav className="text-xs text-sf-gray-dark">
          <span className="text-sf-blue cursor-pointer hover:underline">Expansion OS</span>
          <span className="mx-1">›</span>
          <span className="text-sf-text font-medium">Expansion Accounts</span>
        </nav>
      </div>

      {/* Page header */}
      <div className="bg-white border-b border-sf-gray-border px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-sf-text">Expansion Accounts</h1>
            <p className="text-xs text-sf-gray-dark mt-0.5">
              AI-prioritised account list based on readiness scoring and signal analysis
            </p>
          </div>
          {/* Summary stats */}
          <div className="flex items-center gap-6">
            <Stat label="Total Accounts" value={accounts.length} />
            <Stat label="Tier 1 Accounts" value={t1} color="text-sf-success" />
            <Stat label="Tier 2 Accounts" value={t2} color="text-sf-blue" />
            <Stat label="Avg. Readiness Score" value={avgScore} />
          </div>
        </div>
      </div>

      {/* Filters + Table */}
      <div className="px-6 py-4">
        {/* Einstein AI banner */}
        <div className="mb-4 bg-white border border-sf-blue/20 rounded p-3 flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-sf-blue flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
          </div>
          <div>
            <div className="text-xs font-semibold text-sf-text">Expansion OS · AI Analysis</div>
            <div className="text-xs text-sf-gray-dark mt-0.5">
              Accounts are ranked by readiness score, calculated from growth, engagement, product usage, timing, and intent signals.
              Tier 1 accounts represent the highest-confidence expansion opportunities for this period.
            </div>
          </div>
        </div>

        <AccountTable accounts={accounts} />
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="text-center">
      <div className={`text-xl font-bold ${color ?? 'text-sf-text'}`}>{value}</div>
      <div className="text-xs text-sf-gray-dark">{label}</div>
    </div>
  );
}
