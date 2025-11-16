"use client";

import './globals.css';
import { Inter } from 'next/font/google';
import clsx from 'clsx';
import { ReactNode, useEffect } from 'react';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.style.setProperty('--font-family', inter.style.fontFamily);
  }, []);

  return (
    <html lang="en">
      <body className={clsx(inter.className, 'antialiased')}>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
