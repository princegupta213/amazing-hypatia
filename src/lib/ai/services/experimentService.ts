import { AIOrchestrator } from '../orchestrator';
import { PromptContext, buildExperimentPrompt } from '../prompts';
import { ExperimentSuggestions, ExperimentSuggestionsSchema } from '../schemas';

const getFallbackExperiments = (context: PromptContext): ExperimentSuggestions => {
  const isEnt = context.targetAudience === 'enterprise';
  return [
    {
      experimentName: isEnt ? 'SOC2 Security Badge Copy Test' : 'Standard Speed copy',
      hypothesis: isEnt 
        ? 'Displaying compliance logs on the hero increases registration confidence.'
        : 'Highlighting 60-second GTM automation increases CTA conversions.',
      expectedImpact: isEnt ? '3.4% registration lift' : '5.6% CTR lift',
      risk: 'None. Minor copy variations only.',
      confidence: 0.88
    },
    {
      experimentName: 'Simplified registration wizard',
      hypothesis: 'Bypassing corporate verification forms for the first 14 days increases account signups.',
      expectedImpact: '+18% completion rate',
      risk: 'Slightly higher proportion of unverified email registrations.',
      confidence: 0.72
    }
  ];
};

export class ExperimentService {
  /**
   * Generates A/B copies and test hypothesis suggestions.
   */
  static async getExperimentSuggestions(context: PromptContext, feature: string): Promise<ExperimentSuggestions> {
    return AIOrchestrator.execute<ExperimentSuggestions>(
      'experiment_ideas',
      context,
      (ctx) => buildExperimentPrompt(ctx, feature),
      ExperimentSuggestionsSchema,
      getFallbackExperiments(context)
    );
  }
}
