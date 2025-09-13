import type { Metadata } from 'next'
import React from 'react'
import { Inter, Poppins } from 'next/font/google'
import StructuredData from '../components/StructuredData'
import '../styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://hireautomationexperts.com'),
  title: {
    default: 'Hire Automation Experts - AI Hosting & Automation Services',
    template: '%s | Hire Automation Experts'
  },
  description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, RAG implementation, and custom automation services for businesses.',
  keywords: [
    'AI hosting',
    'automation services',
    'LLM model building',
    'fine-tuning services',
    'deep learning',
    'RAG solutions',
    'machine learning',
    'artificial intelligence',
    'AI consulting',
    'automation experts',
    'hire automation experts'
  ],
  authors: [{ name: 'Hire Automation Experts' }],
  creator: 'Hire Automation Experts',
  publisher: 'Hire Automation Experts',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hireautomationexperts.com',
    siteName: 'Hire Automation Experts',
    title: 'Hire Automation Experts - AI Hosting & Automation Services',
    description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, and custom automation services.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hire Automation Experts - AI Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Automation Experts - AI Hosting & Automation Services',
    description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, and deep learning solutions.',
    images: ['/og-image.jpg'],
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="canonical" href="https://hireautomationexperts.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  )
}