import { AIOrchestrator } from '../orchestrator';
import { PromptContext, buildInboxPrompt, buildAdvisorPrompt } from '../prompts';
import { 
  InboxRecommendation, InboxRecommendationSchema, 
  AvaAdvisorAdvice, AvaAdvisorAdviceSchema 
} from '../schemas';

// Handcrafted Fallbacks
const fallbackInboxRec = (): InboxRecommendation => ({
  title: 'Onboarding Anomaly Detected',
  severity: 'high',
  summary: 'Checkout activation metrics show a drop-off in step 4 completions.',
  recommendation: 'Deploy onboarding flow layout revision B to bypass step 4 fields.',
  evidence: ['18% fall in checkout page conversion coefficients'],
  tradeoffs: ['Minor layout alterations required in the validation forms'],
  expectedImpact: 'Activation rate lift: 84% → 91%',
  confidence: 0.85
});

const fallbackAvaAdvice = (context: PromptContext): AvaAdvisorAdvice => {
  const isEnt = context.targetAudience === 'enterprise';
  return {
    recommendation: isEnt 
      ? 'Clear SOC2 security audits and establish $15k/yr contract floors.'
      : 'Deploy onboarding flow revision B and seed A/B copy experiments.',
    reasoning: isEnt
      ? 'Enterprise buyers prioritize compliance over speed. SOC2 clearance unlocks sales channels.'
      : 'SMB customers value onboarding speed. Bypassing configuration forms maximizes activation.',
    tradeoffs: isEnt
      ? 'Delays initial rollout timelines by 15 days.'
      : 'Slightly higher customer support volume due to lower registration friction.',
    impact: isEnt
      ? 'Access to enterprise market contracts, Zero compliance risks.'
      : 'Activation rates increase of +11%.'
  };
};

export class RecommendationService {
  /**
   * Generates a detailed inbox warning recommendation card.
   */
  static async getInboxRecommendation(
    context: PromptContext,
    scenario: string
  ): Promise<InboxRecommendation> {
    return AIOrchestrator.execute<InboxRecommendation>(
      'inbox_recommendation',
      context,
      (ctx) => buildInboxPrompt(ctx, scenario),
      InboxRecommendationSchema,
      fallbackInboxRec()
    );
  }

  /**
   * Generates advisor recommendations answering: "What would Ava do?".
   */
  static async getAvaAdvice(context: PromptContext): Promise<AvaAdvisorAdvice> {
    return AIOrchestrator.execute<AvaAdvisorAdvice>(
      'ava_advice',
      context,
      buildAdvisorPrompt,
      AvaAdvisorAdviceSchema,
      fallbackAvaAdvice(context)
    );
  }
}
