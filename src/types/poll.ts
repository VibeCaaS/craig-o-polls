export type QuestionType = 'multiple-choice' | 'rating' | 'text';

export interface Option {
  id: string;
  text: string;
  votes: number;
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: Option[];
  required: boolean;
  minRating?: number;
  maxRating?: number;
}

export interface Poll {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
  isAnonymous: boolean;
  isActive: boolean;
  userId?: string;
  totalVotes: number;
  expiresAt?: string;
}

export interface Vote {
  id: string;
  pollId: string;
  questionId: string;
  optionId?: string;
  ratingValue?: number;
  textValue?: string;
  createdAt: string;
  voterId?: string;
}

export interface PollResponse {
  pollId: string;
  responses: {
    questionId: string;
    optionId?: string;
    ratingValue?: number;
    textValue?: string;
  }[];
  voterId?: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  plan: 'free' | 'pro';
  pollsThisMonth: number;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  createdAt: string;
}
