import { Account } from '@/types';
import { computeScoreComponents, computeTier } from '@/lib/scoring';
import { getRecommendation } from '@/lib/recommendations';

// ─── Raw signal data ────────────────────────────────────────────────────────

const rawAccounts = [
  {
    id: 'acc-001',
    name: 'Cascade Technologies',
    industry: 'Software & SaaS',
    primaryContact: 'Sarah Mitchell',
    contactTitle: 'Chief People Officer',
    signals: {
      arr: 420,
      employeeCount: 280,
      employeeGrowthPct: 42,
      renewalDaysOut: 110,
      riskLevel: 'none' as const,
      modulesOwned: ['Core'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 9,
      csMeetingsLast90d: 4,
      webinarAttendance: true,
      activeCIDs: 3,
      ticketVolumeLast30d: 2,
      hiringActivity: true,
      fundingEvent: true,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: 'Series B closed last quarter — headcount up 42% YoY with no talent infrastructure beyond Core.',
    mockContent: {
      narrative: `Cascade Technologies is an exceptional expansion candidate. Following their Series B close, they've grown headcount 42% YoY and are actively hiring across engineering and GTM — yet they're running the entire talent lifecycle on Core alone. With renewal 110 days out and strong CS engagement (4 QBRs in 90 days), this is the ideal window to introduce ATS and the broader talent suite before headcount complexity becomes a pain point they solve elsewhere.`,
      email: `Hi Sarah,

Congrats on the continued growth — 42% headcount increase in a year is no small feat, and it shows in everything Cascade is building right now.

I've been reviewing your account and think there's a real opportunity to make that growth more sustainable. With the volume of hiring you're running, the manual overhead of managing candidates outside a proper ATS adds up fast — both in recruiter time and candidate experience.

Given where you are today, I'd love to walk you through how teams at your stage typically use our ATS to cut time-to-hire by 30-40% while keeping everything connected back to Core.

Would a 25-minute call next week work? Happy to tailor the conversation entirely around your hiring priorities.

Best,
[Your Name]`,
      talkingPoints: [
        'Series B momentum: validate their growth trajectory and connect it to the infrastructure gap (42% headcount growth, single module).',
        'ATS ROI at scale: at 280 employees growing fast, every day without structured candidate pipeline management is compounding recruiter overhead.',
        'Core integration: emphasise that our ATS feeds directly into the employee record — no duplicate data entry, no manual handoffs at offer stage.',
        'Competitive risk: fast-growing SaaS companies often get picked off by standalone ATSs (Greenhouse, Lever) at this stage — consolidating now avoids fragmentation.',
        'Path to Talent suite: position ATS as the first step — once hiring is structured, Talent and Workforce Planning become natural extensions at their next inflection point.',
      ],
      objections: [
        {
          objection: "We're moving too fast to implement a new system right now.",
          response: "That's exactly why now is the right time — implementations done during high growth are significantly less disruptive than retrofitting a process after headcount doubles again. Our average ATS go-live is under 3 weeks, and your Core data means there's no baseline migration required.",
        },
        {
          objection: "We already have a process that works well enough.",
          response: "That makes sense for where you were 6 months ago. At 42% growth, 'works well enough' tends to break down around the 300-employee mark — which is where you're heading. The cost of replatforming mid-scale is usually 3–4x higher than doing it now.",
        },
        {
          objection: "We'd need to get budget approval — this wasn't in the plan.",
          response: "Understood. One thing that often helps is a simple ROI case — I can put together a time-to-hire and recruiter overhead analysis specific to your headcount trajectory. Most CPOs find it covers the conversation with Finance in one meeting.",
        },
      ],
    },
  },

  {
    id: 'acc-002',
    name: 'Meridian Global Advisors',
    industry: 'Professional Services',
    primaryContact: 'James Thornton',
    contactTitle: 'VP of Human Resources',
    signals: {
      arr: 890,
      employeeCount: 650,
      employeeGrowthPct: 18,
      renewalDaysOut: 135,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'US Payroll', 'ATS', 'Talent'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 8,
      csMeetingsLast90d: 3,
      webinarAttendance: true,
      activeCIDs: 2,
      ticketVolumeLast30d: 4,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: true,
    },
    whyNow: 'Opening London office Q3 — already running US Payroll but no UK coverage. Renewal in 135 days.',
    mockContent: {
      narrative: `Meridian Global Advisors is actively expanding into the UK with a London office opening in Q3, yet they have no UK Payroll infrastructure in place. With 650 employees, strong platform adoption across Core, US Payroll, ATS, and Talent, and renewal 135 days out, this is a well-timed, low-friction expansion. The conversation is simple: they already trust the platform — now it needs to follow their business into a new geography.`,
      email: `Hi James,

I heard you're opening the London office in Q3 — that's a significant milestone and a real validation of how Meridian is growing.

One thing I wanted to flag proactively: running UK payroll is materially different from US, and organisations that don't have compliant infrastructure in place before day one often end up managing HMRC exposure retroactively — which is both costly and time-consuming.

Given that you're already on our platform for US Payroll, adding UK Payroll is a natural extension — same admin experience, unified reporting, no parallel systems. I'd love to get 20 minutes on the calendar to walk you through the specifics before you're in the middle of the London onboarding rush.

Would early next week work?

Best,
[Your Name]`,
      talkingPoints: [
        "UK payroll compliance complexity: HMRC, National Insurance, statutory leave — frame it as a risk Meridian is currently unprotected against as they enter the UK market.",
        "Single platform advantage: they're already on US Payroll — adding UK keeps everything in one system, one audit trail, one support relationship.",
        "Pre-launch timing: doing this before the London team starts is 10x easier than retrofitting mid-operation.",
        "Reporting consolidation: global payroll in one dashboard is a genuine operational win for a VP of HR managing across geographies.",
        "Path to full global footprint: position UK Payroll as the first step — if they expand further into Europe, the infrastructure is already in place.",
      ],
      objections: [
        {
          objection: "We were going to use a local UK payroll provider for now.",
          response: "That's a common approach, but it usually creates a data and reporting split that takes 12–18 months to unwind. Running it on the same platform as your US Payroll means your HR team has unified reporting from day one and your Finance team isn't reconciling across two systems.",
        },
        {
          objection: "We're not sure how many UK employees we'll have in year one.",
          response: "That's fine — UK Payroll scales with headcount, so there's no penalty for starting small. The value is in having compliant infrastructure ready before you need it, not after.",
        },
        {
          objection: "The London team will want to manage their own HR stack.",
          response: "We hear this often with international offices. What typically works well is giving the local team their own admin access within the same platform — they get autonomy, you get global visibility. I can show you how that's configured in the UK Payroll module.",
        },
      ],
    },
  },

  {
    id: 'acc-003',
    name: 'Apex Dynamics',
    industry: 'Manufacturing & Logistics',
    primaryContact: 'Rachel Okonkwo',
    contactTitle: 'Chief HR Officer',
    signals: {
      arr: 1240,
      employeeCount: 1400,
      employeeGrowthPct: 12,
      renewalDaysOut: 95,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'US Payroll', 'ATS'] as const,
      featureUsageDepth: 'medium' as const,
      adminActivityScore: 7,
      csMeetingsLast90d: 4,
      webinarAttendance: false,
      activeCIDs: 1,
      ticketVolumeLast30d: 6,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: true,
      internationalExpansion: false,
    },
    whyNow: 'New CHRO 60 days in — leadership change creates a strategic review window. 1,400 employees with no Compensation module.',
    mockContent: {
      narrative: `Apex Dynamics presents a textbook expansion opportunity. A new CHRO joined 60 days ago and is actively auditing the HR stack — 1,400 employees are running without any structured compensation management, which is typically the first thing new HR leadership identifies as a risk. With ATS in place and strong CS engagement, the path to Talent and Compensation is well-established. The 95-day renewal window makes this an urgent and well-timed conversation.`,
      email: `Hi Rachel,

Congratulations on your first 60 days at Apex — it's a big seat and from what I can see, there's a lot of opportunity ahead.

As you settle into the role, one area that often surfaces early in HR audits at companies your size is compensation management. At 1,400 employees, running comp cycles without a structured system creates real exposure — in terms of pay equity risk, manager time, and retention.

Given that you already have Core, US Payroll, and ATS with us, Compensation is the natural next layer — it connects directly to the employee record and gives you a single source of truth for total reward.

I'd love to schedule a call to walk you through how other CHROs at similar-scale manufacturers have set this up. Would this week or next work for a 30-minute intro?

Best,
[Your Name]`,
      talkingPoints: [
        "New CHRO priority: new HR leaders almost always put compensation visibility on their 100-day list — position this as you proactively supporting Rachel's agenda, not a sales call.",
        "Pay equity risk at scale: 1,400 employees without structured comp management is a legal and retention exposure — especially given evolving pay transparency legislation.",
        "ATS-to-Compensation link: offer letters, salary bands, and merit cycles all flow better when comp is connected to hiring data — they already have ATS, so this is a natural extension.",
        "Renewal context: with 95 days to renewal, adding Compensation now means it's in place before the next budget cycle.",
        "Talent as the follow-on: once comp is structured, Talent becomes the obvious next step for performance and succession planning at scale.",
      ],
      objections: [
        {
          objection: "I need to get my feet under the desk before taking on a new implementation.",
          response: "Completely fair. What a lot of new CHROs do is flag Compensation as a strategic priority in their review, then schedule the detailed evaluation for 30–60 days out. That way the initiative is on the roadmap without requiring your immediate bandwidth.",
        },
        {
          objection: "We manage compensation in Excel today and it works fine.",
          response: "At 200 employees, Excel works. At 1,400, it's typically where comp errors, pay equity gaps, and audit risks live — you just don't see them until they surface in an EEOC complaint or a Glassdoor spike. I can share an anonymised example from a similar manufacturer if that would be useful.",
        },
        {
          objection: "The finance team owns compensation — this isn't really an HR decision.",
          response: "That's common in manufacturing. The best approach we've seen is a joint demo for Finance and HR — we can show how Compensation connects to both the payroll data they care about and the talent data HR needs. Happy to set that up.",
        },
      ],
    },
  },

  {
    id: 'acc-004',
    name: 'Luminary Health Group',
    industry: 'Healthcare',
    primaryContact: 'David Park',
    contactTitle: 'VP of People Operations',
    signals: {
      arr: 560,
      employeeCount: 380,
      employeeGrowthPct: 28,
      renewalDaysOut: 120,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'US Payroll'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 9,
      csMeetingsLast90d: 3,
      webinarAttendance: true,
      activeCIDs: 3,
      ticketVolumeLast30d: 3,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: true,
      internationalExpansion: false,
    },
    whyNow: 'New VP People hired externally — 380 employees growing at 28% with no talent or hiring infrastructure.',
    mockContent: {
      narrative: `Luminary Health Group is growing rapidly at 28% YoY with a newly hired VP of People who joined externally 45 days ago. At 380 healthcare employees — where talent density and credentialing are critical — they have only Core and US Payroll. The new VP is actively shaping her people strategy, making this an ideal moment to introduce ATS and the talent suite as the foundation for scale. Strong platform engagement and a 120-day renewal window support a well-positioned expansion conversation.`,
      email: `Hi David,

It's great to connect. With the new VP of People joining and Luminary growing at 28% this year, I imagine there's a lot of energy going into shaping the people strategy for the next phase.

One thing I wanted to bring to your attention: at nearly 400 healthcare employees and growing, managing recruitment without a structured ATS often becomes the bottleneck that slows everything else down — from credentialing timelines to onboarding compliance.

Given you're already on Core and US Payroll with us, adding ATS would give you a fully connected hiring-to-payroll pipeline with no manual handoffs at offer stage.

I'd love to set up a call with you and your new VP to walk through what that looks like in practice. Would a 25-minute session next week work?

Best,
[Your Name]`,
      talkingPoints: [
        "New VP of People agenda: she's 45 days in and defining her platform strategy — this is the window to get on the roadmap before decisions are made.",
        "Healthcare hiring complexity: credentialing, compliance, and high-volume nursing/clinical roles make ATS a near-necessity at 380+ employees.",
        "28% growth compounding: at this rate they'll cross 500 employees in 18 months — the cost of implementing ATS post-scale is significantly higher.",
        "Core + US Payroll integration: connected hiring means offer-to-payroll with no re-keying — a genuine admin win they can demonstrate on day one.",
        "Talent as the follow-on: healthcare talent retention is a sector-wide challenge — position the ATS as the data foundation for a future talent and engagement strategy.",
      ],
      objections: [
        {
          objection: "The new VP of People needs time to evaluate the full market before committing.",
          response: "That's a reasonable approach. One thing worth considering: a full ATS market evaluation typically takes 3–4 months, and if the decision is to stay on-platform, she'll wish she'd moved faster. Happy to set up a structured evaluation session that's designed for a VP who's new to the account.",
        },
        {
          objection: "Healthcare hiring is specialised — can your ATS handle credentialing workflows?",
          response: "Yes — credentialing and compliance-specific hiring workflows are supported. I can connect you with a healthcare customer at similar scale who'd be willing to give a candid reference on exactly that.",
        },
        {
          objection: "We're focused on retention right now, not acquisition.",
          response: "Retention and acquisition are more connected than they appear — especially in healthcare. An ATS gives you structured onboarding data, which is consistently the strongest predictor of 90-day retention. I can show you how that works in practice.",
        },
      ],
    },
  },

  {
    id: 'acc-005',
    name: 'Brightfield Media',
    industry: 'Media & Entertainment',
    primaryContact: 'Nina Castellano',
    contactTitle: 'Head of People & Culture',
    signals: {
      arr: 310,
      employeeCount: 195,
      employeeGrowthPct: 16,
      renewalDaysOut: 155,
      riskLevel: 'low' as const,
      modulesOwned: ['Core', 'US Payroll'] as const,
      featureUsageDepth: 'medium' as const,
      adminActivityScore: 6,
      csMeetingsLast90d: 2,
      webinarAttendance: true,
      activeCIDs: 1,
      ticketVolumeLast30d: 5,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: '195 employees growing at 16% with active hiring across content and tech roles. ATS is the clear next step.',
    mockContent: {
      narrative: `Brightfield Media is a growing media company at 195 employees with 16% YoY headcount growth and active hiring across content and engineering teams. Running Core and US Payroll, they have no structured recruitment infrastructure — a gap that becomes increasingly costly as hiring volume scales. CS engagement is moderate and a low risk flag exists, making this a Tier 2 opportunity that is well worth a focused conversation before the renewal window closes.`,
      email: `Hi Nina,

From what I can see, Brightfield has had a strong year — 16% headcount growth and active hiring across content and tech is a real indicator of momentum.

As you scale past 200 employees, one thing that tends to get harder fast is managing candidates across multiple job types (content vs. technical roles often need very different hiring workflows). An ATS that integrates with your existing Core and Payroll setup can be a real force multiplier here — especially for a lean people team.

I'd love to show you how some of our media and creative industry customers have set this up. Would a quick 20-minute call this week make sense?

Best,
[Your Name]`,
      talkingPoints: [
        "Dual hiring tracks: content and technical roles have fundamentally different screening criteria — ATS workflows can be tailored by role type without adding headcount to the people team.",
        "Scale milestone: crossing 200 employees is the point where candidate management typically breaks down without tooling — proactive timing matters here.",
        "Core + Payroll connection: integrated ATS means a new hire's offer flows directly to payroll — no re-entry, no delay, no errors.",
        "Lean team efficiency: at Brightfield's size, a small people team is doing high-volume work — ATS automation reclaims meaningful hours per week.",
        "Competitive talent market: media is a candidate-driven market — a structured, fast candidate experience is a competitive advantage.",
      ],
      objections: [
        {
          objection: "We're managing fine with our current process.",
          response: "That's good to hear. The shift typically happens when a fast hire falls through due to process friction, or a candidate accepts a competitor offer during a slow screening cycle. An ATS is a hedge against that before it's a pain point.",
        },
        {
          objection: "We've looked at standalone ATSs and they're cheaper.",
          response: "Standalone tools are cheaper upfront, but you end up with a data split — hiring data in one place, HR records in another. At 200 employees that's manageable; at 400 it's a real problem. Integration value compounds over time.",
        },
        {
          objection: "Is there a low-cost entry point to trial the module?",
          response: "Yes — I can work with you on a phased commercial approach. Let's do the discovery call first and I'll put together an option that fits your current scale.",
        },
      ],
    },
  },

  {
    id: 'acc-006',
    name: 'Orbit Systems',
    industry: 'Technology',
    primaryContact: 'Marcus Webb',
    contactTitle: 'Director of HR',
    signals: {
      arr: 740,
      employeeCount: 520,
      employeeGrowthPct: 22,
      renewalDaysOut: 100,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'US Payroll', 'ATS', 'Compensation'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 8,
      csMeetingsLast90d: 3,
      webinarAttendance: false,
      activeCIDs: 2,
      ticketVolumeLast30d: 4,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: '520 employees with strong platform adoption — Talent is the clear gap in their HR lifecycle coverage.',
    mockContent: {
      narrative: `Orbit Systems is a high-adoption platform customer with Core, US Payroll, ATS, and Compensation all active and running well. At 520 employees growing at 22%, the missing piece is Talent — the module that connects their hiring data (ATS) and compensation structure to a performance and development lifecycle. With renewal 100 days out and strong CS engagement, this is a natural upsell conversation that builds directly on the platform investment they've already made.`,
      email: `Hi Marcus,

Orbit's platform usage is genuinely impressive — the adoption metrics across Core, ATS, and Compensation are some of the strongest I see at your scale.

I wanted to reach out because there's one natural gap remaining in your HR lifecycle: structured talent management. Right now you have great data on who you hire (ATS) and how you pay them (Compensation) — Talent is what connects those to performance, development, and retention.

At 520 employees growing quickly, talent visibility is usually what determines whether your best people stay or start looking. I'd love to walk you through how Orbit's existing data would power up inside the Talent module.

Would a 30-minute session work this month?

Best,
[Your Name]`,
      talkingPoints: [
        "Platform completion: they have 4 of 7 modules — Talent is the logical next step that closes the hire-to-retire lifecycle.",
        "ATS data reuse: candidate and hire data from ATS flows directly into Talent profiles — no re-entry, immediate value from day one.",
        "Compensation-to-performance link: connecting pay data to performance ratings is what makes merit cycles defensible and equitable.",
        "Retention at scale: at 520 employees, the cost of unplanned attrition is significant — Talent gives early visibility into engagement and flight risk.",
        "Renewal timing: 100 days to renewal is the ideal window to add Talent and have it in the budget planning conversation.",
      ],
      objections: [
        {
          objection: "We're happy with the current setup — I don't want to add complexity.",
          response: "Understood. Talent is designed to build on what you already have, not replace it — the data from ATS and Compensation is already there, Talent just puts a performance and development layer on top of it. It's additive, not complex.",
        },
        {
          objection: "We have a separate performance management tool we like.",
          response: "That's useful context. The question is whether the data from that tool connects to your payroll and hiring records. If it doesn't, you have a gap in the total-reward picture. I can show you how Talent replaces a standalone tool without losing the functionality you value.",
        },
        {
          objection: "Budget is tight for the rest of the year.",
          response: "I hear you. Let me put together a value case specific to Orbit's current adoption — I can usually show a clear ROI within 6 months based on manager time saved in performance cycles alone. Would that help the internal conversation?",
        },
      ],
    },
  },

  {
    id: 'acc-007',
    name: 'Redwood Partners',
    industry: 'Real Estate',
    primaryContact: 'Claire Hudson',
    contactTitle: 'HR Manager',
    signals: {
      arr: 180,
      employeeCount: 140,
      employeeGrowthPct: 5,
      renewalDaysOut: 200,
      riskLevel: 'low' as const,
      modulesOwned: ['Core', 'US Payroll'] as const,
      featureUsageDepth: 'medium' as const,
      adminActivityScore: 5,
      csMeetingsLast90d: 1,
      webinarAttendance: false,
      activeCIDs: 0,
      ticketVolumeLast30d: 3,
      hiringActivity: false,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: 'Stable account with moderate signals — worth a light-touch check-in at the 6-month mark.',
    mockContent: {
      narrative: `Redwood Partners is a stable, low-growth real estate firm with solid Core and US Payroll adoption. Signals are modest: no external intent, low engagement activity, and a renewal 200 days out. This is a Tier 3 account that doesn't warrant proactive outreach today but should be revisited at the 150-day renewal mark. If hiring activity emerges or the firm announces expansion, ATS would be the natural recommendation.`,
      email: `Hi Claire,

Hoping things are going well at Redwood. I wanted to check in as we approach the halfway point between renewals — just to make sure the platform is working well for your team and to share a few things that have changed since you onboarded.

We've made a number of improvements to Core and US Payroll over the last two quarters that your team would benefit from — I'd love to walk you through those in a brief call.

Happy to keep it to 20 minutes. Would any time next week suit you?

Best,
[Your Name]`,
      talkingPoints: [
        "Relationship maintenance: no expansion play today — focus on ensuring the team is getting full value from Core and US Payroll.",
        "Product updates: share recent platform enhancements relevant to their current modules.",
        "Soft plant for ATS: if any hiring activity emerges in conversation, note that ATS is available and would integrate seamlessly.",
        "Renewal planning: flag that you'll be in touch at the 150-day mark for a formal renewal review.",
        "Reference potential: stable, happy customers are good reference candidates — ask if Claire would be open to speaking with prospects at similar-scale firms.",
      ],
      objections: [
        {
          objection: "We're not really looking at anything new right now.",
          response: "That's completely fine — this was more of a check-in to make sure the platform is working well for you. No agenda beyond that.",
        },
        {
          objection: "Can we just handle this at renewal?",
          response: "Absolutely. I'll put a note to circle back at the 150-day mark. In the meantime, if anything changes or you have questions, I'm always reachable.",
        },
        {
          objection: "The team hasn't really engaged with the platform beyond the basics.",
          response: "That's worth exploring — there may be setup or training gaps we can close quickly. I can arrange a complimentary admin walkthrough with our CS team if that would be useful.",
        },
      ],
    },
  },

  {
    id: 'acc-008',
    name: 'Crestwood Group',
    industry: 'Management Consulting',
    primaryContact: 'Fiona Baines',
    contactTitle: 'Global Head of HR',
    signals: {
      arr: 1050,
      employeeCount: 820,
      employeeGrowthPct: 9,
      renewalDaysOut: 140,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'US Payroll', 'ATS', 'Talent', 'Compensation'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 9,
      csMeetingsLast90d: 3,
      webinarAttendance: true,
      activeCIDs: 2,
      ticketVolumeLast30d: 5,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: true,
    },
    whyNow: 'Opening Manchester practice — no UK Payroll. 820 employees, high platform adoption, 140 days to renewal.',
    mockContent: {
      narrative: `Crestwood Group is one of the most mature platform customers in the portfolio — running Core, US Payroll, ATS, Talent, and Compensation at 820 employees with high adoption across all modules. They're now opening a Manchester practice, creating a direct and immediate UK Payroll need. With 140 days to renewal, strong CS engagement, and international expansion as a confirmed signal, this is a highly qualified, low-friction expansion conversation with a clear compliance hook.`,
      email: `Hi Fiona,

I heard the Manchester office is in the works — it's a great next step for Crestwood and the natural next market given your client base.

I wanted to reach out proactively because UK payroll has some real compliance complexity that catches firms off guard if they're not prepared before the first UK payroll run. HMRC registration, National Insurance, auto-enrolment pension — the list is longer than most expect.

Given everything you already run with us in the US, adding UK Payroll is genuinely straightforward — same admin console, unified reporting, no parallel systems to manage. And doing it before Manchester goes live means your Global HR team has visibility from day one.

Would it make sense to get 20 minutes on the calendar this week while there's still runway?

Best,
[Your Name]`,
      talkingPoints: [
        "Compliance urgency: UK HMRC registration and payroll setup takes time — if Manchester goes live without it, they're operating outside compliance from day one.",
        "Platform familiarity: they know and trust the platform — this is extending something that already works, not introducing a new vendor.",
        "Global HR visibility: Fiona manages a global function — unified payroll reporting across US and UK is a genuine operational win.",
        "Auto-enrolment: UK pension auto-enrolment is a legal obligation — position this as risk mitigation as much as product expansion.",
        "Workforce Planning as follow-on: once UK is live, the full global picture makes Workforce Planning the logical next conversation.",
      ],
      objections: [
        {
          objection: "We'll probably use a UK payroll bureau for the Manchester team.",
          response: "That's one option, but it means a separate system, a separate invoice, and a split HR record for your UK employees. If Manchester grows beyond 20–30 people, consolidating later is painful. Building on the existing platform now costs less than migrating away from a bureau in 18 months.",
        },
        {
          objection: "The Manchester team will be small to start.",
          response: "Understood — and UK Payroll is priced to scale with headcount, so there's no penalty for starting with 5 employees. The value is in having compliant infrastructure ready before you need it at scale.",
        },
        {
          objection: "We have an internal UK employment lawyer handling the setup.",
          response: "That's great for the employment law side. Payroll compliance is a parallel track — even with legal handled, you'll need HMRC registration and a compliant payroll run from day one. I can walk you through what the setup involves operationally.",
        },
      ],
    },
  },

  {
    id: 'acc-009',
    name: 'Vega Retail Group',
    industry: 'Retail',
    primaryContact: 'Tom Gallagher',
    contactTitle: 'VP of People',
    signals: {
      arr: 1580,
      employeeCount: 2200,
      employeeGrowthPct: 4,
      renewalDaysOut: 88,
      riskLevel: 'medium' as const,
      modulesOwned: ['Core', 'US Payroll', 'Compensation'] as const,
      featureUsageDepth: 'low' as const,
      adminActivityScore: 4,
      csMeetingsLast90d: 1,
      webinarAttendance: false,
      activeCIDs: 0,
      ticketVolumeLast30d: 12,
      hiringActivity: false,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: 'High ticket volume + low feature adoption signals platform health risk. Renewal in 88 days — address before it becomes a churn conversation.',
    mockContent: {
      narrative: `Vega Retail Group is a high-ARR customer showing concerning signals: low feature adoption, high support ticket volume (12 in 30 days), minimal CS engagement, and a medium risk flag. With renewal only 88 days away, this account needs a proactive health check before it becomes a churn conversation. The right move is a platform health review focused on adoption, not a new product pitch — expansion opportunities can follow once the risk flag is resolved.`,
      email: `Hi Tom,

I wanted to reach out directly before our renewal window approaches. Looking at Vega's account, I can see some signals that suggest the platform isn't delivering as much value as it should for a team your size — particularly the support ticket volume over the last month.

I'd like to schedule a platform health review — not a sales call, but a proper look at where adoption has stalled and what we can do to fix it. At 2,200 employees, you should be getting significantly more from Core, US Payroll, and Compensation than the current metrics suggest.

Can we get 45 minutes on the calendar in the next two weeks? I'd want to bring our CS team as well.

Best,
[Your Name]`,
      talkingPoints: [
        "This is a health call, not a sales call: lead with the support ticket volume and low adoption as evidence that the platform isn't working as intended.",
        "2,200 employees deserve more: frame this as making sure Vega is getting the ROI they're paying for — not introducing anything new.",
        "CS team involvement: bring a CS resource to this call, not just AM — the trust deficit needs to be addressed before any expansion conversation.",
        "Identify the root cause: is it a training gap? An implementation issue? A configuration problem? Listen first.",
        "Expansion can wait: only raise Workforce Planning or ATS if the health conversation goes well and Tom signals openness.",
      ],
      objections: [
        {
          objection: "We're probably going to look at alternatives at renewal.",
          response: "I appreciate you being direct. Before you go through a full RFP process, I'd like the opportunity to understand what's not working and whether it's fixable. A lot of the issues I'm seeing in your account data look like solvable adoption gaps, not fundamental product limitations.",
        },
        {
          objection: "The platform is too complex for our store managers.",
          response: "That's really useful to hear. Manager-level simplification is something we've invested significantly in recently — I want to show you what's changed before you make a renewal decision.",
        },
        {
          objection: "We don't have time for another review call.",
          response: "I'll make it as efficient as possible — a structured 45-minute session with a clear agenda and a written action plan delivered within 48 hours. What's a good time that works for you?",
        },
      ],
    },
  },

  {
    id: 'acc-010',
    name: 'Hallmark Logistics',
    industry: 'Supply Chain & Logistics',
    primaryContact: 'Sam Oduya',
    contactTitle: 'HR Director',
    signals: {
      arr: 430,
      employeeCount: 610,
      employeeGrowthPct: 7,
      renewalDaysOut: 165,
      riskLevel: 'medium' as const,
      modulesOwned: ['Core', 'ATS'] as const,
      featureUsageDepth: 'medium' as const,
      adminActivityScore: 6,
      csMeetingsLast90d: 2,
      webinarAttendance: false,
      activeCIDs: 1,
      ticketVolumeLast30d: 8,
      hiringActivity: true,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: '610 logistics employees without payroll or compensation. ATS in use but no downstream HR lifecycle.',
    mockContent: {
      narrative: `Hallmark Logistics has an unusual profile: ATS is active and being used for a company of 610 with ongoing hiring, but there's no US Payroll or Compensation in the platform — a significant gap for an employer of this scale. The medium risk flag and elevated ticket volume need to be addressed before leading with an expansion pitch. If the risk is resolved, US Payroll and then Compensation are the clear next steps.`,
      email: `Hi Sam,

I wanted to check in as we approach the back half of your contract year. I can see the ATS has been active — which is great — but I noticed that payroll and compensation aren't currently with us, which for a 610-person logistics operation seems like a meaningful gap.

I'm not going to lead with a pitch — I'd rather start with a quick call to understand your current payroll setup and whether there are any pain points we could address before renewal.

Would 20 minutes work this week or next?

Best,
[Your Name]`,
      talkingPoints: [
        "Acknowledge the risk flag: open by checking in on the medium risk signal — understand what's driving it before moving forward.",
        "ATS as a bridge: they're already using ATS — connect how a new hire flows from offer in ATS to payroll setup without having to re-key data.",
        "610 employees without payroll: this is a significant compliance and operational risk — position the conversation around reducing that exposure.",
        "Logistics payroll complexity: shift work, overtime, multi-location — US Payroll handles these natively in ways external bureaus often don't.",
        "Compensation as follow-on: once payroll is in platform, Compensation is the natural next step for a workforce this size.",
      ],
      objections: [
        {
          objection: "We have a payroll provider we've used for 10 years — we're not switching.",
          response: "That's fair — long-standing relationships matter. I'm not asking you to switch today. I'd just like to understand what they provide versus what you'd gain from having payroll connected to the ATS data you're already running with us. Then you can make an informed comparison.",
        },
        {
          objection: "What's causing the risk flag — is there something I should know?",
          response: "The flag was raised based on some engagement signals in the account data — I'd rather discuss it directly with you. That's part of why I reached out.",
        },
        {
          objection: "Our ATS usage is fine — we don't need more modules.",
          response: "I'm glad ATS is working well. The question I'd ask is: what happens when a candidate accepts an offer? Where does that data go? If the answer is 'into a spreadsheet or our old system', that's a gap worth exploring.",
        },
      ],
    },
  },

  {
    id: 'acc-011',
    name: 'Sterling Capital Partners',
    industry: 'Financial Services',
    primaryContact: 'Angela Forsythe',
    contactTitle: 'Chief Operating Officer',
    signals: {
      arr: 290,
      employeeCount: 85,
      employeeGrowthPct: 2,
      renewalDaysOut: 45,
      riskLevel: 'high' as const,
      modulesOwned: ['Core', 'US Payroll', 'Compensation', 'ATS'] as const,
      featureUsageDepth: 'low' as const,
      adminActivityScore: 3,
      csMeetingsLast90d: 0,
      webinarAttendance: false,
      activeCIDs: 0,
      ticketVolumeLast30d: 2,
      hiringActivity: false,
      fundingEvent: false,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: 'High risk flag, 45 days to renewal, no CS engagement in 90 days. Churn prevention is the priority.',
    mockContent: {
      narrative: `Sterling Capital Partners is at high churn risk: renewal is 45 days out, there has been zero CS contact in the last 90 days, feature adoption is low across all four owned modules, and the account carries a high risk flag. This is a churn prevention conversation, not an expansion one. The immediate priority is securing a meeting with Angela and understanding what's driving the disengagement before the renewal window closes.`,
      email: `Hi Angela,

I'm reaching out directly because I want to be transparent with you: as we approach your renewal date, I can see that your team hasn't been engaging much with the platform, and I haven't been doing a good enough job of staying in touch.

I'd like to set up a call in the next week — not to sell you anything, but to understand whether the platform is delivering the value you expected when you signed. If it's not, I want to know that, and I want to try to fix it.

Would 30 minutes work this week?

Best,
[Your Name]`,
      talkingPoints: [
        "Lead with accountability: acknowledge that the AM team should have been more proactive — this builds trust before the hard conversation.",
        "Ask before assuming: find out specifically what's not working — low adoption could be a training issue, a configuration issue, or a satisfaction issue.",
        "Renewal is secondary: the goal of this call is to save the relationship, not close a renewal — lead with that.",
        "45-day window: be honest about the timeline — if there are issues to fix, now is the time to identify and address them.",
        "No expansion pitch today: under no circumstances should a new module be raised in this conversation.",
      ],
      objections: [
        {
          objection: "We've been evaluating alternatives and will likely switch at renewal.",
          response: "I appreciate your honesty, and I don't want to be dismissive of that. Before you make a final decision, I'd like the opportunity to understand exactly what's not working. If after that conversation the issues aren't addressable, I'll respect the decision.",
        },
        {
          objection: "The platform is too complex for our team size.",
          response: "That's really important feedback. At 85 employees, the full platform is likely more than you need. Let's look at rightsizing your configuration — there may be a simpler setup that works much better for a team at your scale.",
        },
        {
          objection: "We don't have the bandwidth to manage a renewal process right now.",
          response: "I'll make it as easy as possible — I can prepare a renewal summary in advance so the call is a review, not a discovery. Just 30 minutes, on your schedule.",
        },
      ],
    },
  },

  {
    id: 'acc-012',
    name: 'NovaTech Solutions',
    industry: 'Software & SaaS',
    primaryContact: 'Priya Nair',
    contactTitle: 'Chief People Officer',
    signals: {
      arr: 680,
      employeeCount: 430,
      employeeGrowthPct: 35,
      renewalDaysOut: 105,
      riskLevel: 'none' as const,
      modulesOwned: ['Core', 'ATS', 'Compensation'] as const,
      featureUsageDepth: 'high' as const,
      adminActivityScore: 9,
      csMeetingsLast90d: 4,
      webinarAttendance: true,
      activeCIDs: 3,
      ticketVolumeLast30d: 2,
      hiringActivity: true,
      fundingEvent: true,
      leadershipChange: false,
      internationalExpansion: false,
    },
    whyNow: 'Series C closed. 430 employees growing at 35% with ATS + Compensation but no Talent module for performance and development.',
    mockContent: {
      narrative: `NovaTech Solutions just closed their Series C and is growing headcount at 35% YoY. With Core, ATS, and Compensation all active and highly adopted, the missing module is Talent — the performance and development layer that connects their hiring pipeline to a structured employee lifecycle. At 430 employees and scaling fast, talent visibility and manager enablement are typically the first strategic priorities a CPO brings to the board. Renewal is 105 days out, engagement is exceptional, and the expansion case is clean.`,
      email: `Hi Priya,

Congratulations on the Series C — it's a real statement of where NovaTech is headed and I know the team has worked incredibly hard to get here.

As you plan for the next phase of growth, one thing I wanted to raise is the talent management gap. You have excellent data on who you hire (ATS) and how you pay them (Compensation) — but without a structured Talent module, you don't have visibility into how they're performing, developing, and whether they're at risk of leaving.

At 430 employees growing at 35%, talent retention is typically the biggest risk to sustaining growth. I'd love to walk you through how Talent connects to your existing modules and what the typical CPO-level ROI looks like at your stage.

Would a 30-minute session work this month?

Best,
[Your Name]`,
      talkingPoints: [
        "Series C context: post-Series C, boards want to see people strategy — talent visibility and manager enablement are board-level topics now.",
        "Hire-to-retain lifecycle: they have the hiring end (ATS) and the pay end (Compensation) — Talent is the middle that determines whether people stay.",
        "35% growth attrition math: at this growth rate, losing even 10% of employees annually costs significantly more in rehire and ramp costs than a Talent module.",
        "Manager enablement: at 430 employees, consistent performance management across 40+ managers is nearly impossible without tooling.",
        "Data flywheel: Talent connects ATS hire data to performance to compensation — the whole picture, in one place, for the CPO's board reporting.",
      ],
      objections: [
        {
          objection: "We just raised and we're in a spending freeze on new tools.",
          response: "I hear that. A lot of Series C CPOs find that Talent is actually the first spend approved post-raise because it directly supports the headcount plan the board just funded. I can provide the kind of business case that tends to move quickly in that context.",
        },
        {
          objection: "We have a lightweight performance process that works well for now.",
          response: "That's a great starting point. The question is whether that process scales — at 200 employees it's manageable, at 500 it usually breaks. Talent is designed to systematise what's working rather than replace it.",
        },
        {
          objection: "Can we revisit this at renewal?",
          response: "We can, but I'd flag that if we start a Talent implementation 30 days before renewal, you won't see value before the next renewal cycle. Getting the conversation started now means the module is live and delivering ROI before we sit down to renew.",
        },
      ],
    },
  },
];

// ─── Hydrate accounts with computed fields ──────────────────────────────────

export const accounts: Account[] = rawAccounts.map((raw) => {
  // Spread modulesOwned to make it a mutable array (as const makes it readonly)
  const signals = { ...raw.signals, modulesOwned: [...raw.signals.modulesOwned] as import('@/types').ModuleName[] };
  const scoreComponents = computeScoreComponents(signals);
  const tier = computeTier(scoreComponents.total);
  const rec = getRecommendation(signals);

  return {
    ...raw,
    signals,
    score: scoreComponents.total,
    scoreComponents,
    tier,
    recommendedModule: rec.module,
    recommendedModuleReason: rec.reason,
  } as Account;
});

export function getAccountById(id: string): Account | undefined {
  return accounts.find((a) => a.id === id);
}
