import { DefaultSeoProps } from 'next-seo'

export const defaultSEO: DefaultSeoProps = {
  titleTemplate: '%s | Hire Automation Experts',
  defaultTitle: 'Hire Automation Experts - AI Hosting & Automation Services',
  description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, RAG implementation, and custom automation services for businesses.',
  canonical: 'https://hireautomationexperts.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hireautomationexperts.com',
    siteName: 'Hire Automation Experts',
    title: 'Hire Automation Experts - AI Hosting & Automation Services',
    description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, and custom automation services.',
    images: [
      {
        url: 'https://hireautomationexperts.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hire Automation Experts - AI Services',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    handle: '@HireAutoExperts',
    site: '@HireAutoExperts',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'robots',
      content: 'index,follow',
    },
    {
      name: 'googlebot',
      content: 'index,follow',
    },
    {
      httpEquiv: 'x-ua-compatible',
      content: 'IE=edge',
    },
    {
      name: 'keywords',
      content: 'AI hosting, automation services, LLM model building, fine-tuning, deep learning, RAG solutions, machine learning, artificial intelligence, AI consulting, automation experts, hire automation experts, custom AI solutions, enterprise automation, AI model deployment, neural networks, natural language processing, computer vision, predictive analytics',
    },
    {
      name: 'author',
      content: 'Hire Automation Experts',
    },
    {
      name: 'theme-color',
      content: '#2563eb',
    },
    {
      name: 'msapplication-TileColor',
      content: '#2563eb',
    },
  ],
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Hire Automation Experts',
  url: 'https://hireautomationexperts.com',
  logo: 'https://hireautomationexperts.com/logo.png',
  description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, and custom automation services.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-000-000-0000',
    contactType: 'customer service',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://linkedin.com/company/hireautomationexperts',
    'https://twitter.com/HireAutoExperts',
  ],
  service: [
    {
      '@type': 'Service',
      name: 'LLM Model Building',
      description: 'Custom large language model development and training for specific business needs.',
    },
    {
      '@type': 'Service',
      name: 'Model Fine-tuning',
      description: 'Optimize existing AI models for enhanced performance and domain-specific applications.',
    },
    {
      '@type': 'Service',
      name: 'Deep Learning Solutions',
      description: 'Advanced neural network architectures for complex pattern recognition and predictive analytics.',
    },
    {
      '@type': 'Service',
      name: 'RAG Implementation',
      description: 'Retrieval-Augmented Generation systems for intelligent document processing.',
    },
    {
      '@type': 'Service',
      name: 'Automation Services',
      description: 'End-to-end process automation using AI to streamline operations.',
    },
    {
      '@type': 'Service',
      name: 'AI Hosting Solutions',
      description: 'Scalable, secure cloud infrastructure optimized for AI model deployment.',
    },
  ],
}