import { Account } from '@/types';
import ModuleTag from './ModuleTag';

interface Props {
  account: Account;
}

function SignalRow({ label, value, highlight }: { label: string; value: React.ReactNode; highlight?: boolean }) {
  return (
    <div className={`flex justify-between items-start py-1.5 border-b border-sf-gray-border/50 last:border-0 ${highlight ? 'bg-sf-success-bg/30 -mx-3 px-3 rounded' : ''}`}>
      <span className="text-xs text-sf-gray-dark">{label}</span>
      <span className="text-xs font-semibold text-sf-text text-right ml-4">{value}</span>
    </div>
  );
}

function BoolSignal({ value, trueLabel, falseLabel }: { value: boolean; trueLabel?: string; falseLabel?: string }) {
  return value ? (
    <span className="text-sf-success font-semibold">{trueLabel ?? 'Yes'}</span>
  ) : (
    <span className="text-sf-gray-dark">{falseLabel ?? 'No'}</span>
  );
}

function RiskPill({ level }: { level: string }) {
  const map: Record<string, string> = {
    none:   'bg-sf-success-bg text-sf-success border-sf-success',
    low:    'bg-yellow-50 text-yellow-700 border-yellow-300',
    medium: 'bg-sf-warning-bg text-sf-warning border-sf-warning',
    high:   'bg-sf-danger-bg text-sf-danger border-sf-danger',
  };
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold border capitalize ${map[level] ?? ''}`}>
      {level}
    </span>
  );
}

export default function SignalGrid({ account }: Props) {
  const s = account.signals;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Account Signals */}
      <div className="sf-card overflow-hidden">
        <div className="sf-section-title flex items-center gap-2">
          <span>Account Signals</span>
        </div>
        <div className="p-3">
          <SignalRow label="ARR" value={`$${s.arr.toLocaleString()}K`} />
          <SignalRow label="Employee Count" value={s.employeeCount.toLocaleString()} />
          <SignalRow
            label="Headcount Growth (YoY)"
            value={<span className={s.employeeGrowthPct >= 20 ? 'text-sf-success' : undefined}>+{s.employeeGrowthPct}%</span>}
            highlight={s.employeeGrowthPct >= 20}
          />
          <SignalRow label="Renewal in" value={<RenewalDays days={s.renewalDaysOut} />} />
          <SignalRow label="Risk Level" value={<RiskPill level={s.riskLevel} />} />
        </div>
      </div>

      {/* Product Signals */}
      <div className="sf-card overflow-hidden">
        <div className="sf-section-title">Product Signals</div>
        <div className="p-3">
          <SignalRow
            label="Modules Owned"
            value={
              <div className="flex flex-wrap gap-1 justify-end">
                {s.modulesOwned.map((m) => <ModuleTag key={m} module={m} />)}
              </div>
            }
          />
          <SignalRow
            label="Feature Usage Depth"
            value={
              <span className={
                s.featureUsageDepth === 'high' ? 'text-sf-success capitalize' :
                s.featureUsageDepth === 'medium' ? 'text-sf-warning capitalize' :
                'text-sf-danger capitalize'
              }>
                {s.featureUsageDepth}
              </span>
            }
          />
          <SignalRow label="Admin Activity" value={`${s.adminActivityScore}/10`} />
          <SignalRow label="Modules Missing" value={`${7 - s.modulesOwned.length} of 7`} />
        </div>
      </div>

      {/* Engagement Signals */}
      <div className="sf-card overflow-hidden">
        <div className="sf-section-title">Engagement Signals</div>
        <div className="p-3">
          <SignalRow
            label="CS Meetings (90d)"
            value={s.csMeetingsLast90d}
            highlight={s.csMeetingsLast90d >= 3}
          />
          <SignalRow label="Webinar Attendance" value={<BoolSignal value={s.webinarAttendance} />} />
          <SignalRow label="Active CIDs" value={s.activeCIDs} />
          <SignalRow
            label="Support Tickets (30d)"
            value={
              <span className={s.ticketVolumeLast30d > 8 ? 'text-sf-danger' : s.ticketVolumeLast30d > 4 ? 'text-sf-warning' : 'text-sf-success'}>
                {s.ticketVolumeLast30d}
              </span>
            }
          />
        </div>
      </div>

      {/* External Signals */}
      <div className="sf-card overflow-hidden">
        <div className="sf-section-title">External Signals</div>
        <div className="p-3">
          <SignalRow
            label="Hiring Activity"
            value={<BoolSignal value={s.hiringActivity} trueLabel="Active" falseLabel="None detected" />}
            highlight={s.hiringActivity}
          />
          <SignalRow
            label="Funding Event"
            value={<BoolSignal value={s.fundingEvent} trueLabel="Recent round" falseLabel="None detected" />}
            highlight={s.fundingEvent}
          />
          <SignalRow
            label="Leadership Change"
            value={<BoolSignal value={s.leadershipChange} trueLabel="Recent change" falseLabel="None detected" />}
            highlight={s.leadershipChange}
          />
          <SignalRow
            label="International Expansion"
            value={<BoolSignal value={s.internationalExpansion} trueLabel="Active" falseLabel="None detected" />}
            highlight={s.internationalExpansion}
          />
        </div>
      </div>
    </div>
  );
}

function RenewalDays({ days }: { days: number }) {
  const color = days < 60 ? 'text-sf-danger' : days < 120 ? 'text-sf-warning' : 'text-sf-success';
  return <span className={`font-semibold ${color}`}>{days} days</span>;
}
