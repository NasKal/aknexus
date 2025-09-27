import './globals.css';
import type { Metadata } from 'next';
import { Ubuntu } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { LenisProvider } from '@/components/lenis-provider';

const ubuntu = Ubuntu({ 
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-ubuntu',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'AK Nexus - Full-Stack Development & Performance Marketing',
    template: '%s | AK Nexus',
  },
  description: 'Full-stack builds & performance marketing—one partner, AK Nexus. Modern web development, clean analytics, and measurable campaigns.',
  keywords: ['web development', 'digital marketing', 'Next.js', 'React', 'Google Ads', 'SEO'],
  authors: [{ name: 'AK Nexus' }],
  creator: 'AK Nexus',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aknexus.com',
    siteName: 'AK Nexus',
    title: 'AK Nexus - Full-Stack Development & Performance Marketing',
    description: 'Full-stack builds & performance marketing—one partner, AK Nexus.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'AK Nexus',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AK Nexus - Full-Stack Development & Performance Marketing',
    description: 'Full-stack builds & performance marketing—one partner, AK Nexus.',
    images: ['/og.png'],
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={ubuntu.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LenisProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}