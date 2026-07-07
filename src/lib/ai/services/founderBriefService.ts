import { AIOrchestrator } from '../orchestrator';
import { PromptContext, buildFounderBriefPrompt } from '../prompts';
import { FounderBrief, FounderBriefSchema } from '../schemas';

const getFallbackBrief = (context: PromptContext): FounderBrief => {
  const isEnt = context.targetAudience === 'enterprise';
  const isReliable = context.decisionPreference === 'reliability';
  return {
    launchStatus: context.progress > 80 ? 'Optimal (Low Risk)' : 'Healthy (Medium Risk)',
    majorRisks: isEnt 
      ? ['Pending SOC2 Compliance Audit approval', 'Procurement SLA contract signature']
      : ['Checkout step 4 form drop-offs', 'Self-serve pricing conversion friction'],
    biggestOpportunity: isEnt
      ? 'Unlock custom contract ACVs above $15,000/yr with verified security badges.'
      : 'Bypass configuration checkout wizard steps to lift activation by +11%.',
    humanDecisionsWaiting: [
      'Choose pricing strategy (Strategy B: Usage-based)',
      'Approve 5-day engineering timeline rescheduling'
    ],
    recommendedNextAction: isEnt
      ? (isReliable ? 'Approve SOC2 Compliance Checklist' : 'Enforce custom ACV pricing tiers')
      : 'Deploy onboarding flow revision B to bypass configuration screens'
  };
};

export class FounderBriefService {
  /**
   * Generates a 60-second executive summary for founders and stakeholders.
   */
  static async getFounderBrief(context: PromptContext): Promise<FounderBrief> {
    return AIOrchestrator.execute<FounderBrief>(
      'founder_brief',
      context,
      buildFounderBriefPrompt,
      FounderBriefSchema,
      getFallbackBrief(context)
    );
  }
}
