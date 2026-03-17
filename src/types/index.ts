export type ModuleName =
  | 'Core'
  | 'UK Payroll'
  | 'US Payroll'
  | 'Compensation'
  | 'ATS'
  | 'Talent'
  | 'Workforce Planning';

export type RiskLevel = 'none' | 'low' | 'medium' | 'high';
export type FeatureUsageDepth = 'low' | 'medium' | 'high';
export type Tier = 1 | 2 | 3 | 4;

export interface AccountSignals {
  // Account
  arr: number;               // $K ARR
  employeeCount: number;
  employeeGrowthPct: number; // YoY %
  renewalDaysOut: number;
  riskLevel: RiskLevel;

  // Product
  modulesOwned: ModuleName[];
  featureUsageDepth: FeatureUsageDepth;
  adminActivityScore: number; // 0–10

  // Engagement
  csMeetingsLast90d: number;
  webinarAttendance: boolean;
  activeCIDs: number;
  ticketVolumeLast30d: number;

  // External
  hiringActivity: boolean;
  fundingEvent: boolean;
  leadershipChange: boolean;
  internationalExpansion: boolean;
}

export interface ScoreComponents {
  growth: number;
  engagement: number;
  productUsage: number;
  timing: number;
  intent: number;
  riskDeduction: number;
  total: number;
}

export interface MockAIContent {
  narrative: string;
  email: string;
  talkingPoints: string[];
  objections: Array<{ objection: string; response: string }>;
}

export interface Account {
  id: string;
  name: string;
  industry: string;
  primaryContact: string;
  contactTitle: string;
  signals: AccountSignals;
  score: number;
  scoreComponents: ScoreComponents;
  tier: Tier;
  recommendedModule: ModuleName;
  recommendedModuleReason: string;
  whyNow: string;
  mockContent: MockAIContent;
}
