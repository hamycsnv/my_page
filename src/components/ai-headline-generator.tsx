'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateHeadlinesAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Bot, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type AIHeadlineGeneratorProps = {
  onHeadlineSelect: (selection: { headline: string; subheadline: string }) => void;
  closeSheet: () => void;
};

const initialState = {
  message: '',
  data: undefined,
  errors: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : 'Generate Headlines'}
      <Sparkles className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function AIHeadlineGenerator({ onHeadlineSelect, closeSheet }: AIHeadlineGeneratorProps) {
  const [state, formAction] = useFormState(generateHeadlinesAction, initialState);

  const handleSelect = (headline: string, subheadline: string) => {
    onHeadlineSelect({ headline, subheadline });
    closeSheet();
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3">
        <Bot className="w-8 h-8 text-primary" />
        <div>
          <h3 className="text-lg font-semibold">AI Content Generator</h3>
          <p className="text-sm text-muted-foreground">Craft the perfect headline for your audience.</p>
        </div>
      </div>
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="topic">Topic</Label>
          <Input id="topic" name="topic" placeholder="e.g., Enterprise cloud services" defaultValue="cloud services for enterprise" />
          {state.errors?.topic && <p className="text-sm text-destructive">{state.errors.topic}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="keywords">Keywords</Label>
          <Textarea id="keywords" name="keywords" placeholder="e.g., security, scalability, cost-effective" defaultValue="security, scalability, cost-effective, reliable, innovative" />
          {state.errors?.keywords && <p className="text-sm text-destructive">{state.errors.keywords}</p>}
        </div>
        <SubmitButton />
      </form>

      {state.message === 'Failed to generate headlines.' && (
          <Alert variant="destructive">
            <AlertTitle>Generation Failed</AlertTitle>
            <AlertDescription>
              There was an error generating headlines. Please check your API key and try again.
            </AlertDescription>
          </Alert>
        )}

      {state.data && (
        <div className="space-y-4">
          <h4 className="font-semibold">Generated Options:</h4>
          {state.data.map((item, index) => (
            <Card key={index} className="bg-background/50">
              <CardHeader>
                <CardTitle className="text-base">{item.headline}</CardTitle>
                <CardDescription>{item.subheadline}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" size="sm" onClick={() => handleSelect(item.headline, item.subheadline)}>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Apply
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
