import { AccountSignals, ModuleName } from '@/types';

export interface Recommendation {
  module: ModuleName;
  reason: string;
}

export function getRecommendation(signals: AccountSignals): Recommendation {
  const owned = signals.modulesOwned;

  // Rule 1: International expansion + no UK Payroll
  if (signals.internationalExpansion && !owned.includes('UK Payroll')) {
    return {
      module: 'UK Payroll',
      reason: 'International expansion signal detected — no UK Payroll coverage in place',
    };
  }

  // Rule 2: High headcount growth + hiring activity + no ATS
  if (signals.hiringActivity && signals.employeeGrowthPct > 15 && !owned.includes('ATS')) {
    return {
      module: 'ATS',
      reason: `${signals.employeeGrowthPct}% headcount growth with active hiring volume but no ATS`,
    };
  }

  // Rule 3: Has ATS but no Talent (natural next step)
  if (owned.includes('ATS') && !owned.includes('Talent')) {
    return {
      module: 'Talent',
      reason: 'ATS in place — natural progression to full talent lifecycle management',
    };
  }

  // Rule 4: Has Talent or ATS but no Compensation
  if ((owned.includes('Talent') || owned.includes('ATS')) && !owned.includes('Compensation')) {
    return {
      module: 'Compensation',
      reason: 'Talent data present but no compensation visibility — common source of attrition risk',
    };
  }

  // Rule 5: Large headcount without Workforce Planning
  if (signals.employeeCount > 300 && !owned.includes('Workforce Planning')) {
    return {
      module: 'Workforce Planning',
      reason: `${signals.employeeCount.toLocaleString()} employees without strategic workforce planning`,
    };
  }

  // Rule 6: Significant headcount without US Payroll
  if (!owned.includes('US Payroll') && signals.employeeCount > 100) {
    return {
      module: 'US Payroll',
      reason: 'Headcount volume suggests manual or fragmented payroll — consolidation opportunity',
    };
  }

  // Rule 7: No Compensation at all
  if (!owned.includes('Compensation')) {
    return {
      module: 'Compensation',
      reason: 'No compensation management in place — high manual overhead risk',
    };
  }

  // Default: Workforce Planning
  return {
    module: 'Workforce Planning',
    reason: 'Expand strategic planning capabilities to match growth trajectory',
  };
}
