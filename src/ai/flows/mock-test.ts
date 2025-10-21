// src/ai/flows/mock-test.ts
'use server';

/**
 * @fileOverview Generates dynamic mock interview questions tailored to the user's resume keywords and job type.
 * This file defines a Genkit flow for generating mock interview questions based on a resume and job type using the Gemini API.
 * It exports the `generateMockTest` function, the `MockTestInput` type, and the `MockTestOutput` type.
 *
 * - generateMockTest - A function that generates a mock test.
 * - MockTestInput - The input type for the generateMockTest function.
 * - MockTestOutput - The return type for the generateMockTest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MockTestInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume.'),
  jobType: z.string().describe('The type of job the candidate is applying for.'),
  roundType: z.string().describe('The type of interview round (e.g., HR, Technical, Aptitude).'),
  numQuestions: z.number().default(10).describe('The number of questions to generate.'),
});
export type MockTestInput = z.infer<typeof MockTestInputSchema>;

const MockTestOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The mock interview question.'),
      options: z.array(z.string()).describe('Possible answer options for the question.'),
      correctAnswerIndex: z.number().describe('The index of the correct answer in the options array.'),
    })
  ).describe('An array of mock interview questions, each with options and the correct answer index.'),
});

export type MockTestOutput = z.infer<typeof MockTestOutputSchema>;

export async function generateMockTest(input: MockTestInput): Promise<MockTestOutput> {
  return generateMockTestFlow(input);
}

const mockTestPrompt = ai.definePrompt({
  name: 'mockTestPrompt',
  input: {schema: MockTestInputSchema},
  output: {schema: MockTestOutputSchema},
  prompt: `You are an expert interviewer. Generate {{numQuestions}} mock interview questions for a {{roundType}} round, tailored to the candidate's resume and the {{jobType}} role they are applying for.\n
Candidate's Resume:\n{{resumeText}}\n
Job Type:\n{{jobType}}\n
Interview Round:\n{{roundType}}\n
Format the output as a JSON object with a 'questions' array. Each object in the questions array should have the following keys:\n- question: The mock interview question.\n- options: An array of possible answer options for the question.\n- correctAnswerIndex: The index of the correct answer in the options array.\n
Make sure the questions are relevant to the candidate's skills and experience as described in their resume, and are appropriate for the specified job type and interview round.\n
Ensure that only a valid JSON is returned. If you don't know the answer, then just say "I don't know".`,
});

const generateMockTestFlow = ai.defineFlow(
  {
    name: 'generateMockTestFlow',
    inputSchema: MockTestInputSchema,
    outputSchema: MockTestOutputSchema,
  },
  async input => {
    const {output} = await mockTestPrompt(input);
    return output!;
  }
);
