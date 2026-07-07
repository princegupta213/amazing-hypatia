'use client';

import React, { createContext, useContext, useState } from 'react';

// ============================================================================
// 1. Interfaces for Canonical Memory (Project Brain) & Work (Operating Plan)
// ============================================================================

export interface ResearchData {
  competitors: string;
  swot: string;
  gap: string;
  tam: string;
}

export interface PrdData {
  objectives: string;
  userStories: string;
  criteria: string;
}

export interface ProjectBrain {
  productName: string;
  industry: string;
  vision: string;
  summary: string;
  targetUsers: string;
  northStar: string;
  successMetric: string;
  dependencies: string;
  constraints: string;
  risks: string[];
  glossary: { term: string; definition: string }[];
  decisions: { id: number; title: string; outcome: string }[];
  targetAudience: 'smb' | 'enterprise';
  decisionPreference: 'growth' | 'reliability' | 'profit';
  research: ResearchData;
  prd: PrdData;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface ChecklistItem {
  id: number;
  task: string;
  dept: string;
  done: boolean;
}

export interface TimelineEvent {
  id: number;
  recommendation: string;
  decision: 'Accepted' | 'Rejected';
  result: string;
  outcome: string;
  accuracy: string;
  timestamp: string;
}

export interface InboxAlert {
  id: number;
  time: string;
  title: string;
  type: 'Anomaly' | 'Conflict' | 'Escalate' | 'Timeline Shift';
  variant: 'danger' | 'warning' | 'violet' | 'default';
  description: string;
  evidence: string;
  confidence: number;
  options?: string[];
  resolved: boolean;
}

export interface OperatingPlan {
  mission: string;
  currentSprint: string;
  activeTasks: string[];
  completedTasks: string[];
  waitingForPM: string[];
  workingPreferences: string[];
  inboxAlerts: InboxAlert[];
  launchConfidence: number;
  experiments: {
    headlineA: string;
    headlineB: string;
    ctrA: string;
    ctrB: string;
  };
  trustTimeline: TimelineEvent[];
  checklist: ChecklistItem[];
  faqs: FAQItem[];
  launchStrategy: {
    valueProp: string;
    personas: string;
    pricingModel: string;
    channels: string;
  };
  messaging: {
    headline: string;
    emailSubject: string;
  };
}

export type ProjectStage = 'Uploading' | 'Processing' | 'Understanding' | 'Working';

export interface ProjectState {
  projectStage: ProjectStage;
  brain: ProjectBrain;
  plan: OperatingPlan;
  highlightedFields: string[];
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  dailyBriefOpen: boolean;
  consistencyImpact: {
    what: string;
    why: string;
    affected: string[];
  } | null;
}

// ============================================================================
// 2. Initial Defaults presets (LAMF MVP Context)
// ============================================================================

const defaultBrain: ProjectBrain = {
  productName: 'Loan Against Mutual Funds (LAMF)',
  industry: 'Fintech',
  vision: 'Enable retail investors to access instant credit lines without selling their investment portfolios.',
  summary: 'A secure, compliance-ready lending platform that integrates with asset registers and NBFC systems to evaluate collaterals and disburse funds.',
  targetUsers: 'Retail investors & active mutual fund holders seeking emergency credit.',
  northStar: 'First-time user loan disbursement activation rate.',
  successMetric: 'Activation rate > 35% within 14 days of sign-up.',
  dependencies: 'NBFC register API checks and regulatory compliance audits.',
  constraints: 'Strict interest rate capping rules and secure KYC mandates.',
  risks: [
    'Collateral asset valuation lag during high market volatility.',
    'Conversion drop-offs during long compliance KYC verification steps.'
  ],
  glossary: [
    { term: 'NBFC', definition: 'Non-Banking Financial Company acting as the primary credit ledger provider.' },
    { term: 'LTV', definition: 'Loan-to-Value ratio: The percentage of collateral asset value eligible for disbursement.' }
  ],
  decisions: [
    { id: 1, title: 'Bypass step 4 KYC fields', outcome: 'Pending approval' }
  ],
  targetAudience: 'smb',
  decisionPreference: 'growth',
  research: {
    competitors: 'Google Search, Apple Replay, Perplexity, Notion Canvas',
    swot: 'STRENGTHS: Deep context integration, automated checklist timelines.\nWEAKNESSES: Dependency on upstream PRD qualities.\nOPPORTUNITIES: Enterprise compliance expansion.\nTHREATS: Fast copier features from legacy project trackers.',
    gap: 'SMB teams seeking automated client reports with zero manual exports.',
    tam: 'Estimated $1.2B global TAM in project metadata alignments.'
  },
  prd: {
    objectives: 'Improve user activation rates by eliminating multi-step configuration wizards.',
    userStories: `- As a user, I want to paste my PRD so that Ava can audit consistency immediately.\n- As a PM, I want to approve pricing shifts directly from my inbox feed.`,
    criteria: `- Target shifts (SMB -> Enterprise) update GTM pricing structures.\n- Approved inbox decisions are logged to the Decision Timeline.`
  }
};

const defaultPlan: OperatingPlan = {
  mission: 'Launch LAMF MVP',
  currentSprint: 'Sprint 3: User Activation & Pricing Onboarding',
  activeTasks: [
    'Reviewing onboarding messaging and step 4 fields',
    'Auditing competitor loan disbursement LTV ranges',
    'Preparing support FAQ documentation'
  ],
  completedTasks: [
    'GTM strategy alignment draft',
    'Asset register connector integrations',
    'Compliance check framework config'
  ],
  waitingForPM: [
    'Approve onboarding flow layout revision',
    'Select pricing strategy B vs C',
    'Confirm security FAQ publication'
  ],
  workingPreferences: [
    'Optimize activation rate before long-term revenue targets.',
    'Prefer simple visual forms over multi-step forms.',
    'Authorize micro-conversions tests quickly.'
  ],
  inboxAlerts: [
    {
      id: 1,
      time: '9:15 AM',
      title: 'Ava detected 18% activation drop-off at Step 4 KYC onboarding.',
      type: 'Anomaly',
      variant: 'danger',
      description: 'Bypassing step 4 fields and deferring checks increases user onboarding. Expected lift: 84% → 91% conversion.',
      evidence: 'Step 4 completion fall of 18%',
      confidence: 81,
      resolved: false
    },
    {
      id: 2,
      time: '10:30 AM',
      title: 'Target audience set to Enterprise, but pricing is set to SMB self-serve tier ($29/mo).',
      type: 'Conflict',
      variant: 'warning',
      description: 'Enterprise targets require corporate annual pricing contracts. I suggest setting up the Enterprise Tiers ($499/mo) and updating related contracts.',
      evidence: 'Audience vs Pricing Mismatch',
      confidence: 90,
      resolved: false
    },
    {
      id: 3,
      time: '11:00 AM',
      title: 'Three GTM pricing strategies are viable. Please select project focus.',
      type: 'Escalate',
      variant: 'violet',
      description: 'Strategy B (Usage-based pricing) matches your preference for user growth, optimizing early adoption.',
      evidence: 'GTM pricing alternatives identified',
      confidence: 92,
      options: ['Strategy A', 'Strategy B', 'Strategy C'],
      resolved: false
    },
    {
      id: 4,
      time: '1:45 PM',
      title: 'NBFC sync API delayed. Adjusting launch checklists.',
      type: 'Timeline Shift',
      variant: 'default',
      description: 'Engineering reports a 5-day delay in NBFC register checks integration. I have automatically shifted CS training targets and launch checklists.',
      evidence: 'NBFC sync API delta: +5 days',
      confidence: 95,
      resolved: false
    }
  ],
  launchConfidence: 84,
  experiments: {
    headlineA: 'Instant credit against mutual funds',
    headlineB: 'Your investments, unlocked.',
    ctrA: '4.2% CTR',
    ctrB: '5.6% CTR'
  },
  trustTimeline: [
    { 
      id: 1, 
      recommendation: 'Delay launch by 5 days', 
      decision: 'Accepted', 
      result: 'Success Match',
      outcome: 'Launch success improved (+11% activation lift)',
      accuracy: 'Prediction matched outcome',
      timestamp: '09:12 AM'
    },
    { 
      id: 2, 
      recommendation: 'Request upfront payment details', 
      decision: 'Rejected', 
      result: 'Conversion decreased',
      outcome: 'Conversion dropped -6%',
      accuracy: 'Prediction matched outcome',
      timestamp: 'Yesterday'
    }
  ],
  checklist: [
    { id: 1, task: 'Scale asset verification sync servers', dept: 'Engineering', done: true },
    { id: 2, task: 'Deploy onboarding email triggers', dept: 'Marketing', done: false },
    { id: 3, task: 'Train support on collateral volatility limits', dept: 'Support', done: false }
  ],
  faqs: [
    {
      id: 1,
      question: 'How does Ava verify collateral values?',
      answer: 'Ava continuously audits your asset registers, fetches mutual fund LTV rates, and triggers margin alert notifications.'
    },
    {
      id: 2,
      question: 'Does this platform support multiple NBFC partners?',
      answer: 'Yes. Our infrastructure supports active NBFC partner registries, routing disbursements dynamically.'
    }
  ],
  launchStrategy: {
    valueProp: 'The proactive AI product teammate that GTM launch logistics, keeps checklists consistent, and escalates judgment.',
    personas: 'The Startup Founder / Lean PM: Overwhelmed by cross-departmental coordination, manual checklist updates, and copy consistency across channels.',
    pricingModel: 'Usage-based subscription starting at $29/mo tier.',
    channels: 'Product Hunt launch, HackerNews post, direct email list.'
  },
  messaging: {
    headline: 'Turn your PRD into a complete GTM launch plan in minutes.',
    emailSubject: 'Your annual Year in Sound has arrived! 🎧'
  }
};

const initialProjectState: ProjectState = {
  projectStage: 'Uploading',
  brain: defaultBrain,
  plan: defaultPlan,
  highlightedFields: [],
  toast: null,
  dailyBriefOpen: false,
  consistencyImpact: null
};

// ============================================================================
// 3. Context Context Definition
// ============================================================================

interface ProjectContextType {
  state: ProjectState;
  updateState: (updater: (prev: ProjectState) => ProjectState) => void;
  onboardPRD: (prdText: string) => void;
  startWorking: () => void;
  setTargetAudience: (audience: 'smb' | 'enterprise') => void;
  setDecisionPreference: (pref: 'growth' | 'reliability' | 'profit') => void;
  resetState: () => void;
  triggerToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function LaunchProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProjectState>(initialProjectState);

