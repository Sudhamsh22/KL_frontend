// src/actions/generate-plan.ts
'use server';

import { generatePersonalizedSafetyPlan, type SafetyPlanInput, type SafetyPlanOutput } from '@/ai/flows/generate-personalized-safety-plan';
import { z } from 'zod';

const PlanSchema = z.object({
  userSituation: z.string().min(20, 'Please describe your situation in more detail (at least 20 characters).'),
  riskFactors: z.string().min(20, 'Please describe the risk factors in more detail (at least 20 characters).'),
  resourcesAvailable: z.string().min(20, 'Please describe available resources in more detail (at least 20 characters).'),
});

export type PlanState = {
  message?: string | null;
  errors?: {
    userSituation?: string[];
    riskFactors?: string[];
    resourcesAvailable?: string[];
  } | null;
  plan?: SafetyPlanOutput | null;
}

export async function generatePlanAction(prevState: PlanState, formData: FormData): Promise<PlanState> {
  const validatedFields = PlanSchema.safeParse({
    userSituation: formData.get('userSituation'),
    riskFactors: formData.get('riskFactors'),
    resourcesAvailable: formData.get('resourcesAvailable'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fill out all fields with sufficient detail.',
      errors: validatedFields.error.flatten().fieldErrors,
      plan: null,
    };
  }
  
  try {
    const plan = await generatePersonalizedSafetyPlan(validatedFields.data as SafetyPlanInput);
    return {
      message: 'Your personalized safety plan has been generated successfully.',
      plan,
      errors: null,
    };
  } catch (error) {
    console.error('Error generating safety plan:', error);
    return {
      message: 'There was an error generating your plan. The AI service may be temporarily unavailable. Please try again later.',
      plan: null,
      errors: null,
    };
  }
}
