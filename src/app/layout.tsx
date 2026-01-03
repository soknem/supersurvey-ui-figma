import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
const inter = Inter({
  subsets: ['latin'],
  display: 'swap'
});
export const metadata: Metadata = {
  title: {
    default: 'Super Survey - Modern Online Survey Platform',
    template: '%s | Super Survey'
  },
  description: 'Create, distribute, and analyze surveys with ease. Professional survey platform for businesses, researchers, and teams.',
  keywords: ['survey', 'forms', 'feedback', 'questionnaire', 'research', 'analytics'],
  authors: [{
    name: 'Super Survey Team'
  }],
  creator: 'Super Survey',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://supersurvey.com',
    title: 'Super Survey - Modern Online Survey Platform',
    description: 'Create, distribute, and analyze surveys with ease.',
    siteName: 'Super Survey'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Super Survey - Modern Online Survey Platform',
    description: 'Create, distribute, and analyze surveys with ease.',
    creator: '@supersurvey'
  },
  robots: {
    index: true,
    follow: true
  }
};
export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <html lang="en" className={inter.className}>
      <body className="antialiased">{children}</body>
    </html>;
}
