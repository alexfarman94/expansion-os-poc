import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAccountById } from '@/data/accounts';
import ScoreRing from '@/components/ScoreRing';
import TierBadge from '@/components/TierBadge';
import ModuleTag from '@/components/ModuleTag';
import ScoreBreakdown from '@/components/ScoreBreakdown';
import SignalGrid from '@/components/SignalGrid';
import ActionPanel from '@/components/ActionPanel';

interface Props {
  params: { id: string };
}

export default function AccountDetailPage({ params }: Props) {
  const account = getAccountById(params.id);
  if (!account) notFound();

  const riskColors: Record<string, string> = {
    none:   'text-sf-success',
    low:    'text-yellow-600',
    medium: 'text-sf-warning',
    high:   'text-sf-danger',
  };

  return (
    <div className="min-h-screen bg-sf-gray">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-sf-gray-border px-6 py-2">
        <nav className="text-xs text-sf-gray-dark flex items-center gap-1">
          <Link href="/" className="text-sf-blue hover:underline">Expansion OS</Link>
          <span>›</span>
          <Link href="/" className="text-sf-blue hover:underline">Expansion Accounts</Link>
          <span>›</span>
          <span className="text-sf-text font-medium">{account.name}</span>
        </nav>
      </div>

      {/* Record Header — Salesforce Highlights Panel */}
      <div className="bg-white border-b border-sf-gray-border px-6 py-4">
        <div className="flex items-start gap-6">
          {/* Left: name + meta */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl font-bold text-sf-text">{account.name}</h1>
              <TierBadge tier={account.tier} />
            </div>
            <div className="text-xs text-sf-gray-dark">{account.industry}</div>
          </div>

          {/* Highlights */}
          <div className="flex items-center gap-8">
            {/* Score */}
            <div className="flex flex-col items-center gap-1">
              <ScoreRing score={account.score} size="lg" />
              <span className="text-xs text-sf-gray-dark">Readiness Score</span>
            </div>

            <HighlightField label="Primary Contact" value={`${account.primaryContact}`} sub={account.contactTitle} />
            <HighlightField label="ARR" value={`$${account.signals.arr.toLocaleString()}K`} />
            <HighlightField
              label="Employees"
              value={account.signals.employeeCount.toLocaleString()}
              sub={`+${account.signals.employeeGrowthPct}% YoY`}
              subColor={account.signals.employeeGrowthPct >= 20 ? 'text-sf-success' : undefined}
            />
            <HighlightField
              label="Renewal"
              value={`${account.signals.renewalDaysOut} days`}
              subColor={account.signals.renewalDaysOut < 60 ? 'text-sf-danger' : account.signals.renewalDaysOut < 120 ? 'text-sf-warning' : 'text-sf-success'}
            />
            <HighlightField
              label="Risk Level"
              value={account.signals.riskLevel}
              subColor={riskColors[account.signals.riskLevel]}
              capitalize
            />
          </div>
        </div>

        {/* Why Now banner */}
        <div className="mt-4 bg-sf-gray rounded border border-sf-gray-border px-4 py-2 flex items-start gap-2">
          <span className="text-sf-blue mt-0.5">✦</span>
          <div>
            <span className="text-xs font-semibold text-sf-text">Why Now: </span>
            <span className="text-xs text-sf-text-mid">{account.whyNow}</span>
          </div>
        </div>
      </div>

      {/* Body — 2 column layout */}
      <div className="px-6 py-4 grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left column — signals + scoring */}
        <div className="xl:col-span-2 space-y-4">
          {/* AI Narrative */}
          <div className="sf-card overflow-hidden">
            <div className="sf-section-title flex items-center gap-2">
              <span className="text-sf-blue">✦</span>
              AI Account Narrative
            </div>
            <div className="p-4">
              <p className="text-sm text-sf-text leading-relaxed">{account.mockContent.narrative}</p>
              <div className="mt-2 text-xs text-sf-gray-dark">✦ AI-generated summary based on account signals</div>
            </div>
          </div>

          {/* Recommended module */}
          <div className="sf-card overflow-hidden">
            <div className="sf-section-title">Expansion Recommendation</div>
            <div className="p-4 flex items-start gap-4">
              <ModuleTag module={account.recommendedModule} highlight />
              <div>
                <div className="text-sm font-semibold text-sf-text">{account.recommendedModule}</div>
                <div className="text-xs text-sf-gray-dark mt-1">{account.recommendedModuleReason}</div>
              </div>
            </div>
          </div>

          {/* Signal Grid */}
          <SignalGrid account={account} />

          {/* Modules owned */}
          <div className="sf-card overflow-hidden">
            <div className="sf-section-title">Current Module Footprint</div>
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                {(['Core', 'US Payroll', 'UK Payroll', 'Compensation', 'ATS', 'Talent', 'Workforce Planning'] as const).map((mod) => {
                  const owned = account.signals.modulesOwned.includes(mod);
                  return (
                    <div key={mod} className="flex items-center gap-1.5">
                      {owned ? (
                        <ModuleTag module={mod} />
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border border-dashed border-sf-gray-border text-sf-gray-dark bg-sf-gray">
                          {mod}
                        </span>
                      )}
                      {!owned && account.recommendedModule === mod && (
                        <span className="text-xs text-sf-blue font-semibold">← Recommended</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right column — score + actions */}
        <div className="space-y-4">
          <ScoreBreakdown components={account.scoreComponents} />
          <ActionPanel account={account} />
        </div>
      </div>
    </div>
  );
}

function HighlightField({
  label, value, sub, subColor, capitalize,
}: {
  label: string;
  value: string;
  sub?: string;
  subColor?: string;
  capitalize?: boolean;
}) {
  return (
    <div className="border-l border-sf-gray-border pl-5">
      <div className="text-xs text-sf-gray-dark uppercase tracking-wide font-medium mb-1">{label}</div>
      <div className={`text-sm font-semibold text-sf-text ${capitalize ? 'capitalize' : ''} ${subColor ?? ''}`}>{value}</div>
      {sub && <div className={`text-xs mt-0.5 ${subColor ?? 'text-sf-gray-dark'}`}>{sub}</div>}
    </div>
  );
}
