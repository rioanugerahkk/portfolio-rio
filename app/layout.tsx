import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import LoadingScreen from '@/components/LoadingScreen';
import FloatingBackground from '@/components/FloatingBackground';
import Spotlight from '@/components/Spotlight';
import Cursor from '@/components/Cursor';
import ScrollProgress from '@/components/ScrollProgress';
// import StructuredData from '@/components/StructuredData';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-rio.vercel.app'),

  title: {
    default: 'Rio Anugerah Kusbianto | Software Engineer',
    template: '%s | Rio Anugerah Kusbianto',
  },

  description: 'Portfolio of Rio Anugerah Kusbianto, an Informatics student specializing in Software Engineering, Full Stack Web Development, Quality Assurance, and Artificial Intelligence.',

  keywords: [
    'Rio Anugerah Kusbianto',
    'Rio',
    'Software Engineer',
    'Web Developer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Laravel',
    'Next.js',
    'React',
    'TypeScript',
    'Spring Boot',
    'Machine Learning',
    'Computer Vision',
    'Quality Assurance',
    'Portfolio',
    'ITENAS',
  ],

  authors: [
    {
      name: 'Rio Anugerah Kusbianto',
      url: 'https://portfolio-rio.vercel.app',
    },
  ],

  creator: 'Rio Anugerah Kusbianto',

  publisher: 'Rio Anugerah Kusbianto',

  applicationName: 'Rio Portfolio',

  category: 'technology',

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: 'https://portfolio-rio.vercel.app',
  },

  openGraph: {
    type: 'website',

    locale: 'en_US',

    url: 'https://portfolio-rio.vercel.app',

    siteName: 'Rio Portfolio',

    title: 'Rio Anugerah Kusbianto | Software Engineer',

    description: 'Explore my portfolio showcasing Software Engineering, Full Stack Development, AI, Machine Learning, and Quality Assurance projects.',

    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rio Portfolio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Rio Anugerah Kusbianto',

    description: 'Software Engineer • Full Stack Developer • AI Enthusiast',

    creator: '@rioanugerahkk',

    images: ['/og-image.png'],
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <StructuredData /> */}

      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          bg-white
          text-slate-900
          antialiased
        `}
      >
        <LoadingScreen>
          <FloatingBackground />

          <Spotlight />

          <Cursor />

          <ScrollProgress />

          <main className="relative z-10">{children}</main>
        </LoadingScreen>
      </body>
    </html>
  );
}