  const updateState = (updater: (prev: ProjectState) => ProjectState) => {
    setState(prev => updater(prev));
  };

  const triggerToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setState(prev => ({
      ...prev,
      toast: { message, type }
    }));
    setTimeout(() => {
      setState(prev => {
        if (prev.toast?.message === message) {
          return { ...prev, toast: null };
        }
        return prev;
      });
    }, 2800);
  };

  const resetState = () => {
    setState(initialProjectState);
    setTimeout(() => {
      triggerToast('Ava reset GTM workspace to defaults.', 'info');
    }, 50);
  };

  // Simulates reading the PRD and extracting content
  const onboardPRD = (prdText: string) => {
    setState(prev => ({
      ...prev,
      projectStage: 'Processing'
    }));

    // Extract details based on pasted text keywords
    setTimeout(() => {
      setState(prev => {
        const text = prdText.toLowerCase();
        let inferredName = 'My Product Platform';
        let inferredIndustry = 'General SaaS';
        let inferredMetric = 'User Activation Rate';
        let inferredGoal = 'Activation > 35%';
        let inferredDependency = 'Product deployment';

        // 1. Defaults values
        let researchVal = { ...prev.brain.research };
        let prdVal = { ...prev.brain.prd };
        let strategyVal = { ...prev.plan.launchStrategy };
        let checklistVal = [...prev.plan.checklist];
        let faqsVal = [...prev.plan.faqs];
        let experimentsVal = { ...prev.plan.experiments };
        let alertsVal = [...prev.plan.inboxAlerts];
        let completedVal = [...prev.plan.completedTasks];
        let activeVal = [...prev.plan.activeTasks];

        // 2. Fintech Keyword Segment
        if (text.includes('mutual') || text.includes('loan') || text.includes('finance') || text.includes('fintech')) {
          inferredName = 'Loan Against Mutual Funds (LAMF)';
          inferredIndustry = 'Fintech';
          inferredMetric = 'First-time user disbursement rate';
          inferredGoal = 'Disbursements > 35%';
          inferredDependency = 'NBFC partner compliance registries';
          
          researchVal = {
            competitors: 'Google Search, Apple Replay, Perplexity, Notion Canvas',
            swot: 'STRENGTHS: Deep context integration, automated checklist timelines.\nWEAKNESSES: Dependency on upstream PRD qualities.\nOPPORTUNITIES: Enterprise compliance expansion.\nTHREATS: Fast copier features from legacy project trackers.',
            gap: 'SMB teams seeking automated client reports with zero manual exports.',
            tam: 'Estimated $1.2B global TAM in project metadata alignments.'
          };
          prdVal = {
            objectives: 'Improve user activation rates by eliminating multi-step configuration wizards.',
            userStories: `- As a user, I want to paste my PRD so that Ava can audit consistency immediately.\n- As a PM, I want to approve pricing shifts directly from my inbox feed.`,
            criteria: `- Target shifts (SMB -> Enterprise) update GTM pricing structures.\n- Approved inbox decisions are logged to the Decision Timeline.`
          };
          strategyVal = {
            valueProp: 'The proactive AI product teammate that GTM launch logistics, keeps checklists consistent, and escalates judgment.',
            personas: 'The Startup Founder / Lean PM: Overwhelmed by cross-departmental coordination, manual checklist updates, and copy consistency across channels.',
            pricingModel: 'Usage-based subscription starting at $29/mo tier.',
            channels: 'Product Hunt launch, HackerNews post, direct email list.'
          };
          checklistVal = [
            { id: 1, task: 'Scale asset verification sync servers', dept: 'Engineering', done: true },
            { id: 2, task: 'Deploy onboarding email triggers', dept: 'Marketing', done: false },
            { id: 3, task: 'Train support on collateral volatility limits', dept: 'Support', done: false }
          ];
          faqsVal = [
            { id: 1, question: 'How does Ava verify collateral values?', answer: 'Ava continuously audits your asset registers, fetches mutual fund LTV rates, and triggers margin alert notifications.' },
            { id: 2, question: 'Does this platform support multiple NBFC partners?', answer: 'Yes. Our infrastructure supports active NBFC partner registries, routing disbursements dynamically.' }
          ];
          experimentsVal = {
            headlineA: 'Instant credit against mutual funds',
            headlineB: 'Your investments, unlocked.',
            ctrA: '4.2% CTR',
            ctrB: '5.6% CTR'
          };
          alertsVal = [
            { id: 1, time: '9:15 AM', title: 'Ava detected 18% activation drop-off at Step 4 KYC onboarding.', type: 'Anomaly', variant: 'danger', description: 'Bypassing step 4 fields and deferring checks increases user onboarding.', evidence: 'Step 4 drop: 18%', confidence: 81, resolved: false },
            { id: 2, time: '10:30 AM', title: 'Target audience set to Enterprise, but pricing is set to SMB self-serve tier ($29/mo).', type: 'Conflict', variant: 'warning', description: 'Enterprise targets require corporate annual pricing contracts.', evidence: 'Audience vs Pricing Mismatch', confidence: 90, resolved: false }
          ];
        } 
        // 3. Healthcare Keyword Segment
        else if (text.includes('health') || text.includes('medical') || text.includes('clinical') || text.includes('patient')) {
          inferredName = 'MedFlow Clinical Portal';
          inferredIndustry = 'Healthcare';
          inferredMetric = 'Clinical record sync latency';
          inferredGoal = 'Sync time < 500ms';
          inferredDependency = 'HIPAA audit clearance certificates';

          researchVal = {
            competitors: 'Epic Systems, Cerner EHR, Athenahealth',
            swot: 'STRENGTHS: Secure patient charts, real-time sync.\nWEAKNESSES: Strict compliance validation queues.\nOPPORTUNITIES: Automated EHR integration.\nTHREATS: Severe fines for compliance breaches.',
            gap: 'Clinical teams wanting fast sync under 500ms with zero EHR manual data entry.',
            tam: 'Estimated $4.8B health-tech sync market.'
          };
          prdVal = {
            objectives: 'Achieve patient portal sync latency below 500ms while maintaining full compliance audits.',
            userStories: `- As a clinician, I want to review clinical logs so that I can diagnose patients instantly.\n- As an auditor, I want to download compliance logs for HIPAA audits.`,
            criteria: `- Sync latency is strictly monitored and alerted if > 500ms.\n- Audit logs are encrypted and stored in secure VPCs.`
          };
          strategyVal = {
            valueProp: 'The compliance-first medical portal coordinate that automates clinical records integration.',
            personas: 'Clinical Director / Lead Auditor: Obsessed with patient data safety, HIPAA regulations, and latency.',
            pricingModel: 'Enterprise site license starting at $2,500/month.',
            channels: 'Medical conferences, HIPAA compliance registry portals, direct hospital sales.'
          };
          checklistVal = [
            { id: 1, task: 'Conduct HIPAA penetration audit', dept: 'Legal', done: true },
            { id: 2, task: 'Sync FHIR record APIs with hospital network', dept: 'Engineering', done: false },
            { id: 3, task: 'Train hospital staff on patient portal usage', dept: 'Support', done: false }
          ];
          faqsVal = [
            { id: 1, question: 'Is this platform HIPAA compliant?', answer: 'Yes, our database is fully encrypted at rest and in transit, backing up to secure VPC clusters.' },
            { id: 2, question: 'How does clinical record sync work?', answer: 'We connect directly to EHR registers using HL7/FHIR protocols.' }
          ];
          experimentsVal = {
            headlineA: 'Clinical records synced instantly.',
            headlineB: 'HIPAA-compliant patient portals.',
            ctrA: '1.2% CTR',
            ctrB: '2.8% CTR'
          };
          alertsVal = [
            { id: 1, time: '9:15 AM', title: 'Ava detected a HIPAA compliance audit log failure on node-2.', type: 'Anomaly', variant: 'danger', description: 'Bypassing node-2 or locking access to secure database. I suggest locking access and re-running audits.', evidence: 'HIPAA audit fail', confidence: 99, resolved: false },
            { id: 2, time: '10:30 AM', title: 'VPC server latency is 720ms, which exceeds the 500ms GTM target.', type: 'Conflict', variant: 'warning', description: 'This violates GTM criteria. I suggest deploying edge replication points to optimize routing.', evidence: 'Latency > 500ms', confidence: 92, resolved: false }
          ];
          completedVal = [
            'HL7/FHIR basic connector configuration',
            'VPC security network layout setup',
            'Legal review of patient consent templates'
          ];
          activeVal = [
            'Resolving node-2 audit log configurations',
            'Optimizing regional edge replica latencies',
            'Preparing physician onboarding guidelines'
          ];
        } 
        // 4. Gaming Keyword Segment
        else if (text.includes('game') || text.includes('gaming') || text.includes('retention') || text.includes('player')) {
          inferredName = 'RealmQuest MMO';
          inferredIndustry = 'Gaming';
          inferredMetric = 'D30 player retention quotient';
          inferredGoal = 'D30 retention > 15%';
          inferredDependency = 'In-game virtual economy servers';

          researchVal = {
            competitors: 'Steam, Roblox, Epic Games Store',
            swot: 'STRENGTHS: Highly engaging loops, virtual asset rewards.\nWEAKNESSES: High player drop-offs on day 30.\nOPPORTUNITIES: Direct microtransaction integrations.\nTHREATS: Player churn to competing seasonal updates.',
            gap: 'Casual gamers seeking immersive MMO rewards with zero pay-to-win mechanics.',
            tam: 'Estimated $8.5B virtual economy segments.'
          };
          prdVal = {
            objectives: 'Improve day 30 player retention by introducing daily quest achievements and in-game economy items.',
            userStories: `- As a player, I want to complete daily quests to earn virtual coin rewards.\n- As a guild master, I want to trade virtual items securely.`,
            criteria: `- Player retention is tracked daily.\n- Economy transactions are signed and verified.`
          };
          strategyVal = {
            valueProp: 'The immersive fantasy MMO that balances daily quest incentives and in-game trading economies.',
            personas: 'Casual/Mid-core MMO Gamers: Seeking seasonal events, daily quest content, and fair trades.',
            pricingModel: 'Free-to-play with optional in-game cosmetics microtransactions.',
            channels: 'Twitch streaming campaigns, Discord communities, Reddit gaming announcements.'
          };
          checklistVal = [
            { id: 1, task: 'Deploy seasonal quest servers', dept: 'Engineering', done: true },
            { id: 2, task: 'Launch closed-beta Twitch drop events', dept: 'Marketing', done: false },
            { id: 3, task: 'Verify economy trade database balance', dept: 'Support', done: false }
          ];
          faqsVal = [
            { id: 1, question: 'Are there pay-to-win items in this game?', answer: 'No, all purchases are cosmetic-only (skins, animations, mounts).' },
            { id: 2, question: 'How are virtual items traded?', answer: 'Trades occur in-game via our secure signed trade exchange ledger.' }
          ];
          experimentsVal = {
            headlineA: 'Forge your legacy in RealmQuest.',
            headlineB: 'Claim your daily rewards now.',
            ctrA: '5.2% CTR',
            ctrB: '8.6% CTR'
          };
          alertsVal = [
            { id: 1, time: '9:15 AM', title: 'Ava detected player retention drop-off of 14% at Level 5 quest.', type: 'Anomaly', variant: 'danger', description: 'Level 5 boss is currently too difficult for casual players. I recommend reducing difficulty by 15%.', evidence: 'Level 5 drop: 14%', confidence: 88, resolved: false },
            { id: 2, time: '10:30 AM', title: 'In-game trading volume exceeds normal threshold (potential trade loop exploit).', type: 'Conflict', variant: 'warning', description: 'Trade exploit detected on server-4. I suggest temporarily pausing item trades on server-4.', evidence: 'Exploit alert', confidence: 96, resolved: false }
          ];
          completedVal = [
            'Level 1-4 quest paths design draft',
            'Twitch API overlay webhook test',
            'Skins cosmetics asset packing'
          ];
          activeVal = [
            'Balancing Level 5 quest boss difficulty',
            'Patching trade transactions loop on server-4',
            'Reviewing seasonal events quest schedules'
          ];
        }

        const updatedBrain: ProjectBrain = {
          ...prev.brain,
          productName: inferredName,
          industry: inferredIndustry,
          summary: `An automated, proactive digital system designed to coordinate ${inferredIndustry.toLowerCase()} operations and track objectives.`,
          northStar: inferredMetric,
          successMetric: inferredGoal,
          dependencies: inferredDependency,
          research: researchVal,
          prd: prdVal
        };

        const updatedPlan: OperatingPlan = {
          ...prev.plan,
          mission: `Launch ${inferredName} MVP`,
          currentSprint: `Sprint 1: Core ${inferredMetric} Setup`,
          launchStrategy: strategyVal,
          checklist: checklistVal,
          faqs: faqsVal,
          experiments: experimentsVal,
          inboxAlerts: alertsVal,
          completedTasks: completedVal,
          activeTasks: activeVal
        };

        return {
          ...prev,
          projectStage: 'Understanding',
          brain: updatedBrain,
          plan: updatedPlan
        };
      });
    }, 1800);
  };

