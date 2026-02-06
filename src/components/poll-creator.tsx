'use client';

import { useState } from 'react';
import { nanoid } from 'nanoid';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, GripVertical, BarChart3 } from 'lucide-react';
import { usePollStore } from '@/lib/store';
import { Question, QuestionType, Poll } from '@/types/poll';

export function PollCreator() {
  const router = useRouter();
  const { addPoll, currentUser, incrementPollCount } = usePollStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState('');

  const canCreatePoll = () => {
    if (!currentUser) return true; // Demo mode
    if (currentUser.plan === 'pro') return true;
    return currentUser.pollsThisMonth < 10;
  };

  const addQuestion = (type: QuestionType) => {
    const newQuestion: Question = {
      id: nanoid(),
      type,
      text: '',
      required: true,
      options: type === 'multiple-choice' ? [
        { id: nanoid(), text: '', votes: 0 },
        { id: nanoid(), text: '', votes: 0 },
      ] : undefined,
      minRating: type === 'rating' ? 1 : undefined,
      maxRating: type === 'rating' ? 5 : undefined,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, ...updates } : q));
  };

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const addOption = (questionId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId && q.options) {
        return {
          ...q,
          options: [...q.options, { id: nanoid(), text: '', votes: 0 }],
        };
      }
      return q;
    }));
  };

  const updateOption = (questionId: string, optionId: string, text: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId && q.options) {
        return {
          ...q,
          options: q.options.map(o => o.id === optionId ? { ...o, text } : o),
        };
      }
      return q;
    }));
  };

  const deleteOption = (questionId: string, optionId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId && q.options && q.options.length > 2) {
        return {
          ...q,
          options: q.options.filter(o => o.id !== optionId),
        };
      }
      return q;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!canCreatePoll()) {
      setError('You have reached your monthly poll limit. Upgrade to Pro for unlimited polls!');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a poll title');
      return;
    }

    if (questions.length === 0) {
      setError('Please add at least one question');
      return;
    }

    // Validate questions
    for (const q of questions) {
      if (!q.text.trim()) {
        setError('Please fill in all question texts');
        return;
      }
      if (q.type === 'multiple-choice' && q.options) {
        for (const opt of q.options) {
          if (!opt.text.trim()) {
            setError('Please fill in all option texts');
            return;
          }
        }
      }
    }

    const poll: Poll = {
      id: nanoid(10),
      title: title.trim(),
      description: description.trim() || undefined,
      questions,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isAnonymous,
      isActive: true,
      userId: currentUser?.id,
      totalVotes: 0,
    };

    addPoll(poll);
    if (currentUser) {
      incrementPollCount();
    }
    router.push(`/poll/${poll.id}/success`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Create New Poll
          </CardTitle>
          <CardDescription>
            Create a quick poll or survey and share it with anyone
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Poll Title *</Label>
            <Input
              id="title"
              placeholder="What's your poll about?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              placeholder="Add more context for your poll..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="anonymous"
              checked={isAnonymous}
              onCheckedChange={(checked) => setIsAnonymous(checked as boolean)}
            />
            <Label htmlFor="anonymous" className="text-sm font-normal">
              Allow anonymous voting
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Questions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Questions</h3>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addQuestion('multiple-choice')}
            >
              <Plus className="h-4 w-4 mr-1" />
              Multiple Choice
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addQuestion('rating')}
            >
              <Plus className="h-4 w-4 mr-1" />
              Rating Scale
            </Button>
          </div>
        </div>

        {questions.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center text-muted-foreground">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No questions yet. Click a button above to add one!</p>
            </CardContent>
          </Card>
        )}

        {questions.map((question, index) => (
          <Card key={question.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVertical className="h-5 w-5 text-muted-foreground" />
                  <Badge variant="secondary">
                    {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Rating Scale'}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Question {index + 1}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteQuestion(question.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Question Text *</Label>
                <Input
                  placeholder="Enter your question..."
                  value={question.text}
                  onChange={(e) => updateQuestion(question.id, { text: e.target.value })}
                />
              </div>

              {question.type === 'multiple-choice' && question.options && (
                <div className="space-y-2">
                  <Label>Options</Label>
                  {question.options.map((option, optIndex) => (
                    <div key={option.id} className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground w-6">
                        {optIndex + 1}.
                      </span>
                      <Input
                        placeholder={`Option ${optIndex + 1}`}
                        value={option.text}
                        onChange={(e) => updateOption(question.id, option.id, e.target.value)}
                        className="flex-1"
                      />
                      {question.options!.length > 2 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteOption(question.id, option.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addOption(question.id)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Option
                  </Button>
                </div>
              )}

              {question.type === 'rating' && (
                <div className="flex gap-4">
                  <div className="space-y-2">
                    <Label>Min Rating</Label>
                    <Select
                      value={String(question.minRating)}
                      onValueChange={(v) => updateQuestion(question.id, { minRating: parseInt(v) })}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[0, 1].map(n => (
                          <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Max Rating</Label>
                    <Select
                      value={String(question.maxRating)}
                      onValueChange={(v) => updateQuestion(question.id, { maxRating: parseInt(v) })}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[5, 10].map(n => (
                          <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`required-${question.id}`}
                  checked={question.required}
                  onCheckedChange={(checked) => 
                    updateQuestion(question.id, { required: checked as boolean })
                  }
                />
                <Label htmlFor={`required-${question.id}`} className="text-sm font-normal">
                  Required question
                </Label>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.push('/')}>
          Cancel
        </Button>
        <Button type="submit" size="lg">
          Create Poll
        </Button>
      </div>
    </form>
  );
}
