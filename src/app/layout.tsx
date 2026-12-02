import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeHydrator } from '@/components/common/ThemeHydrator';
import { ChunkErrorRecovery } from '@/components/common/ChunkErrorRecovery';

export const metadata: Metadata = {
  title: 'Sriprabanchan V — Full Stack AI Engineer / Full Stack Python Developer',
  description:
    'Sriprabanchan V — Full Stack AI Engineer / Full Stack Python Developer. Building intelligent, scalable applications by combining Full Stack Development, AI and Problem Solving.',
  keywords: [
    'Sriprabanchan V',
    'Full Stack AI Engineer',
    'Full Stack Python Developer',
    'Next.js',
    'Django',
    'Flask',
    'Machine Learning',
    'Deep Learning',
    'Competitive Programming',
    'LeetCode',
    'CodeChef',
    'Coimbatore',
  ],
  authors: [{ name: 'Sriprabanchan V' }],
  openGraph: {
    title: 'Sriprabanchan V — Full Stack AI Engineer / Full Stack Python Developer',
    description:
      'Building intelligent, scalable applications by combining Full Stack Development, AI and Problem Solving.',
    url: 'https://github.com/sri986501',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sriprabanchan V — Full Stack AI Engineer / Full Stack Python Developer',
    description:
      'Building intelligent, scalable applications by combining Full Stack Development, AI and Problem Solving.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sriprabanchan V',
  alternateName: 'sri986501',
  jobTitle: 'Full Stack AI Engineer / Full Stack Python Developer',
  email: 'mailto:sri592007@gmail.com',
  telephone: '+916381168356',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641402',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Kalaignar Karunanidhi Institute of Technology',
  },
  knowsAbout: [
    'Python',
    'Artificial Intelligence',
    'Machine Learning',
    'Natural Language Processing',
    'Deep Learning',
    'Django',
    'Flask',
    'Next.js',
    'TypeScript',
    'Competitive Programming',
    'MySQL',
    'MongoDB',
    'Supabase',
  ],
  sameAs: [
    'https://github.com/sri986501',
    'https://linkedin.com/in/sriprabanchan-vetriyazhagan',
    'https://leetcode.com/711524bad163',
    'https://codechef.com/users/sriveridevi',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-dev-bg text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-violet-600 selection:text-white">
        <ThemeHydrator />
        <ChunkErrorRecovery />
        {children}
      </body>
    </html>
  );
}
