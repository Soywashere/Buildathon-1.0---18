'use server';

/**
 * @fileOverview An AI agent for generating user bios based on skills and interests.
 *
 * - generateUserBio - A function that generates a user bio.
 * - GenerateUserBioInput - The input type for the generateUserBio function.
 * - GenerateUserBioOutput - The return type for the generateUserBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUserBioInputSchema = z.object({
  skills: z.array(z.string()).describe('A list of skills the user possesses.'),
  interests: z.array(z.string()).describe('A list of interests the user has.'),
});
export type GenerateUserBioInput = z.infer<typeof GenerateUserBioInputSchema>;

const GenerateUserBioOutputSchema = z.object({
  bio: z.string().describe('A generated biography for the user.'),
});
export type GenerateUserBioOutput = z.infer<typeof GenerateUserBioOutputSchema>;

export async function generateUserBio(input: GenerateUserBioInput): Promise<GenerateUserBioOutput> {
  return generateUserBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUserBioPrompt',
  input: {schema: GenerateUserBioInputSchema},
  output: {schema: GenerateUserBioOutputSchema},
  prompt: `You are an AI assistant tasked with generating a short biography for a user.

  The user has provided the following information:

  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Write a concise and engaging biography (around 50-75 words) that highlights their skills and interests. Focus on making the bio appealing and professional.
  `,
});

const generateUserBioFlow = ai.defineFlow(
  {
    name: 'generateUserBioFlow',
    inputSchema: GenerateUserBioInputSchema,
    outputSchema: GenerateUserBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