  const startWorking = () => {
    setState(prev => ({
      ...prev,
      projectStage: 'Working',
      dailyBriefOpen: true
    }));
    setTimeout(() => {
      triggerToast('Ava has successfully onboarded and started work.', 'success');
    }, 50);
  };

  // Centralized Consistency Engine (Target Audience Shifts)
  const setTargetAudience = (audience: 'smb' | 'enterprise') => {
    setState(prev => {
      if (prev.brain.targetAudience === audience) return prev;

      const fieldsToHighlight = ['personas', 'messaging', 'pricing', 'faqs', 'checklist', 'kpis', 'risks', 'timeline'];

      const updatedBrain = { ...prev.brain, targetAudience: audience };
      const updatedPlan = { ...prev.plan };

      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (audience === 'enterprise') {
        updatedPlan.launchStrategy = {
          valueProp: `The enterprise-ready ${prev.brain.productName} teammate that automates regulatory compliance workflows and secures data registers.`,
          personas: 'Director of Compliance / VP of Product: Focused on secure auditing, custom SLAs, and secure private cloud deployments.',
          pricingModel: 'Custom annual contract starting at $15,000/year (billed annually).',
          channels: 'Gartner review portals, Enterprise sales enablement campaigns, Direct outreach.'
        };
        updatedPlan.messaging = {
          headline: 'Automate checkpoints and audit product alignments securely.',
          emailSubject: 'Review the Q3 Compliance Audit & Enablement Pack 🛡️'
        };
        updatedPlan.faqs = [
          {
            id: 1,
            question: 'Is Ava compliant with corporate security audits?',
            answer: 'Yes, Ava is fully SOC2 Type II compliant, offers single-sign-on (SSO), and encrypts metadata in-transit.'
          },
          {
            id: 2,
            question: 'Can we run private cloud deployments?',
            answer: 'Yes, our architecture supports secure self-hosted VPC clusters on AWS and Google Cloud.'
          }
        ];
        updatedPlan.checklist = [
          { id: 1, task: 'Complete SOC2 compliance security check', dept: 'Legal', done: true },
          { id: 2, task: 'Brief customer support on enterprise SLAs', dept: 'Support', done: false },
          { id: 3, task: 'Deploy secure VPC clusters', dept: 'Engineering', done: false }
        ];
        updatedPlan.experiments = {
          headlineA: 'Automate enterprise alignment',
          headlineB: 'The compliance-ready Product Employee',
          ctrA: '1.8% conversion',
          ctrB: '3.4% conversion'
        };
        updatedPlan.launchConfidence = 85;

        updatedPlan.trustTimeline.unshift({
          id: Date.now(),
          recommendation: 'Shift Target Audience to Enterprise',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'All GTM documents updated',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });

        updatedPlan.inboxAlerts.push({
          id: Date.now(),
          time: getFormattedTime(),
          title: 'Target Audience changed to Enterprise. All GTM assets aligned.',
          type: 'Conflict',
          variant: 'violet',
          description: 'I have automatically updated Value Propositions, Personas, Pricing ($29/mo → $15k/yr), Security FAQs, and Compliance Checklists.',
          evidence: 'Consistency Engine Align',
          confidence: 100,
          resolved: false
        });
      } else {
        // SMB defaults
        updatedPlan.launchStrategy = {
          valueProp: 'The proactive AI product teammate that GTM launch logistics, keeps checklists consistent, and escalates judgment.',
          personas: 'The Startup Founder / Lean PM: Overwhelmed by cross-departmental coordination, manual checklist updates, and copy consistency across channels.',
          pricingModel: 'Usage-based subscription starting at $29/mo tier.',
          channels: 'Product Hunt launch, HackerNews post, direct email list.'
        };
        updatedPlan.messaging = {
          headline: 'Turn your PRD into a complete GTM launch plan in minutes.',
          emailSubject: 'Your annual Year in Sound has arrived! 🎧'
        };
        updatedPlan.faqs = [
          {
            id: 1,
            question: 'How does Ava integrate with our project tools?',
            answer: 'Ava is completely autonomous, auditing your PRDs in real-time, syncing timelines automatically, and highlighting target shifts.'
          },
          {
            id: 2,
            question: 'Does Ava require manual developer setup?',
            answer: 'No developer setup is needed. You simply drag and drop your PRD, and Ava begins executing tasks on her own.'
          }
        ];
        updatedPlan.checklist = [
          { id: 1, task: 'Scale asset verification sync servers', dept: 'Engineering', done: true },
          { id: 2, task: 'Deploy onboarding email triggers', dept: 'Marketing', done: false },
          { id: 3, task: 'Train support on collateral volatility limits', dept: 'Support', done: false }
        ];
        updatedPlan.experiments = {
          headlineA: 'Instant credit against mutual funds',
          headlineB: 'Your investments, unlocked.',
          ctrA: '4.2% CTR',
          ctrB: '5.6% CTR'
        };
        updatedPlan.launchConfidence = 89;

        updatedPlan.trustTimeline.unshift({
          id: Date.now(),
          recommendation: 'Shift Target Audience to SMB',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'All GTM documents updated',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      }

      setTimeout(() => {
        setState(current => ({
          ...current,
          highlightedFields: [],
          consistencyImpact: null
        }));
      }, 6000);

      return {
        ...prev,
        brain: updatedBrain,
        plan: updatedPlan,
        highlightedFields: fieldsToHighlight,
        consistencyImpact: {
          what: `Target Audience shifted to ${audience === 'enterprise' ? 'Enterprise' : 'SMB'}`,
          why: audience === 'enterprise' 
            ? 'To align pricing, security audits, and deployment specifications with corporate procurement.'
            : 'To align simple pricing structures and self-serve checklists with startup operations.',
          affected: ['Go-To-Market Pricing', 'Compliance Checklists', 'Support FAQs', 'Launch Strategy']
        },
        toast: {
          message: `Ava aligned GTM assets to ${audience === 'enterprise' ? 'Enterprise' : 'SMB'} segment.`,
          type: 'success'
        }
      };
    });
  };

  // Centralized Consistency Engine (Decision Preference Shifts)
  const setDecisionPreference = (pref: 'growth' | 'reliability' | 'profit') => {
    setState(prev => {
      if (prev.brain.decisionPreference === pref) return prev;

      const fieldsToHighlight = ['pricing', 'messaging', 'inbox', 'kpis', 'risks', 'timeline'];

      const updatedBrain = { ...prev.brain, decisionPreference: pref };
      const updatedPlan = { ...prev.plan };

      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (pref === 'growth') {
        updatedPlan.launchStrategy.pricingModel = 'Usage-based subscription starting at $29/mo tier.';
        updatedPlan.messaging.headline = `Maximize disbursement volume and target early ${prev.brain.industry.toLowerCase()} user growth.`;
        updatedPlan.messaging.emailSubject = 'Ready to unlock your collateral assets instantly? 🎧';
        updatedPlan.launchConfidence = 84;
        updatedPlan.trustTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Growth First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized GTM pricing for user growth',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (pref === 'reliability') {
        updatedPlan.launchStrategy.pricingModel = 'High-adoption tiered subscription backed by compliance guarantees.';
        updatedPlan.messaging.headline = `Audit regulatory compliance checkpoints and coordinate assets securely.`;
        updatedPlan.messaging.emailSubject = 'Review the Compliance Audit & Operations Guide 🛡️';
        updatedPlan.launchConfidence = 95;
        updatedPlan.trustTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Reliability First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized GTM pricing for security audits',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (pref === 'profit') {
        updatedPlan.launchStrategy.pricingModel = 'Premium custom contracts with mandatory SLA integration.';
        updatedPlan.messaging.headline = `Optimize transaction margins and contract values autonomously.`;
        updatedPlan.messaging.emailSubject = 'Unlock Custom Margin & Enterprise SLA Packs 💼';
        updatedPlan.launchConfidence = 78;
        updatedPlan.trustTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Profit First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized GTM pricing for margin value',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      }

      updatedPlan.inboxAlerts.push({
        id: Date.now(),
        time: getFormattedTime(),
        title: `Decision Preference set to ${pref === 'growth' ? 'Growth' : pref === 'reliability' ? 'Reliability' : 'Profit'} First.`,
        type: 'Conflict',
        variant: 'default',
        description: `I have automatically updated target KPIs, GTM pricing models, and revised outreach copies to align with this strategic focus.`,
        evidence: 'Strategic Preference Alignment',
        confidence: 100,
        resolved: false
      });

      setTimeout(() => {
        setState(current => ({
          ...current,
          highlightedFields: [],
          consistencyImpact: null
        }));
      }, 6000);

      return {
        ...prev,
        brain: updatedBrain,
        plan: updatedPlan,
        highlightedFields: fieldsToHighlight,
        consistencyImpact: {
          what: `Preference changed to ${pref === 'growth' ? 'Growth' : pref === 'reliability' ? 'Reliability' : 'Profit'} First`,
          why: `To reprioritize GTM campaigns and align disbursement KPIs with ${pref === 'growth' ? 'user volume growth' : pref === 'reliability' ? 'safety audit uptime' : 'margin profit monetization'}.`,
          affected: ['Launch Strategy Pricing Model', 'Outreach messaging headlines', 'Launch Confidence levels']
        },
        toast: {
          message: `Ava aligned KPI target to ${pref === 'growth' ? 'Growth' : pref === 'reliability' ? 'Reliability' : 'Profit'} First.`,
          type: 'info'
        }
      };
    });
  };

  return (
    <ProjectContext.Provider value={{ 
      state, 
      updateState, 
      onboardPRD, 
      startWorking, 
      setTargetAudience, 
      setDecisionPreference, 
      resetState, 
      triggerToast 
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useLaunch() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useLaunch must be used within a LaunchProvider');
  }
  return context;
}
