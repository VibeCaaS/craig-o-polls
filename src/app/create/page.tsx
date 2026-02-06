import { PollCreator } from '@/components/poll-creator';

export const metadata = {
  title: 'Create Poll - Craig-O-Polls',
  description: 'Create a new poll or survey in seconds. Multiple choice, rating scales, and more.',
};

export default function CreatePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PollCreator />
    </div>
  );
}
