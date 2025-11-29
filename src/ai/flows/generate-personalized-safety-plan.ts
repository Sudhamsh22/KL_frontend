// src/ai/flows/generate-personalized-safety-plan.ts
'use server';
/**
 * @fileOverview Generates a personalized safety plan based on user input.
 *
 * - generatePersonalizedSafetyPlan - A function that generates a personalized safety plan.
 * - SafetyPlanInput - The input type for the generatePersonalizedSafetyPlan function.
 * - SafetyPlanOutput - The return type for the generatePersonalizedSafetyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SafetyPlanInputSchema = z.object({
  userSituation: z.string().describe('Description of the user\u2019s current situation.'),
  riskFactors: z.string().describe('Identified risk factors for the user.'),
  resourcesAvailable: z.string().describe('Resources available to the user (e.g., support networks, shelters).'),
});
export type SafetyPlanInput = z.infer<typeof SafetyPlanInputSchema>;

const SafetyPlanOutputSchema = z.object({
  beforeIncident: z.string().describe('Steps to take before a violent incident.'),
  duringIncident: z.string().describe('Steps to take during a violent incident.'),
  afterIncident: z.string().describe('Steps to take after a violent incident.'),
  tailoredResources: z.string().describe('Tailored resources based on the user\u2019s situation.'),
});
export type SafetyPlanOutput = z.infer<typeof SafetyPlanOutputSchema>;

export async function generatePersonalizedSafetyPlan(input: SafetyPlanInput): Promise<SafetyPlanOutput> {
  return generatePersonalizedSafetyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedSafetyPlanPrompt',
  input: {schema: SafetyPlanInputSchema},
  output: {schema: SafetyPlanOutputSchema},
  prompt: `You are an AI assistant specializing in creating personalized safety plans for individuals experiencing domestic violence.

  Based on the user's situation, risk factors, and available resources, generate a comprehensive safety plan with actionable steps to take before, during, and after a violent incident.
  Also, suggest tailored resources that can provide further support.

  User Situation: {{{userSituation}}}
  Risk Factors: {{{riskFactors}}}
  Available Resources: {{{resourcesAvailable}}}

  Here's what you should return:
  - beforeIncident: Steps to take before a violent incident.
  - duringIncident: Steps to take during a violent incident.
  - afterIncident: Steps to take after a violent incident.
  - tailoredResources: Tailored resources based on the user\u2019s situation.
  `,
});

const generatePersonalizedSafetyPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedSafetyPlanFlow',
    inputSchema: SafetyPlanInputSchema,
    outputSchema: SafetyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
