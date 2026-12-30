import { author, seoData, socialLinks } from '@/lib/content/portfolio';
import ThemeProvider from '@/lib/hooks/use-theme';
import fontVariables from '@/lib/utils/fonts';

import MotionRoot from '@/components/ui/MotionRoot';

import '../styles/globals.css';
import { Analytics } from '@vercel/analytics/next';
import { Metadata } from 'next';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://vinaykhapare.vercel.app'
    : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoData.title,
    template: `%s | ${author.name}`,
  },
  description: seoData.description,
  keywords: seoData.keywords,
  authors: [{ name: author.name, url: siteUrl }],
  creator: author.name,
  publisher: author.name,
  alternates: {
    canonical: '/',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f2ec' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1110' },
  ],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vinaykhapare.vercel.app',
    title: seoData.title,
    description: seoData.description,
    siteName: `${author.name} — Engineering Portfolio`,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${author.name} — Full-Stack Developer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seoData.title,
    description: seoData.description,
    images: ['/og-image.jpg'],
    creator: '@khaparevinay',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://vinaykhapare.vercel.app/#person',
      name: author.name,
      jobTitle: 'Full-Stack Developer',
      description: seoData.description,
      email: author.email,
      url: 'https://vinaykhapare.vercel.app',
      sameAs: [
        socialLinks.github,
        socialLinks.linkedin,
        socialLinks.twitter,
        socialLinks.instagram,
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'DKTE Society’s Textile and Engineering Institute',
      },
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        '.NET',
        'PostgreSQL',
        'MongoDB',
        'Full-Stack Web Development',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://vinaykhapare.vercel.app/#website',
      url: 'https://vinaykhapare.vercel.app',
      name: `${author.name} — Engineering Portfolio`,
      description: seoData.description,
      publisher: {
        '@id': 'https://vinaykhapare.vercel.app/#person',
      },
      inLanguage: 'en-US',
    },
  ],
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('darkMode');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored !== null ? JSON.parse(stored) : prefersDark;
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e) {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
          id="no-flash-theme-script"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`text-ink-secondary bg-bg ${fontVariables} min-h-screen antialiased`}>
        <ThemeProvider>
          <MotionRoot>{children}</MotionRoot>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
