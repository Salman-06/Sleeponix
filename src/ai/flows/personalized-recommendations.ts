// A personalized product recommendation AI agent.
//
// - personalizedRecommendations - A function that handles the product recommendation process.
// - PersonalizedRecommendationsInput - The input type for the personalizedRecommendations function.
// - PersonalizedRecommendationsOutput - The return type for the personalizedRecommendations function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  sleepProblemDescription: z
    .string()
    .describe('A description of the users sleep problems.'),
});
export type PersonalizedRecommendationsInput =
  z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .string()
    .describe('A list of products recommended for the user.'),
});
export type PersonalizedRecommendationsOutput =
  z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function personalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a sleep expert, and will recommend products to help the user.

  Based on the following description of their sleep problems, recommend a list of products that would help them.

  Description: {{{sleepProblemDescription}}}`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
