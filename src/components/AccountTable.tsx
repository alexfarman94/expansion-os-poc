'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Account, Tier } from '@/types';
import TierBadge from './TierBadge';
import ScoreRing from './ScoreRing';
import ModuleTag from './ModuleTag';

interface Props {
  accounts: Account[];
}

type SortKey = 'score' | 'name' | 'tier';

export default function AccountTable({ accounts }: Props) {
  const [tierFilter, setTierFilter] = useState<Tier | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const filtered = accounts
    .filter((a) => tierFilter === 'all' || a.tier === tierFilter)
    .sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'score') cmp = a.score - b.score;
      else if (sortKey === 'name') cmp = a.name.localeCompare(b.name);
      else if (sortKey === 'tier') cmp = a.tier - b.tier;
      return sortAsc ? cmp : -cmp;
    });

  const SortIcon = ({ col }: { col: SortKey }) => (
    <span className="ml-1 inline-block opacity-50">
      {sortKey === col ? (sortAsc ? '↑' : '↓') : '↕'}
    </span>
  );

  return (
    <div className="sf-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-sf-gray-border bg-sf-gray">
        <div className="flex items-center gap-2">
          <span className="text-xs text-sf-gray-dark font-medium">Filter by tier:</span>
          {(['all', 1, 2, 3, 4] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTierFilter(t)}
              className={`text-xs px-2.5 py-1 rounded border transition-colors ${
                tierFilter === t
                  ? 'bg-sf-blue text-white border-sf-blue'
                  : 'bg-white text-sf-text-mid border-sf-gray-border hover:bg-sf-gray-mid'
              }`}
            >
              {t === 'all' ? 'All' : `Tier ${t}`}
            </button>
          ))}
        </div>
        <span className="text-xs text-sf-gray-dark">
          {filtered.length} account{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-sf-gray border-b border-sf-gray-border text-sf-gray-dark uppercase tracking-wide text-left">
              <th
                className="px-4 py-2.5 font-semibold cursor-pointer hover:text-sf-text select-none w-8"
                onClick={() => handleSort('score')}
              >
                Score <SortIcon col="score" />
              </th>
              <th
                className="px-4 py-2.5 font-semibold cursor-pointer hover:text-sf-text select-none"
                onClick={() => handleSort('name')}
              >
                Account Name <SortIcon col="name" />
              </th>
              <th className="px-4 py-2.5 font-semibold">Industry</th>
              <th
                className="px-4 py-2.5 font-semibold cursor-pointer hover:text-sf-text select-none"
                onClick={() => handleSort('tier')}
              >
                Tier <SortIcon col="tier" />
              </th>
              <th className="px-4 py-2.5 font-semibold">Recommended Module</th>
              <th className="px-4 py-2.5 font-semibold">ARR</th>
              <th className="px-4 py-2.5 font-semibold">Employees</th>
              <th className="px-4 py-2.5 font-semibold">Renewal</th>
              <th className="px-4 py-2.5 font-semibold">Why Now</th>
              <th className="px-4 py-2.5 font-semibold"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((account, idx) => (
              <tr
                key={account.id}
                className={`border-b border-sf-gray-border hover:bg-blue-50/40 transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-sf-gray/30'
                }`}
              >
                {/* Score Ring */}
                <td className="px-4 py-3">
                  <ScoreRing score={account.score} size="sm" />
                </td>

                {/* Account Name */}
                <td className="px-4 py-3">
                  <Link
                    href={`/account/${account.id}`}
                    className="text-sf-blue hover:underline font-semibold"
                  >
                    {account.name}
                  </Link>
                  <div className="text-sf-gray-dark mt-0.5">{account.primaryContact}</div>
                </td>

                {/* Industry */}
                <td className="px-4 py-3 text-sf-text-mid">{account.industry}</td>

                {/* Tier */}
                <td className="px-4 py-3">
                  <TierBadge tier={account.tier} />
                </td>

                {/* Recommended Module */}
                <td className="px-4 py-3">
                  <ModuleTag module={account.recommendedModule} highlight />
                </td>

                {/* ARR */}
                <td className="px-4 py-3 text-sf-text-mid font-medium">
                  ${account.signals.arr.toLocaleString()}K
                </td>

                {/* Employees */}
                <td className="px-4 py-3 text-sf-text-mid">
                  {account.signals.employeeCount.toLocaleString()}
                  <span className={`ml-1 font-medium ${account.signals.employeeGrowthPct >= 20 ? 'text-sf-success' : 'text-sf-gray-dark'}`}>
                    +{account.signals.employeeGrowthPct}%
                  </span>
                </td>

                {/* Renewal */}
                <td className="px-4 py-3">
                  <RenewalIndicator days={account.signals.renewalDaysOut} />
                </td>

                {/* Why Now */}
                <td className="px-4 py-3 text-sf-text-mid max-w-xs">
                  <p className="line-clamp-2 leading-relaxed">{account.whyNow}</p>
                </td>

                {/* CTA */}
                <td className="px-4 py-3">
                  <Link href={`/account/${account.id}`} className="sf-btn-primary whitespace-nowrap">
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RenewalIndicator({ days }: { days: number }) {
  let color = 'text-sf-success';
  let label = `${days}d`;
  if (days < 60) color = 'text-sf-danger';
  else if (days < 120) color = 'text-sf-warning';

  return (
    <span className={`font-semibold ${color}`}>
      {label}
    </span>
  );
}
