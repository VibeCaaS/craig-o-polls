'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Plus, LayoutDashboard, Sparkles } from 'lucide-react';
import { usePollStore } from '@/lib/store';

export function Header() {
  const pathname = usePathname();
  const { currentUser } = usePollStore();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <BarChart3 className="h-7 w-7 text-primary" />
            <span className="font-bold text-xl">Craig-O-Polls</span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === '/' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/create" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === '/create' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Create Poll
            </Link>
            <Link 
              href="/dashboard" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === '/dashboard' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              href="/pricing" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === '/pricing' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <Badge variant={currentUser.plan === 'pro' ? 'default' : 'secondary'}>
                  {currentUser.plan === 'pro' ? (
                    <>
                      <Sparkles className="h-3 w-3 mr-1" />
                      Pro
                    </>
                  ) : (
                    `Free (${currentUser.pollsThisMonth}/10)`
                  )}
                </Badge>
                <Button asChild size="sm">
                  <Link href="/create">
                    <Plus className="h-4 w-4 mr-1" />
                    New Poll
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard">
                    <LayoutDashboard className="h-4 w-4 mr-1" />
                    Dashboard
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/create">
                    <Plus className="h-4 w-4 mr-1" />
                    Create Poll
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
