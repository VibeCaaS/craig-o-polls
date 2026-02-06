'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, Zap } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
  onSelect: () => void;
  disabled?: boolean;
  current?: boolean;
}

export function PricingCard({
  name,
  price,
  description,
  features,
  popular,
  buttonText,
  onSelect,
  disabled,
  current,
}: PricingCardProps) {
  return (
    <Card className={`relative flex flex-col ${popular ? 'border-primary shadow-lg scale-105' : ''}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground">
            <Sparkles className="h-3 w-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="text-center mb-6">
          <span className="text-4xl font-bold">{price}</span>
          {price !== 'Free' && <span className="text-muted-foreground">/month</span>}
        </div>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          variant={popular ? 'default' : 'outline'}
          onClick={onSelect}
          disabled={disabled || current}
        >
          {current ? (
            'Current Plan'
          ) : (
            <>
              {popular && <Zap className="h-4 w-4 mr-1" />}
              {buttonText}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

export const pricingPlans = [
  {
    name: 'Free',
    price: 'Free',
    description: 'Perfect for getting started',
    features: [
      '10 polls per month',
      'Unlimited responses',
      'Multiple choice questions',
      'Rating scale questions',
      'Anonymous voting',
      'Basic embed code',
      'Results dashboard',
    ],
    buttonText: 'Get Started',
  },
  {
    name: 'Pro',
    price: '$9',
    description: 'For power users and teams',
    features: [
      'Unlimited polls',
      'Unlimited responses',
      'All question types',
      'Advanced analytics',
      'Custom branding',
      'Priority embed',
      'Export to CSV/PDF',
      'Remove branding',
      'Priority support',
      'API access',
    ],
    popular: true,
    buttonText: 'Upgrade to Pro',
  },
];
