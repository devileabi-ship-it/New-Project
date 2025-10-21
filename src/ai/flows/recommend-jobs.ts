'use server';

/**
 * @fileOverview An AI agent that recommends jobs to candidates based on their resume data.
 *  It prioritizes disability-friendly jobs if the candidate has a disability.
 *
 * - recommendJobs - A function that recommends jobs based on resume data and accessibility preferences.
 * - RecommendJobsInput - The input type for the recommendJobs function.
 * - RecommendJobsOutput - The return type for the recommendJobs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendJobsInputSchema = z.object({
  skills: z.string().describe('Skills extracted from the resume.'),
  experience: z.string().describe('Experience extracted from the resume.'),
  title: z.string().describe('Job title from the resume.'),
  isDisabled: z.boolean().default(false).describe('Whether the candidate has a disability.'),
});
export type RecommendJobsInput = z.infer<typeof RecommendJobsInputSchema>;

const JobSchema = z.object({
  id: z.string().describe('A unique identifier for the job.'),
  title: z.string().describe('Job title'),
  company: z.string().describe('Company name'),
  description: z.string().describe('Job description'),
  skills: z.string().describe('Required skills'),
  location: z.string().describe('Job location'),
  isDisabledFriendly: z.boolean().describe('Whether the job is disability friendly'),
});

const RecommendJobsOutputSchema = z.array(JobSchema).describe('Recommended jobs');
export type RecommendJobsOutput = z.infer<typeof RecommendJobsOutputSchema>;

export async function recommendJobs(input: RecommendJobsInput): Promise<RecommendJobsOutput> {
  return recommendJobsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendJobsPrompt',
  input: {schema: RecommendJobsInputSchema},
  output: {schema: RecommendJobsOutputSchema},
  prompt: `You are an expert job recommendation engine. Given the following resume data, recommend 4-5 jobs that are a good fit for the candidate.\n\nResume Data:\nSkills: {{{skills}}}\nExperience: {{{experience}}}\nJob Title: {{{title}}}\n\nConsider the following:\n*   Prioritize jobs that match the candidate's skills and experience.\n*   If the candidate has a disability (isDisabled: {{{isDisabled}}}), prioritize jobs that are disability friendly (isDisabledFriendly: true).  \n\nReturn the job recommendations in a JSON array.  Each job should include a unique id, job title, company name, description, skills, location, and whether it is disability friendly.\n`,
});

const recommendJobsFlow = ai.defineFlow(
  {
    name: 'recommendJobsFlow',
    inputSchema: RecommendJobsInputSchema,
    outputSchema: RecommendJobsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
