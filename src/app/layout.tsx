import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import React from 'react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Clinic Follow-up Queue — Streamline client follow-ups',
  description: 'Clinic Follow-up Queue helps wellness clinic operators streamline follow-up tasks, reminders, and client readiness, preventing lost repeat visits and improving patient engagement.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        {/* Demo Mode Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span role="img" aria-label="lightning-bolt">⚡</span> Demo Mode — Clinic Follow-up Queue · Built with NEXUS OS
          </span>
          <Link href="/dashboard" className="text-white hover:text-zinc-300 transition-colors">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9"> {/* Offset for the fixed top banner */}
          {children}
        </div>
      </body>
    </html>
  );
}