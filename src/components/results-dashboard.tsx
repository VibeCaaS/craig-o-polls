'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  BarChart3, 
  Share2, 
  Code, 
  Copy, 
  CheckCircle2, 
  Users,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { Poll } from '@/types/poll';
import { usePollStore } from '@/lib/store';

interface ResultsDashboardProps {
  poll: Poll;
}

export function ResultsDashboard({ poll }: ResultsDashboardProps) {
  const router = useRouter();
  const { getResponsesForPoll } = usePollStore();
  const [copied, setCopied] = useState<string | null>(null);
  
  const responses = getResponsesForPoll(poll.id);
  const pollUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/poll/${poll.id}` 
    : '';

  const embedCode = `<iframe 
  src="${pollUrl}/embed" 
  width="100%" 
  height="500" 
  frameborder="0" 
  style="border-radius: 12px; border: 1px solid #e5e7eb;">
</iframe>`;

  const copyToClipboard = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const getOptionPercentage = (votes: number) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  const getAverageRating = (questionId: string) => {
    const questionResponses = responses
      .flatMap(r => r.responses)
      .filter(r => r.questionId === questionId && r.ratingValue !== undefined);
    
    if (questionResponses.length === 0) return 0;
    
    const sum = questionResponses.reduce((acc, r) => acc + (r.ratingValue || 0), 0);
    return (sum / questionResponses.length).toFixed(1);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-3">
                <BarChart3 className="h-7 w-7 text-primary" />
                {poll.title}
              </CardTitle>
              {poll.description && (
                <CardDescription className="mt-2">{poll.description}</CardDescription>
              )}
            </div>
            <div className="flex gap-2">
              <Badge variant={poll.isActive ? 'default' : 'secondary'}>
                {poll.isActive ? 'Active' : 'Closed'}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-accent rounded-lg">
              <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{poll.totalVotes}</div>
              <div className="text-sm text-muted-foreground">Total Votes</div>
            </div>
            <div className="text-center p-4 bg-accent rounded-lg">
              <BarChart3 className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{poll.questions.length}</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </div>
            <div className="text-center p-4 bg-accent rounded-lg">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">
                {poll.isAnonymous ? 'Yes' : 'No'}
              </div>
              <div className="text-sm text-muted-foreground">Anonymous</div>
            </div>
            <div className="text-center p-4 bg-accent rounded-lg">
              <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{responses.length}</div>
              <div className="text-sm text-muted-foreground">Responses</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Share & Embed */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Share & Embed</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="link">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="link">
                <Share2 className="h-4 w-4 mr-2" />
                Share Link
              </TabsTrigger>
              <TabsTrigger value="embed">
                <Code className="h-4 w-4 mr-2" />
                Embed Code
              </TabsTrigger>
            </TabsList>
            <TabsContent value="link" className="mt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={pollUrl}
                  className="flex-1 px-3 py-2 text-sm border rounded-md bg-muted"
                />
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(pollUrl, 'link')}
                >
                  {copied === 'link' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.open(pollUrl, '_blank')}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="embed" className="mt-4">
              <div className="space-y-3">
                <pre className="p-3 bg-muted rounded-md text-xs overflow-x-auto">
                  {embedCode}
                </pre>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(embedCode, 'embed')}
                  className="w-full"
                >
                  {copied === 'embed' ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Embed Code
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Results by Question */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Results by Question</h3>
        
        {poll.questions.map((question, index) => (
          <Card key={question.id}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-primary">Q{index + 1}.</span>
                {question.text}
              </CardTitle>
              <Badge variant="outline" className="w-fit">
                {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Rating Scale'}
              </Badge>
            </CardHeader>
            <CardContent>
              {question.type === 'multiple-choice' && question.options && (
                <div className="space-y-4">
                  {question.options
                    .sort((a, b) => b.votes - a.votes)
                    .map((option, optIndex) => {
                      const percentage = getOptionPercentage(option.votes);
                      const isWinner = optIndex === 0 && option.votes > 0;
                      
                      return (
                        <div key={option.id} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className={`font-medium ${isWinner ? 'text-primary' : ''}`}>
                              {isWinner && '🏆 '}{option.text}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {option.votes} votes ({percentage}%)
                            </span>
                          </div>
                          <Progress 
                            value={percentage} 
                            className={`h-3 ${isWinner ? '[&>div]:bg-primary' : ''}`}
                          />
                        </div>
                      );
                    })}
                </div>
              )}

              {question.type === 'rating' && (
                <div className="text-center py-6">
                  <div className="text-5xl font-bold text-primary mb-2">
                    {getAverageRating(question.id)}
                  </div>
                  <div className="text-muted-foreground">
                    Average Rating (out of {question.maxRating})
                  </div>
                  <div className="mt-4 flex justify-center">
                    <Progress 
                      value={(Number(getAverageRating(question.id)) / question.maxRating!) * 100} 
                      className="h-4 w-64"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => router.push(`/poll/${poll.id}`)}>
          Vote Again (New Device)
        </Button>
        <Button onClick={() => router.push('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
