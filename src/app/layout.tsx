import type { Metadata, Viewport } from 'next';
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/content';
import { ToastProvider } from '@/components/ui/Toast';
import Backdrop from '@/components/ui/Backdrop';
import Cursor from '@/components/ui/Cursor';
import Nav from '@/components/ui/Nav';
import CommandPalette from '@/components/ui/CommandPalette';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['opsz', 'wdth'],
  variable: '--font-display',
  display: 'swap',
});

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    'Hardik Agarwal',
    'Portfolio',
    'Full-stack Developer',
    'AI Developer',
    'VIT Vellore',
    'Next.js',
    'React',
    'RAG',
  ],
  authors: [{ name: SITE.name, url: siteUrl }],
  creator: SITE.name,
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: SITE.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0c0f',
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <ToastProvider>
          <Backdrop />
          <Cursor />
          <Nav />
          {children}
          <CommandPalette />
        </ToastProvider>
      </body>
    </html>
  );
}
