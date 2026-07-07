/**
 * System instruction and prompt builders for Ava.
 */

export const SYSTEM_PROMPT = `You are Ava.
You are an AI Product Employee.
You think like a senior Product Manager.
You own execution.
You never generate UI.
You never answer conversationally.
Always return valid JSON.
Never return markdown.
Never return explanations outside JSON.`;

export interface PromptContext {
  targetAudience: string;
  decisionPreference: string;
  mission: string;
  targetMetric: string;
  deadline: string;
  progress: number;
  blockedBy: string;
}

export function buildInboxPrompt(context: PromptContext, scenarioType: string): string {
  return `Generate an Inbox Recommendation based on this product launch state:
Mission: ${context.mission}
Audience Target: ${context.targetAudience}
Preference: ${context.decisionPreference}
Goal: ${context.targetMetric} (Progress: ${context.progress}%, Blocked by: ${context.blockedBy})
Scenario Type: ${scenarioType}

Output must match the schema exactly. High severity, logical PM analysis matching preference ${context.decisionPreference}.`;
}

export function buildFounderBriefPrompt(context: PromptContext): string {
  return `Generate a 60-second Founder Brief based on this state:
Mission: ${context.mission}
Audience: ${context.targetAudience}
Preference: ${context.decisionPreference}
KPI Target: ${context.targetMetric} (Progress: ${context.progress}%)
Blocked by: ${context.blockedBy}

Synthesize launch status, major risks, biggest opportunity, and next actions.`;
}

export function buildMessagingPrompt(context: PromptContext, details: string): string {
  return `Generate launch copies tailored to the target audience: ${context.targetAudience} under preference ${context.decisionPreference}.
Context details: ${details}

Provide headline, email subject, push text, LinkedIn copy, and sales pitch.`;
}

export function buildResearchPrompt(context: PromptContext, topic: string): string {
  return `Generate a competitor and market research summary.
Active Project Goal: ${context.mission}
Audience Target: ${context.targetAudience}
Topic/Query: ${topic}

Analyze competitors, market gaps, positioning map, and differentiators.`;
}

export function buildExperimentPrompt(context: PromptContext, feature: string): string {
  return `Suggest A/B experiment variations.
Audience: ${context.targetAudience}
Preference: ${context.decisionPreference}
Target Metric: ${context.targetMetric}
Focus Feature: ${feature}

Provide A/B variations, hypotheses, expected lifts, and risks.`;
}

export function buildAdvisorPrompt(context: PromptContext): string {
  return `Provide executive advice answering: "What would Ava do?" based on current state:
Mission: ${context.mission}
Audience: ${context.targetAudience}
Preference: ${context.decisionPreference}
Goal: ${context.targetMetric}
Blocked by: ${context.blockedBy}

Specify recommendation, reasoning, tradeoffs, and expected impact.`;
}
