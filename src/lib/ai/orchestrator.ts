import { z } from 'zod';
import { callGemini } from './gemini';
import { SYSTEM_PROMPT, PromptContext } from './prompts';
import { ResponseParser } from './parser';

export type AITaskType = 
  | 'inbox_recommendation'
  | 'founder_brief'
  | 'messaging_suggestions'
  | 'research_summary'
  | 'experiment_ideas'
  | 'ava_advice';

export class AIOrchestrator {
  /**
   * Main entry point for all AI execution loops.
   * Maps prompts, calls Gemini, validates response using Zod schemas,
   * handles retries, and returns fallback values on failure.
   */
  static async execute<T>(
    task: AITaskType,
    context: PromptContext,
    promptBuilder: (ctx: PromptContext) => string,
    schema: z.ZodType<T>,
    fallback: T
  ): Promise<T> {
    const prompt = promptBuilder(context);

    try {
      // Attempt 1
      const rawText = await callGemini(prompt, SYSTEM_PROMPT);
      return ResponseParser.parseAndValidate(rawText, schema);
    } catch (err) {
      console.warn(`[AI Orchestrator] Attempt 1 for task '${task}' failed. Retrying once...`, err);

      try {
        // Attempt 2 (Retry once)
        const rawText = await callGemini(prompt, SYSTEM_PROMPT);
        return ResponseParser.parseAndValidate(rawText, schema);
      } catch (retryErr) {
        console.error(`[AI Orchestrator] Retry failed for task '${task}'. Returning safe fallback.`, retryErr);
        // Safe fallback to prevent crashes
        return fallback;
      }
    }
  }
}
