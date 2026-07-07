import { AIOrchestrator } from '../orchestrator';
import { PromptContext, buildMessagingPrompt } from '../prompts';
import { MessagingDetails, MessagingSchema } from '../schemas';

const getFallbackMessaging = (context: PromptContext): MessagingDetails => {
  const isEnt = context.targetAudience === 'enterprise';
  const isReliable = context.decisionPreference === 'reliability';
  
  let headline = 'Turn your PRD into a complete GTM launch plan in minutes.';
  let subject = 'Your annual Year in Sound has arrived! 🎧';
  
  if (isEnt) {
    headline = isReliable 
      ? 'Automate SOC2 checkpoints and cross-functional product alignments securely.'
      : 'Maximize enterprise contract value and custom SLA operations.';
    subject = 'Review the Q3 Compliance Audit & Enablement Pack 🛡️';
  }

  return {
    landingPageHeadline: headline,
    emailSubjectLine: subject,
    pushNotificationText: `Ava: Launch progress is currently at ${context.progress}%. A new checklist item is waiting for your sign-off.`,
    linkedInPostText: `We just launched Ava — an autonomous product employee that owns execution so you can focus on core product strategy.`,
    salesPitchText: `Ava operates as a digital colleague, keeping all product requirements, pricing tiers, and checklists in sync.`
  };
};

export class MessagingService {
  /**
   * Generates landing page, email copy, and sales pitch assets.
   */
  static async getMessagingSuggestions(context: PromptContext, details: string): Promise<MessagingDetails> {
    return AIOrchestrator.execute<MessagingDetails>(
      'messaging_suggestions',
      context,
      (ctx) => buildMessagingPrompt(ctx, details),
      MessagingSchema,
      getFallbackMessaging(context)
    );
  }
}
