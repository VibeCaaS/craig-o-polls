'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { nanoid } from 'nanoid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertCircle, BarChart3 } from 'lucide-react';
import { usePollStore } from '@/lib/store';
import { Poll, PollResponse } from '@/types/poll';

interface PollVoterProps {
  poll: Poll;
}

export function PollVoter({ poll }: PollVoterProps) {
  const router = useRouter();
  const { addResponse, hasVoted } = usePollStore();
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [error, setError] = useState('');
  const [voterId, setVoterId] = useState('');
  const [alreadyVoted, setAlreadyVoted] = useState(false);

  useEffect(() => {
    // Generate or retrieve voter ID
    let id = localStorage.getItem('craig-o-polls-voter-id');
    if (!id) {
      id = nanoid();
      localStorage.setItem('craig-o-polls-voter-id', id);
    }
    setVoterId(id);
    setAlreadyVoted(hasVoted(poll.id, id));
  }, [poll.id, hasVoted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (alreadyVoted) {
      setError('You have already voted in this poll');
      return;
    }

    // Validate required questions
    for (const question of poll.questions) {
      if (question.required && responses[question.id] === undefined) {
        setError('Please answer all required questions');
        return;
      }
    }

    const pollResponse: PollResponse = {
      pollId: poll.id,
      responses: poll.questions.map((q) => ({
        questionId: q.id,
        optionId: q.type === 'multiple-choice' ? responses[q.id] as string : undefined,
        ratingValue: q.type === 'rating' ? responses[q.id] as number : undefined,
      })),
      voterId: poll.isAnonymous ? undefined : voterId,
      createdAt: new Date().toISOString(),
    };

    addResponse(pollResponse);
    router.push(`/poll/${poll.id}/results`);
  };

  if (!poll.isActive) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="py-12 text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-xl font-semibold mb-2">Poll Closed</h2>
          <p className="text-muted-foreground">This poll is no longer accepting responses.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => router.push(`/poll/${poll.id}/results`)}
          >
            View Results
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (alreadyVoted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="py-12 text-center">
          <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
          <h2 className="text-xl font-semibold mb-2">Already Voted</h2>
          <p className="text-muted-foreground mb-4">
            You have already submitted your response to this poll.
          </p>
          <Button onClick={() => router.push(`/poll/${poll.id}/results`)}>
            View Results
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{poll.title}</CardTitle>
              {poll.description && (
                <CardDescription className="mt-2">{poll.description}</CardDescription>
              )}
            </div>
            <div className="flex gap-2">
              {poll.isAnonymous && (
                <Badge variant="secondary">Anonymous</Badge>
              )}
              <Badge variant="outline">{poll.totalVotes} votes</Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {poll.questions.map((question, index) => (
        <Card key={question.id}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-primary">Q{index + 1}.</span>
              {question.text}
              {question.required && <span className="text-destructive">*</span>}
            </CardTitle>
            <Badge variant="outline" className="w-fit">
              {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Rating Scale'}
            </Badge>
          </CardHeader>
          <CardContent>
            {question.type === 'multiple-choice' && question.options && (
              <RadioGroup
                value={responses[question.id] as string || ''}
                onValueChange={(value) =>
                  setResponses({ ...responses, [question.id]: value })
                }
              >
                <div className="space-y-3">
                  {question.options.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent cursor-pointer"
                      onClick={() => setResponses({ ...responses, [question.id]: option.id })}
                    >
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label
                        htmlFor={option.id}
                        className="flex-1 cursor-pointer font-normal"
                      >
                        {option.text}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}

            {question.type === 'rating' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{question.minRating}</span>
                  <span className="text-2xl font-bold text-primary">
                    {responses[question.id] ?? '-'}
                  </span>
                  <span>{question.maxRating}</span>
                </div>
                <Slider
                  min={question.minRating}
                  max={question.maxRating}
                  step={1}
                  value={[responses[question.id] as number ?? question.minRating!]}
                  onValueChange={([value]) =>
                    setResponses({ ...responses, [question.id]: value })
                  }
                  className="py-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {error && (
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <div className="flex justify-between items-center">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push(`/poll/${poll.id}/results`)}
        >
          <BarChart3 className="h-4 w-4 mr-2" />
          View Results
        </Button>
        <Button type="submit" size="lg">
          Submit Vote
        </Button>
      </div>
    </form>
  );
}
