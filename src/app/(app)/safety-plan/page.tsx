'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generatePlanAction, type PlanState } from '@/actions/generate-plan';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Lightbulb, ShieldCheck, HeartPulse, Sparkles, Loader2 } from 'lucide-react';
import type { SafetyPlanOutput } from '@/ai/flows/generate-personalized-safety-plan';

const initialState: PlanState = {
  message: null,
  plan: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Plan...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate My Safety Plan
        </>
      )}
    </Button>
  );
}

function PlanResult({ plan }: { plan: SafetyPlanOutput }) {
  return (
    <div className="space-y-6">
       <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <Lightbulb className="h-8 w-8 text-primary" />
                <CardTitle>Before an Incident</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{plan.beforeIncident}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex-row items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle>During an Incident</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{plan.duringIncident}</p>
            </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="flex-row items-center gap-4">
            <HeartPulse className="h-8 w-8 text-primary" />
            <CardTitle>After an Incident</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{plan.afterIncident}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-center gap-4">
            <Sparkles className="h-8 w-8 text-primary" />
            <CardTitle>Tailored Resources</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{plan.tailoredResources}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default function SafetyPlanPage() {
  const [state, formAction] = useFormState(generatePlanAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.message && state.plan) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       toast({
        variant: "destructive",
        title: 'Error',
        description: state.message,
      });
    } else if (state.message) {
        toast({
            variant: "destructive",
            title: 'An Error Occurred',
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create Your Personalized Safety Plan</CardTitle>
          <CardDescription>
            This AI-powered tool helps you create a custom safety plan. Your privacy is important. The information you provide is confidential and used solely to generate your plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="userSituation">Your Current Situation</Label>
              <Textarea
                id="userSituation"
                name="userSituation"
                placeholder="Describe your living situation, relationship dynamics, and any immediate concerns. The more detail you provide, the better the plan will be."
                rows={4}
              />
              {state.errors?.userSituation && <p className="text-sm text-destructive">{state.errors.userSituation[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="riskFactors">Identified Risk Factors</Label>
              <Textarea
                id="riskFactors"
                name="riskFactors"
                placeholder="What are the specific risks or threats you are facing? (e.g., verbal abuse, physical threats, access to weapons)"
                rows={4}
              />
              {state.errors?.riskFactors && <p className="text-sm text-destructive">{state.errors.riskFactors[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="resourcesAvailable">Available Resources</Label>
              <Textarea
                id="resourcesAvailable"
                name="resourcesAvailable"
                placeholder="What support do you have? (e.g., trusted friends or family, a safe place to go, some savings)"
                rows={4}
              />
              {state.errors?.resourcesAvailable && <p className="text-sm text-destructive">{state.errors.resourcesAvailable[0]}</p>}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state.plan && (
        <div className="space-y-4">
            <h3 className="font-headline text-2xl font-semibold tracking-tight">Your Generated Plan</h3>
            <PlanResult plan={state.plan} />
        </div>
      )}
    </div>
  );
}
