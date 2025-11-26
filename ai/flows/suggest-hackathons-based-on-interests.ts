'use server';

/**
 * @fileOverview An AI agent that suggests relevant hackathons based on user interests.
 *
 * - suggestHackathons - A function that suggests hackathons based on interests.
 * - SuggestHackathonsInput - The input type for the suggestHackathons function.
 * - SuggestHackathonsOutput - The return type for the suggestHackathons function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHackathonsInputSchema = z.object({
  interests: z.array(z.string()).describe('A list of the user\'s interests.'),
});
export type SuggestHackathonsInput = z.infer<typeof SuggestHackathonsInputSchema>;

const SuggestHackathonsOutputSchema = z.object({
  hackathonSuggestions: z
    .array(z.string())
    .describe('A list of suggested hackathons based on the user\'s interests.'),
});
export type SuggestHackathonsOutput = z.infer<typeof SuggestHackathonsOutputSchema>;

export async function suggestHackathons(input: SuggestHackathonsInput): Promise<SuggestHackathonsOutput> {
  return suggestHackathonsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestHackathonsPrompt',
  input: {schema: SuggestHackathonsInputSchema},
  output: {schema: SuggestHackathonsOutputSchema},
  prompt: `You are an AI assistant helping users find relevant hackathons based on their interests.

  Given the user's interests, suggest a list of hackathons that align with their skills and passions.
  Return the list of hackathons as a JSON array of strings.

  User Interests: {{interests}}
  `,
});

const suggestHackathonsFlow = ai.defineFlow(
  {
    name: 'suggestHackathonsFlow',
    inputSchema: SuggestHackathonsInputSchema,
    outputSchema: SuggestHackathonsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
