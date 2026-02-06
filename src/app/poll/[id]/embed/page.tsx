'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { nanoid } from 'nanoid';
import { usePollStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, AlertCircle, BarChart3, ExternalLink } from 'lucide-react';
import { PollResponse } from '@/types/poll';

export default function EmbedPage() {
  const params = useParams();
  const { getPoll, addResponse, hasVoted, getResponsesForPoll } = usePollStore();
  const [mounted, setMounted] = useState(false);
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [voterId, setVoterId] = useState('');
  const [alreadyVoted, setAlreadyVoted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setMounted(true);
    let id = localStorage.getItem('craig-o-polls-voter-id');
    if (!id) {
      id = nanoid();
      localStorage.setItem('craig-o-polls-voter-id', id);
    }
    setVoterId(id);
  }, []);

  useEffect(() => {
    if (voterId && params.id) {
      setAlreadyVoted(hasVoted(params.id as string, voterId));
    }
  }, [voterId, params.id, hasVoted]);

  if (!mounted) {
    return (
      <div className="p-4 animate-pulse">
        <div className="h-32 bg-muted rounded" />
      </div>
    );
  }

  const poll = getPoll(params.id as string);

  if (!poll) {
    return (
      <div className="p-4">
        <Card>
          <CardContent className="py-8 text-center">
            <AlertCircle className="h-8 w-8 mx-auto mb-2 text-destructive" />
            <p className="text-sm text-muted-foreground">Poll not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (alreadyVoted || submitted) {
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
    setSubmitted(true);
  };

  const getOptionPercentage = (votes: number) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  // Show results after voting
  if (submitted || alreadyVoted) {
    return (
      <div className="p-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{poll.title}</CardTitle>
              <Badge variant="outline">{poll.totalVotes} votes</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {submitted && !alreadyVoted && (
              <div className="flex items-center gap-2 text-green-600 text-sm mb-4">
                <CheckCircle2 className="h-4 w-4" />
                Thank you for voting!
              </div>
            )}

            {poll.questions.map((question, index) => (
              <div key={question.id} className="space-y-2">
                <p className="font-medium text-sm">
                  Q{index + 1}. {question.text}
                </p>
                {question.type === 'multiple-choice' && question.options && (
                  <div className="space-y-2">
                    {question.options
                      .sort((a, b) => b.votes - a.votes)
                      .map((option) => {
                        const percentage = getOptionPercentage(option.votes);
                        return (
                          <div key={option.id} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>{option.text}</span>
                              <span>{option.votes} ({percentage}%)</span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-2 border-t">
              <a
                href={`${window.location.origin}/poll/${poll.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                Powered by Craig-O-Polls
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show voting form
  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{poll.title}</CardTitle>
              {poll.isAnonymous && (
                <Badge variant="secondary" className="text-xs">Anonymous</Badge>
              )}
            </div>
            {poll.description && (
              <p className="text-sm text-muted-foreground">{poll.description}</p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {poll.questions.map((question, index) => (
              <div key={question.id} className="space-y-2">
                <p className="font-medium text-sm">
                  Q{index + 1}. {question.text}
                  {question.required && <span className="text-destructive ml-1">*</span>}
                </p>

                {question.type === 'multiple-choice' && question.options && (
                  <RadioGroup
                    value={responses[question.id] as string || ''}
                    onValueChange={(value) =>
                      setResponses({ ...responses, [question.id]: value })
                    }
                  >
                    <div className="space-y-1">
                      {question.options.map((option) => (
                        <div
                          key={option.id}
                          className="flex items-center space-x-2 p-2 rounded border hover:bg-accent cursor-pointer"
                          onClick={() => setResponses({ ...responses, [question.id]: option.id })}
                        >
                          <RadioGroupItem value={option.id} id={`embed-${option.id}`} />
                          <Label
                            htmlFor={`embed-${option.id}`}
                            className="flex-1 cursor-pointer text-sm font-normal"
                          >
                            {option.text}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                )}

                {question.type === 'rating' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{question.minRating}</span>
                      <span className="font-bold text-foreground">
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
                    />
                  </div>
                )}
              </div>
            ))}

            {error && (
              <div className="text-destructive text-xs flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {error}
              </div>
            )}

            <Button type="submit" size="sm" className="w-full">
              Submit Vote
            </Button>

            <div className="pt-2 border-t">
              <a
                href={`${window.location.origin}/poll/${poll.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                Powered by Craig-O-Polls
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
