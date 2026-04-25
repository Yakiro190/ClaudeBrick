import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import '@/app/globals.css';
import { AppProviders } from '@/components/providers/app-providers';
import { TopNav } from '@/components/layout/top-nav';
import { SiteFooter } from '@/components/layout/site-footer';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700']
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500']
});

export const metadata: Metadata = {
  title: 'ClaudeBrick — Build the right Claude stack',
  description: 'Curated GitHub tools, skills, and add-ons for smarter Claude workflows. Skip the noise. Install what matters.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${mono.variable}`}>
      <body>
        <AppProviders>
          <div className="relative min-h-screen overflow-x-hidden">
            <div className="pointer-events-none fixed inset-0 -z-10 bg-hero-glow" />
            <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-fade bg-[size:32px_32px]" />
            <TopNav />
            {children}
            <SiteFooter />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
