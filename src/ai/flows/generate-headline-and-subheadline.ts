'use server';
/**
 * @fileOverview Generates compelling headlines and subheadlines tailored to enterprise businesses and cloud services using a generative AI tool.
 *
 * - generateHeadlineAndSubheadline - A function that generates headlines and subheadlines.
 * - GenerateHeadlineAndSubheadlineInput - The input type for the generateHeadlineAndSubheadline function.
 * - GenerateHeadlineAndSubheadlineOutput - The return type for the generateHeadlineAndSubheadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHeadlineAndSubheadlineInputSchema = z.object({
  topic: z.string().describe('The main topic of the landing page, e.g., cloud services for enterprise.'),
  keywords: z.string().describe('Comma-separated keywords related to the topic, e.g., security, scalability, cost-effective.'),
  numResults: z.number().describe('The number of headline/subheadline combinations to generate.').default(3),
});
export type GenerateHeadlineAndSubheadlineInput = z.infer<typeof GenerateHeadlineAndSubheadlineInputSchema>;

const GenerateHeadlineAndSubheadlineOutputSchema = z.array(
  z.object({
    headline: z.string().describe('The generated headline.'),
    subheadline: z.string().describe('The generated subheadline.'),
  })
);
export type GenerateHeadlineAndSubheadlineOutput = z.infer<typeof GenerateHeadlineAndSubheadlineOutputSchema>;

export async function generateHeadlineAndSubheadline(input: GenerateHeadlineAndSubheadlineInput): Promise<GenerateHeadlineAndSubheadlineOutput> {
  return generateHeadlineAndSubheadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHeadlineAndSubheadlinePrompt',
  input: {schema: GenerateHeadlineAndSubheadlineInputSchema},
  output: {schema: GenerateHeadlineAndSubheadlineOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in creating compelling headlines and subheadlines for enterprise cloud services landing pages.

  Generate {{numResults}} different headline and subheadline combinations based on the following topic and keywords:

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}

  Each headline should be concise and attention-grabbing, highlighting the value proposition for enterprise businesses.
  Each subheadline should expand on the headline, providing more detail about the benefits of the cloud services.

  Ensure that the generated headlines and subheadlines are clear, persuasive, and tailored to the enterprise audience.`,
});

const generateHeadlineAndSubheadlineFlow = ai.defineFlow(
  {
    name: 'generateHeadlineAndSubheadlineFlow',
    inputSchema: GenerateHeadlineAndSubheadlineInputSchema,
    outputSchema: GenerateHeadlineAndSubheadlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
