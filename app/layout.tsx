
import type { Metadata } from 'next';
import { Header, Footer } from '../components/SiteChrome';

import './pragya.css';
import './pragya-v9.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://pragyaedu.in'),

  title: {
    default: 'Pragya Academy | IT & Professional Training in Sivakasi',
    template: '%s | Pragya Academy',
  },

  description:
    'Pragya Academy, Sivakasi, offers training in Data Analytics, Artificial Intelligence, Agentic AI, Full Stack Development, Tally, Digital Marketing and Spoken English.',

  applicationName: 'Pragya Academy',

  authors: [
    { name: 'Pragya Academy' }
  ],

  creator: 'Pragya Academy',
  publisher: 'Pragya Academy',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Pragya Academy',
    title: 'Pragya Academy | Technology, English & Professional Skills',
    description:
      'Build practical skills through technology training, English communication and professional certification pathways at Pragya Academy, Sivakasi.',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Pragya Academy | Technology & Professional Training',
    description:
      'Learn technology, communication and career-focused professional skills at Pragya Academy, Sivakasi.',
  },

  category: 'education',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
