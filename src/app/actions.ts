'use server';

import { generateATSResume, type GenerateATSResumeInput } from '@/ai/flows/generate-ats-resume';

export async function generateResumeAction(input: GenerateATSResumeInput) {
  try {
    const output = await generateATSResume(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to generate resume: ${errorMessage}` };
  }
}
