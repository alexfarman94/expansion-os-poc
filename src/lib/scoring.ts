import { AccountSignals, ScoreComponents, Tier } from '@/types';

export function computeScoreComponents(signals: AccountSignals): ScoreComponents {
  // GROWTH (0–20): headcount growth + external growth signals
  let growth = 0;
  if (signals.employeeGrowthPct > 30) growth += 10;
  else if (signals.employeeGrowthPct >= 10) growth += 6;
  else if (signals.employeeGrowthPct > 0) growth += 2;
  if (signals.hiringActivity) growth += 5;
  if (signals.fundingEvent) growth += 5;
  growth = Math.min(20, growth);

  // ENGAGEMENT (0–20): CS activity, community, support health
  let engagement = 0;
  if (signals.csMeetingsLast90d >= 3) engagement += 8;
  else if (signals.csMeetingsLast90d >= 1) engagement += 4;
  if (signals.webinarAttendance) engagement += 4;
  engagement += Math.min(4, signals.activeCIDs);
  if (signals.ticketVolumeLast30d <= 3) engagement += 4;
  else if (signals.ticketVolumeLast30d <= 8) engagement += 2;
  engagement = Math.min(20, engagement);

  // PRODUCT USAGE (0–20): adoption depth + expansion room
  let productUsage = 0;
  if (signals.featureUsageDepth === 'high') productUsage += 8;
  else if (signals.featureUsageDepth === 'medium') productUsage += 4;
  else productUsage += 1;
  productUsage += Math.round(Math.min(6, signals.adminActivityScore * 0.6));
  const moduleGap = 7 - signals.modulesOwned.length; // 7 total modules
  productUsage += Math.min(6, moduleGap);
  productUsage = Math.min(20, productUsage);

  // TIMING (0–20): renewal window sweet spot
  let timing = 0;
  const days = signals.renewalDaysOut;
  if (days >= 90 && days <= 180) timing = 20;
  else if (days >= 60 && days < 90) timing = 14;
  else if (days > 180 && days <= 365) timing = 8;
  else if (days < 60) timing = 4;

  // INTENT (0–20): external buying signals
  let intent = 0;
  if (signals.leadershipChange) intent += 8;
  if (signals.internationalExpansion) intent += 7;
  if (signals.fundingEvent) intent += 5;
  intent = Math.min(20, intent);

  // RISK DEDUCTION (0–20)
  let riskDeduction = 0;
  if (signals.riskLevel === 'low') riskDeduction = 5;
  else if (signals.riskLevel === 'medium') riskDeduction = 12;
  else if (signals.riskLevel === 'high') riskDeduction = 20;

  const total = Math.max(
    0,
    Math.min(100, growth + engagement + productUsage + timing + intent - riskDeduction)
  );

  return { growth, engagement, productUsage, timing, intent, riskDeduction, total };
}

export function computeTier(score: number): Tier {
  if (score >= 80) return 1;
  if (score >= 60) return 2;
  if (score >= 40) return 3;
  return 4;
}
