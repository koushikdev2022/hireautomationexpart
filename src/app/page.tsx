import React from 'react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Hosting & Automation Services | Hire Automation Experts',
  description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, RAG implementation, and custom automation services for businesses.',
  keywords: 'AI hosting, automation services, LLM model building, fine-tuning, deep learning, RAG solutions, hire automation experts',
  openGraph: {
    title: 'AI Hosting & Automation Services | Hire Automation Experts',
    description: 'Professional AI hosting and automation services including LLM model building, fine-tuning, deep learning solutions, and custom automation.',
    url: 'https://hireautomationexperts.com',
  },
}

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary-900 mb-6 animate-fade-in">
              Leading <span className="text-primary-600">AI Hosting</span> & 
              <span className="text-primary-600"> Automation</span> Experts
            </h1>
            <p className="text-xl text-secondary-700 mb-8 leading-relaxed animate-slide-up">
              Professional AI solutions including LLM model building, fine-tuning, deep learning, 
              RAG implementation, and custom automation services for enterprise success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
              <a href="/contact" className="btn-primary text-lg px-8 py-4">
                Get Started Today
              </a>
              <a href="/services" className="btn-secondary text-lg px-8 py-4">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Our Core AI Services
          </h2>
          <p className="section-subtitle">
            Comprehensive AI solutions tailored to transform your business operations
          </p>
          
          <div className="services-grid">
            {/* LLM Model Building */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">🧠</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">LLM Model Building</h3>
              <p className="text-secondary-600 mb-6">
                Custom large language model development and training for your specific business needs and requirements.
              </p>
              <a href="/services#llm" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>

            {/* Fine-tuning Services */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">⚙️</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">Model Fine-tuning</h3>
              <p className="text-secondary-600 mb-6">
                Optimize existing AI models for enhanced performance, accuracy, and domain-specific applications.
              </p>
              <a href="/services#fine-tuning" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>

            {/* Deep Learning */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">🔬</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">Deep Learning Solutions</h3>
              <p className="text-secondary-600 mb-6">
                Advanced neural network architectures for complex pattern recognition and predictive analytics.
              </p>
              <a href="/services#deep-learning" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>

            {/* RAG Solutions */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">📚</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">RAG Implementation</h3>
              <p className="text-secondary-600 mb-6">
                Retrieval-Augmented Generation systems for intelligent document processing and knowledge extraction.
              </p>
              <a href="/services#rag" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>

            {/* Automation Services */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">🤖</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">Automation Services</h3>
              <p className="text-secondary-600 mb-6">
                End-to-end process automation using AI to streamline operations and increase efficiency.
              </p>
              <a href="/services#automation" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>

            {/* AI Hosting */}
            <div className="bg-white rounded-xl p-8 card-shadow border border-secondary-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-primary-600 text-2xl font-bold">☁️</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">AI Hosting Solutions</h3>
              <p className="text-secondary-600 mb-6">
                Scalable, secure cloud infrastructure optimized for AI model deployment and management.
              </p>
              <a href="/services#hosting" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-900 mb-4">
              Why Choose Our AI Expertise
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Industry-leading expertise and proven results in AI implementation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl font-bold">5+</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Years Experience</h3>
              <p className="text-secondary-600">Deep expertise in AI and automation technologies</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl font-bold">100+</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Projects Delivered</h3>
              <p className="text-secondary-600">Successful AI implementations across industries</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl font-bold">24/7</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Support Available</h3>
              <p className="text-secondary-600">Round-the-clock technical support and maintenance</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl font-bold">99%</span>
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Client Satisfaction</h3>
              <p className="text-secondary-600">Proven track record of successful deployments</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Business with AI?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Get started with our expert AI hosting and automation services today. 
              Let's discuss your specific requirements and build a custom solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 transform hover:scale-105">
                Start Your Project
              </a>
              <a href="/services" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 transform hover:scale-105">
                View All Services
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage