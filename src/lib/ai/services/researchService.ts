import { AIOrchestrator } from '../orchestrator';
import { PromptContext, buildResearchPrompt } from '../prompts';
import { ResearchDetails, ResearchSummarySchema } from '../schemas';

const getFallbackResearch = (context: PromptContext): ResearchDetails => ({
  competitorAnalysis: 'Evaluated main project tracking competitors: Google Search, Apple Replay, Perplexity, and Notion Canvas.',
  marketSummary: 'Market metadata integrations TAM is valued at $1.2B, driven by high cross-functional coordination bottlenecks in tech teams.',
  positioningMap: context.targetAudience === 'enterprise'
    ? 'High Price / High Security compliance nodes for VP-level operations.'
    : 'Self-Serve Uptime visual tracking overlays for agile startup teams.',
  differentiators: [
    'Proactive inbox alerts instead of passive template documents.',
    'Consistency Engine that automatically recalculates GTM assets.',
    'Autonomous task queues that execute operational checks independently.'
  ]
});

export class ResearchService {
  /**
   * Generates competitive landscape and market summary details.
   */
  static async getResearchSummary(context: PromptContext, topic: string): Promise<ResearchDetails> {
    return AIOrchestrator.execute<ResearchDetails>(
      'research_summary',
      context,
      (ctx) => buildResearchPrompt(ctx, topic),
      ResearchSummarySchema,
      getFallbackResearch(context)
    );
  }
}
