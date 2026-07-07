export interface PRDTemplate {
  id: string;
  name: string;
  tagline: string;
  focus: string;
  description: string;
  content: string;
}

export interface InterviewOption {
  label: string;
  value: string;
  contextFeedback?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  options: InterviewOption[];
}

export interface Persona {
  name: string;
  role: string;
  goals: string[];
  painPoints: string[];
  buyingTriggers: string[];
  objections: string[];
  successDefinition: string;
}

export interface CompetitorComparison {
  competitor: string;
  featureComparison: string;
  ourAdvantage: string;
}

export interface Positioning {
  valueProposition: string;
  differentiators: string[];
  competitorComparison: CompetitorComparison[];
  productNarrative: string;
}

export interface ChecklistItem {
  id: string;
  task: string;
  department: 'Engineering' | 'Marketing' | 'Sales' | 'Customer Success' | 'Legal' | 'Operations' | 'Finance' | 'Product';
  status: 'pending' | 'completed';
  description: string;
}

export interface KPIData {
  id: string;
  name: string;
  value: string;
  trend: number[]; // Numbers for rendering a line graph
  type: 'primary' | 'supporting' | 'northstar' | 'guardrail';
  description: string;
}

export interface RiskItem {
  name: string;
  category: 'Compliance' | 'Infrastructure' | 'Support' | 'Messaging' | 'Pricing' | 'Rollout';
  impact: 'High' | 'Medium' | 'Low';
  likelihood: 'High' | 'Medium' | 'Low';
  mitigation: string;
}

export interface DecisionLog {
  id: string;
  decisionNumber: number;
  title: string;
  changedFrom: string;
  changedTo: string;
  reason: string;
  impacts: string[];
}

export interface TradeoffAnalysis {
  optionSelected: string;
  advantages: string[];
  disadvantages: string[];
  alternative: string;
}

export interface AIDisagreement {
  topic: string;
  pmChoice: string;
  reason: string;
  recommendedOption: string;
  confidenceScore: number;
  supportingEvidence: string[];
}

export interface LaunchStrategy {
  mission: {
    productGoal: string;
    launchObjective: string;
    successCriteria: string[];
    launchStatus: string;
    tradeoffs: TradeoffAnalysis;
  };
  positioning: Positioning;
  personas: Persona[];
  messaging: {
    landingPage: string;
    emailCampaign: string;
    linkedinPost: string;
    twitterThread: string;
    pushNotification: string;
    salesPitch: string;
    customerFAQs: string;
    supportMacros: string;
  };
  checklist: ChecklistItem[];
  kpis: KPIData[];
  risks: RiskItem[];
  decisionMemory: DecisionLog[];
  disagreement?: AIDisagreement;
}

export interface MonitorMetric {
  id: string;
  name: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: string;
  dataPoints: number[];
  unit?: string;
}

export interface IncidentAlert {
  id: string;
  title: string;
  description: string;
  confidence: number;
  causes: string[];
  recommendations: {
    id: string;
    title: string;
    description: string;
    confidenceScore: number;
    evidence: string[];
  }[];
}
