import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Craig-O-Polls - Quick Poll & Survey Creator',
  description: 'Create quick polls and surveys in seconds. Multiple choice, rating scales, anonymous voting, embed anywhere. Free to start, Pro for unlimited.',
  keywords: ['polls', 'surveys', 'voting', 'questionnaire', 'feedback', 'forms'],
  authors: [{ name: 'VibeCaaS', url: 'https://vibecaas.com' }],
  openGraph: {
    title: 'Craig-O-Polls - Quick Poll & Survey Creator',
    description: 'Create quick polls and surveys in seconds. Share anywhere, get instant results.',
    type: 'website',
    siteName: 'Craig-O-Polls',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Craig-O-Polls - Quick Poll & Survey Creator',
    description: 'Create quick polls and surveys in seconds. Share anywhere, get instant results.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
