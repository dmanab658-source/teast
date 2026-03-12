'use server';
/**
 * @fileOverview A Genkit flow for generating short text content based on a topic and optional keywords.
 *
 * - generateShortTextContent - A function that handles the generation of short text content.
 * - GenerateShortTextContentInput - The input type for the generateShortTextContent function.
 * - GenerateShortTextContentOutput - The return type for the generateShortTextContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateShortTextContentInputSchema = z.object({
  topic: z.string().describe('The main topic or subject for content generation.'),
  keywords: z.string().optional().describe('Optional keywords to guide the content generation.'),
});
export type GenerateShortTextContentInput = z.infer<typeof GenerateShortTextContentInputSchema>;

const GenerateShortTextContentOutputSchema = z.object({
  ideas: z.array(z.string()).describe('A list of short text content ideas, such as blog post ideas or creative snippets.'),
});
export type GenerateShortTextContentOutput = z.infer<typeof GenerateShortTextContentOutputSchema>;

export async function generateShortTextContent(input: GenerateShortTextContentInput): Promise<GenerateShortTextContentOutput> {
  return generateShortTextContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateShortTextContentPrompt',
  input: { schema: GenerateShortTextContentInputSchema },
  output: { schema: GenerateShortTextContentOutputSchema },
  prompt: `You are a creative content generator. Your task is to generate 3-5 unique and relevant short text content ideas based on the provided topic and optional keywords. These can be blog post ideas, creative snippets, or short concept descriptions.

Topic: {{{topic}}}
{{#if keywords}}
Keywords: {{{keywords}}}
{{/if}}

Please provide the output as a JSON object with a single key 'ideas', which is an array of strings. Each string in the array should be a content idea.`,
});

const generateShortTextContentFlow = ai.defineFlow(
  {
    name: 'generateShortTextContentFlow',
    inputSchema: GenerateShortTextContentInputSchema,
    outputSchema: GenerateShortTextContentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
