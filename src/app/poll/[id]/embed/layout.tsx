import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Craig-O-Polls - Embedded Poll',
};

export default function EmbedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-transparent">
        {children}
      </body>
    </html>
  );
}
