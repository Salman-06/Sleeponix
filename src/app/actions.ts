"use server";

import { personalizedRecommendations, PersonalizedRecommendationsInput } from '@/ai/flows/personalized-recommendations';
import { z } from 'zod';

const FormSchema = z.object({
  sleepProblemDescription: z.string().min(1, "Description is required."),
});

type State = {
  data?: {
    recommendedProducts: string;
  } | null;
  error?: string | null;
}

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<State> {
  try {
    const validatedInput = FormSchema.parse(input);
    const result = await personalizedRecommendations(validatedInput);
    if (!result.recommendedProducts) {
      return { error: 'Could not generate recommendations. Please try a different description.' };
    }
    return { data: result };
  } catch (e) {
    if (e instanceof z.ZodError) {
      return { error: 'Invalid input provided.' };
    }
    console.error('An unexpected error occurred:', e);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
