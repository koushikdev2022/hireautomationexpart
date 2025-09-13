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
    <div style={{minHeight: '100vh'}}>
      <Navigation />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container-custom">
          <h1>
            Leading <span className="highlight">AI Hosting</span> & 
            <span className="highlight"> Automation</span> Experts
          </h1>
          <p>
            Professional AI solutions including LLM model building, fine-tuning, deep learning, 
            RAG implementation, and custom automation services for enterprise success.
          </p>
          <div className="hero-buttons">
            <a href="/contact" className="btn-primary" style={{fontSize: '1.125rem', padding: '1rem 2rem'}}>
              Get Started Today
            </a>
            <a href="/services" className="btn-secondary" style={{fontSize: '1.125rem', padding: '1rem 2rem'}}>
              Explore Services
            </a>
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
          
          <div className="service-grid">
            {/* LLM Model Building */}
            <div className="service-card">
              <div className="service-icon">
                <span>🧠</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>LLM Model Building</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                Custom large language model development and training for your specific business needs and requirements.
              </p>
              <a href="/services#llm" className="service-link">
                Learn More →
              </a>
            </div>

            {/* Fine-tuning Services */}
            <div className="service-card">
              <div className="service-icon">
                <span>⚙️</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>Model Fine-tuning</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                Optimize existing AI models for enhanced performance, accuracy, and domain-specific applications.
              </p>
              <a href="/services#fine-tuning" className="service-link">
                Learn More →
              </a>
            </div>

            {/* Deep Learning */}
            <div className="service-card">
              <div className="service-icon">
                <span>🔬</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>Deep Learning Solutions</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                Advanced neural network architectures for complex pattern recognition and predictive analytics.
              </p>
              <a href="/services#deep-learning" className="service-link">
                Learn More →
              </a>
            </div>

            {/* RAG Solutions */}
            <div className="service-card">
              <div className="service-icon">
                <span>📚</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>RAG Implementation</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                Retrieval-Augmented Generation systems for intelligent document processing and knowledge extraction.
              </p>
              <a href="/services#rag" className="service-link">
                Learn More →
              </a>
            </div>

            {/* Automation Services */}
            <div className="service-card">
              <div className="service-icon">
                <span>🤖</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>Automation Services</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                End-to-end process automation using AI to streamline operations and increase efficiency.
              </p>
              <a href="/services#automation" className="service-link">
                Learn More →
              </a>
            </div>

            {/* AI Hosting */}
            <div className="service-card">
              <div className="service-icon">
                <span>☁️</span>
              </div>
              <h3 style={{fontSize: '1.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: '600', marginBottom: '1rem'}}>AI Hosting Solutions</h3>
              <p style={{color: '#475569', marginBottom: '1.5rem'}}>
                Scalable, secure cloud infrastructure optimized for AI model deployment and management.
              </p>
              <a href="/services#hosting" className="service-link">
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div style={{textAlign: 'center', marginBottom: '4rem'}}>
            <h2 style={{fontSize: '2.25rem', fontFamily: 'Poppins, sans-serif', fontWeight: 'bold', color: '#1e293b', marginBottom: '1rem'}}>
              Why Choose Our AI Expertise
            </h2>
            <p style={{fontSize: '1.125rem', color: '#475569', maxWidth: '32rem', margin: '0 auto'}}>
              Industry-leading expertise and proven results in AI implementation
            </p>
          </div>
          
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">
                <span>5+</span>
              </div>
              <h3 className="stat-title">Years Experience</h3>
              <p className="stat-description">Deep expertise in AI and automation technologies</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <span>100+</span>
              </div>
              <h3 className="stat-title">Projects Delivered</h3>
              <p className="stat-description">Successful AI implementations across industries</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <span>24/7</span>
              </div>
              <h3 className="stat-title">Support Available</h3>
              <p className="stat-description">Round-the-clock technical support and maintenance</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <span>99%</span>
              </div>
              <h3 className="stat-title">Client Satisfaction</h3>
              <p className="stat-description">Proven track record of successful deployments</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">
              Ready to Transform Your Business with AI?
            </h2>
            <p className="cta-description">
              Get started with our expert AI hosting and automation services today. 
              Let's discuss your specific requirements and build a custom solution.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn-white">
                Start Your Project
              </a>
              <a href="/services" className="btn-outline-white">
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