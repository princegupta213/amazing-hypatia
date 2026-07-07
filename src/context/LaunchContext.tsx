'use client';

import React, { createContext, useContext, useState } from 'react';

// 1. Interfaces for Centralized State
export interface CurrentGoalData {
  title: string;
  targetMetric: string;
  deadline: string;
  progress: number;
  blockedBy: string;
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

export interface LaunchState {
  targetAudience: 'smb' | 'enterprise';
  decisionPreference: 'growth' | 'reliability' | 'profit';
  highlightedFields: string[];
  mission: string;
  currentGoal: CurrentGoalData;
  workingOn: string[];
  completed: string[];
  waitingForYou: string[];
  workingPreferences: string[];
  beforeYouLeaveToday: string;
  inboxAlerts: InboxAlert[];
  research: {
    competitors: string;
    swot: string;
    gap: string;
    tam: string;
  };
  prd: {
    objectives: string;
    userStories: string;
    criteria: string;
  };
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
  faqs: FAQItem[];
  checklist: ChecklistItem[];
  experiments: {
    headlineA: string;
    headlineB: string;
    ctrA: string;
    ctrB: string;
  };
  trustTimeline: TimelineEvent[];
  launchConfidence: number;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
}

// 2. Initial State presets
const initialLaunchState: LaunchState = {
  targetAudience: 'smb',
  decisionPreference: 'growth',
  highlightedFields: [],
  toast: null,
  mission: 'Launch LAMF MVP',
  currentGoal: {
    title: 'Launch LAMF MVP',
    targetMetric: 'Activation > 35%',
    deadline: '25 July',
    progress: 72,
    blockedBy: 'Pricing Decision'
  },
  workingOn: [
    'Updating onboarding messaging',
    'Reviewing competitor pricing',
    'Preparing support documentation',
    'Monitoring activation experiment'
  ],
  completed: [
    'GTM strategy',
    'Sales enablement',
    'FAQ generation',
    'Competitor analysis'
  ],
  waitingForYou: [
    'Choose pricing strategy',
    'Approve rollout',
    'Review support messaging'
  ],
  workingPreferences: [
    'Prefer phased launches',
    'Optimize activation before revenue',
    'Prefer concise messaging',
    'Usually approve experiments quickly'
  ],
  beforeYouLeaveToday: 'I will monitor the launch, refresh experiments, watch support, and prepare the founder summary. I\'ll notify you only if I need a decision.',
  inboxAlerts: [
    {
      id: 1,
      time: '9:15 AM',
      title: 'I investigated yesterday\'s activation drop. Root cause appears to be onboarding friction.',
      type: 'Anomaly',
      variant: 'danger',
      description: 'Updating the onboarding flow to bypass step 4 will decrease checkout friction. Expected success probability lift: 84% → 91%.',
      evidence: '18% fall in step 4 completions',
      confidence: 81,
      resolved: false
    },
    {
      id: 2,
      time: '10:30 AM',
      title: 'Target audience changed to Enterprise, but pricing is set to SMB self-serve tier ($29/mo).',
      type: 'Conflict',
      variant: 'warning',
      description: 'Enterprise alignment requires custom contracts or annual tiers. I suggest setting up the Enterprise Pricing model ($499/mo) and updating related sales decks.',
      evidence: 'Audience vs Pricing Mismatch',
      confidence: 90,
      resolved: false
    },
    {
      id: 3,
      time: '11:00 AM',
      title: 'Three pricing strategies remain viable. Please decide company direction.',
      type: 'Escalate',
      variant: 'violet',
      description: 'Strategy B (Usage-based pricing) prioritizes long-term product adoption over short-term revenue spikes, aligning with your working preferences.',
      evidence: 'Multiple viable pricing strategies identified',
      confidence: 92,
      options: ['Strategy A', 'Strategy B', 'Strategy C'],
      resolved: false
    },
    {
      id: 4,
      time: '1:45 PM',
      title: 'Engineering delay detected. Launch timelines rescheduled.',
      type: 'Timeline Shift',
      variant: 'default',
      description: 'Engineering delayed the beta release timeline by 5 days. I\'ve auto-shifted timeline targets, CS training checklists, and marketing targets.',
      evidence: 'Timeline delta: +5 days',
      confidence: 95,
      resolved: false
    }
  ],
  research: {
    competitors: 'Google Search, Apple Replay, Perplexity, Notion Canvas',
    swot: 'STRENGTHS: Deep context integration, automated checklist timelines.\nWEAKNESSES: Dependency on upstream PRD qualities.\nOPPORTUNITIES: Enterprise compliance expansion.\nTHREATS: Fast copier features from legacy project trackers.',
    gap: 'SMB teams seeking automated client reports with zero manual exports.',
    tam: 'Estimated $1.2B global TAM in project metadata alignments.'
  },
  prd: {
    objectives: 'Improve post-launch user activation rates by eliminating multi-step configuration wizards.',
    userStories: `- As a user, I want to paste my PRD so that Ava can audit consistency immediately.\n- As a PM, I want to approve pricing shifts directly from my inbox feed.`,
    criteria: `- Triggering target shifts (SMB -> Enterprise) updates positioning within 100ms.\n- Inbox approvals update GTM copy and create Decision Memory entries.`
  },
  launchStrategy: {
    valueProp: 'The proactive AI product teammate that owns launch logistics, keeps artifacts consistent, and escalates judgment.',
    personas: 'The Startup Founder / Lean PM: Overwhelmed by cross-departmental coordination, manual checklist updates, and copy consistency across channels.',
    pricingModel: 'Usage-based subscription starting at $29/mo tier.',
    channels: 'Product Hunt launch, HackerNews post, direct email list.'
  },
  messaging: {
    headline: 'Turn your PRD into a complete GTM launch plan in minutes.',
    emailSubject: 'Your annual Year in Sound has arrived! 🎧'
  },
  faqs: [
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
  ],
  checklist: [
    { id: 1, task: 'Scale WebSocket sync servers', dept: 'Engineering', done: true },
    { id: 2, task: 'Deploy email and push triggers', dept: 'Marketing', done: false },
    { id: 3, task: 'Brief customer support on GDPR privacy keys', dept: 'Support', done: false }
  ],
  experiments: {
    headlineA: 'Launch products faster',
    headlineB: 'Your AI Launch Employee',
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
  launchConfidence: 84
};

// 3. Context Definition
interface LaunchContextType {
  state: LaunchState;
  updateState: (updater: (prev: LaunchState) => LaunchState) => void;
  setTargetAudience: (audience: 'smb' | 'enterprise') => void;
  setDecisionPreference: (pref: 'growth' | 'reliability' | 'profit') => void;
  resetState: () => void;
  triggerToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const LaunchContext = createContext<LaunchContextType | undefined>(undefined);

export function LaunchProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LaunchState>(initialLaunchState);

  const updateState = (updater: (prev: LaunchState) => LaunchState) => {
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
    setState(initialLaunchState);
    // Trigger reset toast asynchronously
    setTimeout(() => {
      triggerToast('Ava reset GTM workspace to defaults.', 'info');
    }, 50);
  };

  // Centralized Deterministic Rules for the Consistency Engine (Target Audience Shift)
  const setTargetAudience = (audience: 'smb' | 'enterprise') => {
    setState(prev => {
      if (prev.targetAudience === audience) return prev;

      const fieldsToHighlight = ['personas', 'messaging', 'pricing', 'faqs', 'checklist', 'kpis', 'risks', 'timeline'];

      // Deterministic conversions
      let updatedGoal = { ...prev.currentGoal };
      let updatedStrategy = { ...prev.launchStrategy };
      let updatedMessaging = { ...prev.messaging };
      let updatedFaqs = [...prev.faqs];
      let updatedChecklist = [...prev.checklist];
      let updatedExperiments = { ...prev.experiments };
      const updatedTimeline = [...prev.trustTimeline];
      let updatedConfidence = prev.launchConfidence;
      const updatedInbox = [...prev.inboxAlerts];

      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (audience === 'enterprise') {
        updatedGoal = {
          title: 'Launch LAMF Enterprise',
          targetMetric: 'Contract Sign-offs > 85%',
          deadline: '15 September',
          progress: 48,
          blockedBy: 'SOC2 Security Compliance Audit'
        };
        updatedStrategy = {
          valueProp: 'The enterprise-ready digital teammate that automates SOC2 checklist items, schedules team readiness sessions, and secures deployment logs.',
          personas: 'The Director of Product / VP of Operations: Focused on compliance, security requirements, and custom deployments.',
          pricingModel: 'Custom annual contract starting at $15,000/year (billed annually).',
          channels: 'Gartner review portal, enterprise sales enablement campaigns, direct outreach.'
        };
        updatedMessaging = {
          headline: 'Automate SOC2 checkpoints and cross-functional product alignments securely.',
          emailSubject: 'Review the Q3 Compliance Audit & Enablement Pack 🛡️'
        };
        updatedFaqs = [
          {
            id: 1,
            question: 'Does Ava satisfy enterprise security audits?',
            answer: 'Yes, Ava is fully SOC2 Type II compliant, offers single-sign-on (SSO), and encrypts data in-transit.'
          },
          {
            id: 2,
            question: 'Can we run Ava on private cloud infrastructure?',
            answer: 'Yes, Ava supports self-hosted VPC deployments on AWS and Google Cloud with custom data retention policies.'
          }
        ];
        updatedChecklist = [
          { id: 1, task: 'Complete SOC2 compliance security audit', dept: 'Legal', done: true },
          { id: 2, task: 'Conduct Sales Enablement training workshop', dept: 'Sales', done: false },
          { id: 3, task: 'Deploy secure VPC clusters', dept: 'Engineering', done: false }
        ];
        updatedExperiments = {
          headlineA: 'Automate enterprise alignment',
          headlineB: 'The SOC2-ready Product Employee',
          ctrA: '1.8% conversion',
          ctrB: '3.4% conversion'
        };
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Shift Target Audience to Enterprise',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'All GTM deliverables updated',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
        updatedConfidence = 85;

        updatedInbox.push({
          id: Date.now(),
          time: getFormattedTime(),
          title: 'Target Audience changed to Enterprise. Consistency Engine synchronized all artifacts.',
          type: 'Conflict',
          variant: 'violet',
          description: 'I have automatically updated Value Propositions, Personas, Pricing ($29/mo → $15k/yr), Security FAQs, and SOC2 Checklists.',
          evidence: 'Consistency Engine Align',
          confidence: 100,
          resolved: false
        });
      } else {
        updatedGoal = {
          title: 'Launch LAMF MVP',
          targetMetric: 'Activation > 35%',
          deadline: '25 July',
          progress: 72,
          blockedBy: 'Pricing Decision'
        };
        updatedStrategy = {
          valueProp: 'The proactive AI product teammate that owns launch logistics, keeps artifacts consistent, and escalates judgment.',
          personas: 'The Startup Founder / Lean PM: Overwhelmed by cross-departmental coordination, manual checklist updates, and copy consistency across channels.',
          pricingModel: 'Usage-based subscription starting at $29/mo tier.',
          channels: 'Product Hunt launch, HackerNews post, direct email list.'
        };
        updatedMessaging = {
          headline: 'Turn your PRD into a complete GTM launch plan in minutes.',
          emailSubject: 'Your annual Year in Sound has arrived! 🎧'
        };
        updatedFaqs = [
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
        updatedChecklist = [
          { id: 1, task: 'Scale WebSocket sync servers', dept: 'Engineering', done: true },
          { id: 2, task: 'Deploy email and push triggers', dept: 'Marketing', done: false },
          { id: 3, task: 'Brief customer support on GDPR privacy keys', dept: 'Support', done: false }
        ];
        updatedExperiments = {
          headlineA: 'Launch products faster',
          headlineB: 'Your AI Launch Employee',
          ctrA: '4.2% CTR',
          ctrB: '5.6% CTR'
        };
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Shift Target Audience to SMB',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'All GTM deliverables updated',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
        updatedConfidence = 89;
      }

      setTimeout(() => {
        setState(current => ({
          ...current,
          highlightedFields: []
        }));
      }, 1500);

      return {
        ...prev,
        targetAudience: audience,
        highlightedFields: fieldsToHighlight,
        currentGoal: updatedGoal,
        mission: audience === 'enterprise' ? 'Launch LAMF Enterprise' : 'Launch LAMF MVP',
        launchStrategy: updatedStrategy,
        messaging: updatedMessaging,
        faqs: updatedFaqs,
        checklist: updatedChecklist,
        experiments: updatedExperiments,
        trustTimeline: updatedTimeline,
        launchConfidence: updatedConfidence,
        inboxAlerts: updatedInbox
      };
    });
  };

  // Centralized Deterministic Rules for the Decision Preference Shifts
  const setDecisionPreference = (pref: 'growth' | 'reliability' | 'profit') => {
    setState(prev => {
      if (prev.decisionPreference === pref) return prev;

      const fieldsToHighlight = ['pricing', 'messaging', 'inbox', 'kpis', 'risks', 'timeline'];

      const updatedGoal = { ...prev.currentGoal };
      const updatedStrategy = { ...prev.launchStrategy };
      const updatedMessaging = { ...prev.messaging };
      let updatedConfidence = prev.launchConfidence;
      const updatedTimeline = [...prev.trustTimeline];
      const updatedInbox = [...prev.inboxAlerts];

      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (pref === 'growth') {
        updatedGoal.targetMetric = 'Activation > 35%';
        updatedGoal.blockedBy = 'Pricing Decision';
        updatedStrategy.pricingModel = 'Usage-based subscription starting at $29/mo tier.';
        updatedMessaging.headline = 'Turn your PRD into a complete GTM launch plan in minutes.';
        updatedMessaging.emailSubject = 'Your annual Year in Sound has arrived! 🎧';
        updatedConfidence = 84;
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Growth First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized for Activation metrics',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (pref === 'reliability') {
        updatedGoal.targetMetric = 'Canary Uptime > 99.99%';
        updatedGoal.blockedBy = 'SOC2 Security Compliance Audit';
        updatedStrategy.pricingModel = 'High-adoption tiered subscription with SOC2 security guarantees.';
        updatedMessaging.headline = 'Automate SOC2 checkpoints and cross-functional product alignments securely.';
        updatedMessaging.emailSubject = 'Review the Q3 Compliance Audit & Enablement Pack 🛡️';
        updatedConfidence = 95;
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Reliability First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized for Security and Compliance',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (pref === 'profit') {
        updatedGoal.targetMetric = 'Average Contract Value > $25,000';
        updatedGoal.blockedBy = 'Executive SLA contract sign-off';
        updatedStrategy.pricingModel = 'Enterprise premium license contracts starting at $35,000/year.';
        updatedMessaging.headline = 'Maximize customer lifetime values and contract margins autonomously.';
        updatedMessaging.emailSubject = 'Unlock Q3 Enterprise Margins & Custom SLA Packs 💼';
        updatedConfidence = 78;
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch Decision Preference to Profit First',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Optimized for Revenue and SLA margins',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      }

      updatedInbox.push({
        id: Date.now(),
        time: getFormattedTime(),
        title: `Decision Preference set to ${pref === 'growth' ? 'Growth' : pref === 'reliability' ? 'Reliability' : 'Profit'} First.`,
        type: 'Conflict',
        variant: 'default',
        description: `I have automatically updated target KPIs (${updatedGoal.targetMetric}), GTM pricing frameworks, and revised outreach copies to align with this strategic focus.`,
        evidence: 'Strategic Preference Alignment',
        confidence: 100,
        resolved: false
      });

      setTimeout(() => {
        setState(current => ({
          ...current,
          highlightedFields: []
        }));
      }, 1500);

      return {
        ...prev,
        decisionPreference: pref,
        highlightedFields: fieldsToHighlight,
        currentGoal: updatedGoal,
        launchStrategy: updatedStrategy,
        messaging: updatedMessaging,
        launchConfidence: updatedConfidence,
        trustTimeline: updatedTimeline,
        inboxAlerts: updatedInbox
      };
    });
  };

  return (
    <LaunchContext.Provider value={{ state, updateState, setTargetAudience, setDecisionPreference, resetState, triggerToast }}>
      {children}
    </LaunchContext.Provider>
  );
}

export function useLaunch() {
  const context = useContext(LaunchContext);
  if (!context) {
    throw new Error('useLaunch must be used within a LaunchProvider');
  }
  return context;
}
