'use server';
/**
 * @fileOverview Summarizes a user profile for improved matchmaking.
 *
 * - summarizeUserProfileForMatchmaking - A function that summarizes the user profile.
 * - SummarizeUserProfileForMatchmakingInput - The input type for the summarizeUserProfileForMatchmaking function.
 * - SummarizeUserProfileForMatchmakingOutput - The return type for the summarizeUserProfileForMatchmaking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUserProfileForMatchmakingInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  bio: z.string().describe('The bio of the user.'),
  skills: z.array(z.string()).describe('The skills of the user.'),
  interests: z.array(z.string()).describe('The interests of the user.'),
});
export type SummarizeUserProfileForMatchmakingInput = z.infer<typeof SummarizeUserProfileForMatchmakingInputSchema>;

const SummarizeUserProfileForMatchmakingOutputSchema = z.object({
  summary: z.string().describe('A summary of the user profile for matchmaking purposes.'),
});
export type SummarizeUserProfileForMatchmakingOutput = z.infer<typeof SummarizeUserProfileForMatchmakingOutputSchema>;

export async function summarizeUserProfileForMatchmaking(input: SummarizeUserProfileForMatchmakingInput): Promise<SummarizeUserProfileForMatchmakingOutput> {
  return summarizeUserProfileForMatchmakingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeUserProfileForMatchmakingPrompt',
  input: {schema: SummarizeUserProfileForMatchmakingInputSchema},
  output: {schema: SummarizeUserProfileForMatchmakingOutputSchema},
  prompt: `You are an expert at summarizing user profiles for matchmaking purposes.

  Given the following user profile information, generate a concise summary (maximum 100 words) highlighting the most relevant aspects for finding suitable teammates. Focus on skills, interests, and any unique qualities that would make the user a valuable addition to a team.

  Name: {{{name}}}
  Bio: {{{bio}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}`,
});

const summarizeUserProfileForMatchmakingFlow = ai.defineFlow(
  {
    name: 'summarizeUserProfileForMatchmakingFlow',
    inputSchema: SummarizeUserProfileForMatchmakingInputSchema,
    outputSchema: SummarizeUserProfileForMatchmakingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
