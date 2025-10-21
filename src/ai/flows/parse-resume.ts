'use server';
/**
 * @fileOverview Parses a resume to extract structured data, calculates an ATS score,
 *   identifies strengths and weaknesses, and provides improvement tips.
 *
 * - parseResume - A function that handles the resume parsing process.
 * - ParseResumeInput - The input type for the parseResume function.
 * - ParseResumeOutput - The return type for the parseResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {generate} from 'genkit/generate';

const ParseResumeInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume to be parsed.'),
});
export type ParseResumeInput = z.infer<typeof ParseResumeInputSchema>;

const ParseResumeOutputSchema = z.object({
  atsScore: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe('The ATS score of the resume, ranging from 0 to 100.'),
  authenticityScore: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe('The authenticity score of the resume, ranging from 0 to 100.'),
  summary: z.string().describe('A brief summary of the resume.'),
  skills: z.array(z.string()).describe('A list of skills extracted from the resume.'),
  strengths: z.string().describe('The strengths of the resume.'),
  weaknesses: z.string().describe('The weaknesses of the resume.'),
  tips: z.string().describe('Improvement tips for the resume.'),
  parsedJson: z
    .string()
    .optional()
    .describe('Optional JSON representation of the parsed resume data.'),
});
export type ParseResumeOutput = z.infer<typeof ParseResumeOutputSchema>;

export async function parseResume(input: ParseResumeInput): Promise<ParseResumeOutput> {
  return parseResumeFlow(input);
}

const parseResumePrompt = `You are an expert resume analyst.
Analyze the following resume and provide an ATS score, authenticity score, summary, skills, strengths, weaknesses, and improvement tips.
Resume:
{{resumeText}}
ATS Score (0-100): Evaluate the resume's formatting, keywords, and overall structure for Applicant Tracking Systems (ATS) compatibility.
Authenticity Score (0-100): Assess the resume's originality and the likelihood that it was written by the candidate.
Summary: Provide a brief overview of the candidate's qualifications and experience.
Skills: Extract a list of technical and soft skills from the resume.
Strengths: Identify the strongest aspects of the resume.
Weaknesses: Point out areas where the resume could be improved.
Tips: Suggest specific actions the candidate can take to enhance their resume.

Ensure that all the fields in the ParseResumeOutputSchema are populated in the output. Return the response in JSON format.
`;

const parseResumeFlow = ai.defineFlow(
  {
    name: 'parseResumeFlow',
    inputSchema: ParseResumeInputSchema,
    outputSchema: ParseResumeOutputSchema,
  },
  async input => {
    const llmResponse = await generate({
      model: 'googleai/gemini-pro',
      prompt: parseResumePrompt,
      input: input,
      output: {
        schema: ParseResumeOutputSchema,
      },
    });

    return llmResponse.output()!;
  }
);
