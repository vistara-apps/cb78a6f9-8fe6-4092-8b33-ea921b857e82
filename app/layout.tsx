import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'EcoTrack - Track your carbon footprint',
  description: 'Track your carbon footprint, earn rewards, and make sustainability social.',
  openGraph: {
    title: 'EcoTrack',
    description: 'Track your carbon footprint, earn rewards, and make sustainability social.',
    type: 'website',
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': '/api/og',
    'fc:frame:button:1': 'Start Tracking',
    'fc:frame:post_url': '/api/frame',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
