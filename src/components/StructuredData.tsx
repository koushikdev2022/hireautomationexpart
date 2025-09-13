import React from 'react'

const StructuredData = () => {
  const structuredData = {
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default StructuredData