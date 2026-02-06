'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePollStore } from '@/lib/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  Code, 
  BarChart3,
  Share2,
  AlertCircle
} from 'lucide-react';

export default function SuccessPage() {
  const params = useParams();
  const router = useRouter();
  const { getPoll } = usePollStore();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto animate-pulse space-y-4">
          <div className="h-48 bg-muted rounded" />
        </div>
      </div>
    );
  }

  const poll = getPoll(params.id as string);
  const pollUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/poll/${params.id}` 
    : '';

  const embedCode = `<iframe src="${pollUrl}/embed" width="100%" height="500" frameborder="0" style="border-radius: 12px; border: 1px solid #e5e7eb;"></iframe>`;

  const copyToClipboard = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!poll) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="py-12 text-center">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-destructive" />
            <h2 className="text-xl font-semibold mb-2">Poll Not Found</h2>
            <Button onClick={() => router.push('/')}>Go Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Success Card */}
        <Card>
          <CardContent className="pt-8 text-center">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Poll Created Successfully!</h1>
            <p className="text-muted-foreground mb-4">
              Your poll &quot;{poll.title}&quot; is now live and ready to collect responses.
            </p>
            <Badge variant="secondary" className="mb-6">
              {poll.questions.length} question{poll.questions.length !== 1 ? 's' : ''}
            </Badge>
          </CardContent>
        </Card>

        {/* Share Link */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Share Your Poll
            </CardTitle>
            <CardDescription>
              Copy this link to share your poll anywhere
            </CardDescription>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>

        {/* Embed Code */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Code className="h-5 w-5" />
              Embed Code
            </CardTitle>
            <CardDescription>
              Add this poll to your website or blog
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="p-3 bg-muted rounded-md text-xs overflow-x-auto mb-3">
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
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Button variant="outline" asChild>
            <Link href="/dashboard">
              <BarChart3 className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/poll/${params.id}/results`}>
              View Results
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
