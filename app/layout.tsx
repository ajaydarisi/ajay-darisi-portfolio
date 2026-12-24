import type { Metadata, Viewport } from 'next';
import { DM_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import portfolioData from '@/data/portfolio.json';
import './globals.css';

const { profile } = portfolioData;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  url: 'https://ajay.darisi.in',
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location,
  },
  sameAs: [
    profile.socials.github,
    profile.socials.linkedin,
    profile.socials.twitter,
  ],
};

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f2ea' },
    { media: '(prefers-color-scheme: dark)', color: '#0f2724' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ajay.darisi.in'),
  title: 'Ajay Darisi - Software Engineer',
  description: 'Ajay Darisi is a software engineer in Bengaluru who builds web and mobile products end to end, including Vihari, a group trip app that AI assistants can use.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ajay Darisi - Software Engineer',
    description: 'Ajay Darisi is a software engineer in Bengaluru who builds web and mobile products end to end, including Vihari, a group trip app that AI assistants can use.',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ajay Darisi - Software Engineer',
    description: 'Ajay Darisi is a software engineer in Bengaluru who builds web and mobile products end to end, including Vihari, a group trip app that AI assistants can use.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon-64.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={dmSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
