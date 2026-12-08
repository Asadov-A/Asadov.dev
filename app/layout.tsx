import type { Metadata } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Pixelify_Sans, Press_Start_2P } from 'next/font/google';
import './globals.css';

const textFont = IBM_Plex_Sans({
  variable: '--font-text-sans',
  subsets: ['cyrillic', 'latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const displayFont = Pixelify_Sans({
  variable: '--font-display-pixel',
  subsets: ['cyrillic', 'latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const labelFont = IBM_Plex_Mono({
  variable: '--font-label-mono',
  subsets: ['cyrillic', 'latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const brandFont = Press_Start_2P({
  variable: '--font-brand-pixel',
  subsets: ['cyrillic', 'latin', 'latin-ext'],
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://asadovdev.uz'),
  title: {
    default: 'Asadbek Asadov | AsadovDev.uz',
    template: '%s | AsadovDev.uz',
  },
  description:
    'Asadbek Asadov (AsadovDev) is a full-stack developer from Uzbekistan building fast web applications with Next.js, React, Vue.js, Nuxt.js, TypeScript, Node.js, Express, PostgreSQL, and SQLite.',
  keywords: [
    'Асадов',
    'Асадбек',
    'Asadov',
    'Asadbek',
    'Asadovdev',
    'Asadbekdev',
    'Asadov dev',
    'Asadov developer',
    'ischi24 founder',
    'full-stack developer Uzbekistan',
    'Next.js developer',
    'React developer',
    'Vue.js developer',
    'Nuxt.js developer',
    'Node.js developer',
    'Express developer',
    'PostgreSQL',
  ],
  alternates: { canonical: 'https://asadovdev.uz' },
  category: 'technology',
  authors: [{ name: 'Asadbek Asadov' }],
  creator: 'Asadbek Asadov',
  publisher: 'Asadbek Asadov',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    title: 'Asadbek Asadov | Full-Stack Developer',
    description:
      'Full-stack developer from Uzbekistan building fast, purposeful web applications with Next.js, React, Vue.js, Nuxt.js, Node.js, Express, and PostgreSQL.',
    type: 'website',
    locale: 'en_US',
    url: 'https://asadovdev.uz',
    siteName: 'AsadovDev.uz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asadbek Asadov | Full-Stack Developer',
    description:
      'Full-stack developer from Uzbekistan building fast, purposeful web applications with Next.js, React, Vue.js, Nuxt.js, Node.js, Express, and PostgreSQL.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"       className={`${textFont.variable} ${displayFont.variable} ${labelFont.variable} ${brandFont.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Asadbek Asadov',
              alternateName: ['Асадбек Асадов', 'AsadovDev', 'Asadbekdev'],
              url: 'https://asadovdev.uz',
              jobTitle: 'Full-Stack Developer',
              description:
                'Full-stack developer from Uzbekistan specializing in Next.js, React, Vue.js, Nuxt.js, TypeScript, Node.js, Express, PostgreSQL, and SQLite.',
              sameAs: [
                'https://github.com/Asadov-A',
                'https://www.linkedin.com/in/asadbek-asadov-a99a1a396/',
                'https://x.com/Asadbek1234500',
              ],
              knowsAbout: [
                'Next.js',
                'React',
                'Vue.js',
                'Nuxt.js',
                'TypeScript',
                'Node.js',
                'Express',
                'PostgreSQL',
                'SQLite',
                'Unity',
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
