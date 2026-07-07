import { z } from 'zod';

/**
 * Utility class to parse and validate JSON responses from AI models.
 */
export class ResponseParser {
  /**
   * Cleans text by stripping markdown code block fences and extracts JSON.
   */
  static cleanRawText(text: string): string {
    let cleaned = text.trim();
    
    // Remove starting ```json or ```
    cleaned = cleaned.replace(/^```json\s*/i, '');
    cleaned = cleaned.replace(/^```\s*/, '');
    
    // Remove ending ```
    cleaned = cleaned.replace(/\s*```$/, '');
    
    return cleaned.trim();
  }

  /**
   * Parses and validates raw text against a given Zod schema.
   */
  static parseAndValidate<T>(text: string, schema: z.ZodType<T>): T {
    const cleanedText = this.cleanRawText(text);
    
    try {
      const parsedJson = JSON.parse(cleanedText);
      return schema.parse(parsedJson);
    } catch (err) {
      if (err instanceof z.ZodError) {
        throw new Error(`Zod Validation Error: ${err.message}`);
      }
      throw new Error(`JSON Parsing Error: Invalid JSON structure. Original text snippet: ${text.substring(0, 100)}`);
    }
  }
}
