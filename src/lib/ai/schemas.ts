import { z } from 'zod';

// 1. Inbox Recommendation Schema
export const InboxRecommendationSchema = z.object({
  title: z.string(),
  severity: z.enum(['low', 'medium', 'high']),
  summary: z.string(),
  recommendation: z.string(),
  evidence: z.array(z.string()),
  tradeoffs: z.array(z.string()),
  expectedImpact: z.string(),
  confidence: z.number().min(0).max(1)
});

export type InboxRecommendation = z.infer<typeof InboxRecommendationSchema>;

// 2. Founder Brief Schema
export const FounderBriefSchema = z.object({
  launchStatus: z.string(),
  majorRisks: z.array(z.string()),
  biggestOpportunity: z.string(),
  humanDecisionsWaiting: z.array(z.string()),
  recommendedNextAction: z.string()
});

export type FounderBrief = z.infer<typeof FounderBriefSchema>;

// 3. Messaging Suggestions Schema
export const MessagingSchema = z.object({
  landingPageHeadline: z.string(),
  emailSubjectLine: z.string(),
  pushNotificationText: z.string(),
  linkedInPostText: z.string(),
  salesPitchText: z.string()
});

export type MessagingDetails = z.infer<typeof MessagingSchema>;

// 4. Research Summary Schema
export const ResearchSummarySchema = z.object({
  competitorAnalysis: z.string(),
  marketSummary: z.string(),
  positioningMap: z.string(),
  differentiators: z.array(z.string())
});

export type ResearchDetails = z.infer<typeof ResearchSummarySchema>;

// 5. Experiment Idea Schema
export const ExperimentIdeaSchema = z.object({
  experimentName: z.string(),
  hypothesis: z.string(),
  expectedImpact: z.string(),
  risk: z.string(),
  confidence: z.number().min(0).max(1)
});

export const ExperimentSuggestionsSchema = z.array(ExperimentIdeaSchema);

export type ExperimentSuggestion = z.infer<typeof ExperimentIdeaSchema>;
export type ExperimentSuggestions = z.infer<typeof ExperimentSuggestionsSchema>;

// 6. "What would Ava do?" Action Recommendation Schema
export const AvaAdvisorAdviceSchema = z.object({
  recommendation: z.string(),
  reasoning: z.string(),
  tradeoffs: z.string(),
  impact: z.string()
});

export type AvaAdvisorAdvice = z.infer<typeof AvaAdvisorAdviceSchema>;
