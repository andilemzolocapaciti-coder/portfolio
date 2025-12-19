'use server';

/**
 * @fileOverview An AI agent that generates ATS-optimized resumes.
 *
 * - generateATSResume - A function that generates a resume based on the job description and user skills.
 * - GenerateATSResumeInput - The input type for the generateATSResume function.
 * - GenerateATSResumeOutput - The return type for the generateATSResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateATSResumeInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description for which the resume is being generated.'),
  userSkills: z
    .string()
    .describe('The skills of the user applying for the job, comma separated.'),
});
export type GenerateATSResumeInput = z.infer<typeof GenerateATSResumeInputSchema>;

const GenerateATSResumeOutputSchema = z.object({
  resume: z.string().describe('The generated ATS-optimized resume.'),
});
export type GenerateATSResumeOutput = z.infer<typeof GenerateATSResumeOutputSchema>;

export async function generateATSResume(input: GenerateATSResumeInput): Promise<GenerateATSResumeOutput> {
  return generateATSResumeFlow(input);
}

const generateATSResumePrompt = ai.definePrompt({
  name: 'generateATSResumePrompt',
  input: {schema: GenerateATSResumeInputSchema},
  output: {schema: GenerateATSResumeOutputSchema},
  prompt: `You are an expert resume writer specializing in creating ATS-optimized resumes. Given the following job description and user skills, create a resume that is tailored to the job description and emphasizes the user's unique skills.

Job Description: {{{jobDescription}}}

User Skills: {{{userSkills}}}

Resume:`,
});

const generateATSResumeFlow = ai.defineFlow(
  {
    name: 'generateATSResumeFlow',
    inputSchema: GenerateATSResumeInputSchema,
    outputSchema: GenerateATSResumeOutputSchema,
  },
  async input => {
    const {output} = await generateATSResumePrompt(input);
    return output!;
  }
);
