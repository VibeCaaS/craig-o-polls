import Link from 'next/link';
import { BarChart3 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Craig-O-Polls</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Create quick polls and surveys in seconds. Share anywhere, get instant results.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="font-semibold">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/create" className="hover:text-foreground transition-colors">
                  Create Poll
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/api" className="hover:text-foreground transition-colors">
                  API
                </Link>
              </li>
              <li>
                <a 
                  href="https://github.com/vibecaas/craig-o-polls" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a 
                  href="https://vibecaas.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  VibeCaaS
                </a>
              </li>
              <li>
                <a 
                  href="https://neuralquantum.ai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  NeuralQuantum.ai
                </a>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a href="https://vibecaas.com" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://vibecaas.com/assets/VibeCaaSIcon_1754083072925-B9dmwIle.png" 
                  alt="VibeCaaS" 
                  className="h-8 w-auto opacity-70 hover:opacity-100 transition-opacity"
                />
              </a>
              <a href="https://neuralquantum.ai" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://www.neuralquantum.ai/assets/logo-with-text.png" 
                  alt="NeuralQuantum.ai" 
                  className="h-6 w-auto opacity-70 hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2026 Craig-O-Polls powered by{' '}
              <a 
                href="https://vibecaas.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                VibeCaaS.com
              </a>{' '}
              a division of{' '}
              <a 
                href="https://neuralquantum.ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                NeuralQuantum.ai LLC
              </a>
              . All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
