'use server';

/**
 * @fileOverview This file defines a Genkit flow for enhancing resume sections using AI.
 *
 * The flow takes resume content as input and uses the Gemini API to rewrite and improve it.
 * It exports the `enhanceResumeSection` function, the `EnhanceResumeSectionInput` type, and the `EnhanceResumeSectionOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceResumeSectionInputSchema = z.object({
  resumeSection: z.string().describe('The content of the resume section to enhance.'),
  feedback: z.string().describe('The feedback to incorporate into the enhanced resume section.'),
});
export type EnhanceResumeSectionInput = z.infer<typeof EnhanceResumeSectionInputSchema>;

const EnhanceResumeSectionOutputSchema = z.object({
  enhancedResumeSection: z.string().describe('The enhanced content of the resume section.'),
});
export type EnhanceResumeSectionOutput = z.infer<typeof EnhanceResumeSectionOutputSchema>;

export async function enhanceResumeSection(input: EnhanceResumeSectionInput): Promise<EnhanceResumeSectionOutput> {
  return enhanceResumeSectionFlow(input);
}

const enhanceResumeSectionPrompt = ai.definePrompt({
  name: 'enhanceResumeSectionPrompt',
  input: {schema: EnhanceResumeSectionInputSchema},
  output: {schema: EnhanceResumeSectionOutputSchema},
  prompt: `You are an expert resume writer. Please rewrite the following resume section based on the feedback provided. The goal is to improve the clarity, impact, and ATS compatibility of the section.

Resume Section:
{{resumeSection}}

Feedback:
{{feedback}}

Enhanced Resume Section:`,
});

const enhanceResumeSectionFlow = ai.defineFlow(
  {
    name: 'enhanceResumeSectionFlow',
    inputSchema: EnhanceResumeSectionInputSchema,
    outputSchema: EnhanceResumeSectionOutputSchema,
  },
  async input => {
    const {output} = await enhanceResumeSectionPrompt(input);
    return output!;
  }
);
