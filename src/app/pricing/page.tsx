'use client';

import { useRouter } from 'next/navigation';
import { PricingCard, pricingPlans } from '@/components/pricing-card';
import { usePollStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

export default function PricingPage() {
  const router = useRouter();
  const { currentUser } = usePollStore();

  const handleSelectPlan = async (planName: string) => {
    if (planName === 'Free') {
      router.push('/create');
    } else {
      // Redirect to Stripe checkout
      window.location.href = '/api/checkout';
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="h-3 w-3 mr-1" />
            Simple Pricing
          </Badge>
          <h1 className="text-4xl font-bold mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-muted-foreground">
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.name}
              {...plan}
              onSelect={() => handleSelectPlan(plan.name)}
              current={currentUser?.plan === plan.name.toLowerCase()}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold mb-4">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div>
              <h4 className="font-medium mb-2">Can I cancel anytime?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! You can cancel your Pro subscription at any time. You&apos;ll keep Pro features until the end of your billing period.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">What happens when I hit my limit?</h4>
              <p className="text-sm text-muted-foreground">
                On the Free plan, you can create up to 10 polls per month. Existing polls continue to collect responses.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Do responses ever expire?</h4>
              <p className="text-sm text-muted-foreground">
                No! All your poll data and responses are kept forever, regardless of your plan.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Can I embed polls on my website?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, all plans include embed functionality. Pro users can remove Craig-O-Polls branding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
