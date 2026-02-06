# Craig-O-Polls

🗳️ Quick poll and survey creator - Create polls in seconds, share anywhere, get instant results.

**Live:** [https://craig-o-polls.vibecaas.app](https://craig-o-polls.vibecaas.app)

## Features

- ✅ **Multiple Choice Questions** - Create classic polls with unlimited options
- ⭐ **Rating Scales** - Customizable 1-5 or 1-10 rating scales
- 🔒 **Anonymous Voting** - Enable anonymous responses for honest feedback
- 📊 **Results Dashboard** - Real-time results with beautiful visualizations
- 🔗 **Embed Anywhere** - Get embed code for any website or blog
- ⚡ **Instant Sharing** - Share with a simple link, works on any device

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand (with persistence)
- **Payments:** Stripe
- **Deployment:** Vercel

## Pricing

| Plan | Price | Features |
|------|-------|----------|
| **Free** | $0/month | 10 polls/month, unlimited responses, all question types |
| **Pro** | $9/month | Unlimited polls, advanced analytics, custom branding, API access |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/VibeCaaS/craig-o-polls.git
cd craig-o-polls

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Stripe
STRIPE_SECRET_KEY=sk_xxx
STRIPE_PUBLISHABLE_KEY=pk_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRICE_ID=price_xxx
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── checkout/     # Stripe checkout
│   │   └── webhook/      # Stripe webhooks
│   ├── create/           # Poll creator page
│   ├── dashboard/        # User dashboard
│   ├── poll/[id]/        # Poll pages (vote, results, embed)
│   └── pricing/          # Pricing page
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── poll-creator.tsx  # Poll creation form
│   ├── poll-voter.tsx    # Voting interface
│   ├── results-dashboard.tsx
│   ├── header.tsx
│   └── footer.tsx
├── lib/
│   └── store.ts          # Zustand store
└── types/
    └── poll.ts           # TypeScript types
```

## Stripe Products

- **Product ID:** `prod_TvpBLJWVtvg2AO`
- **Price ID:** `price_1SxxXEEHBwvjwYhUf3ANdkat` ($9/month)

## Embed Code

To embed a poll on your website:

```html
<iframe 
  src="https://craig-o-polls.vibecaas.app/poll/YOUR_POLL_ID/embed" 
  width="100%" 
  height="500" 
  frameborder="0" 
  style="border-radius: 12px; border: 1px solid #e5e7eb;">
</iframe>
```

## License

MIT License

---

© 2026 Craig-O-Polls powered by [VibeCaaS.com](https://vibecaas.com) a division of [NeuralQuantum.ai LLC](https://neuralquantum.ai). All rights reserved.
