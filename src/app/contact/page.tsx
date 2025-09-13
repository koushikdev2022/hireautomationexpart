import React from 'react'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Get Your AI Project Started',
  description: 'Contact Hire Automation Experts to discuss your AI hosting, automation, and machine learning project requirements. Get a custom quote for your business needs.',
  keywords: 'contact AI experts, AI consultation, automation services quote, hire AI developers',
  openGraph: {
    title: 'Contact Us - Get Your AI Project Started',
    description: 'Contact Hire Automation Experts to discuss your AI hosting, automation, and machine learning project requirements.',
    url: 'https://hireautomationexperts.com/contact',
  },
}

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="hero">
        <div className="container">
          <h1>
            Get Started with <span className="highlight">AI Transformation</span>
          </h1>
          <p>
            Ready to transform your business with AI? Contact our experts to discuss 
            your specific requirements and get a custom solution designed for your needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Contact Our AI Experts</h2>
          <p className="section-subtitle">
            Let's discuss how we can help accelerate your AI initiatives
          </p>
          
          <div style={{textAlign: 'center', padding: '2rem'}}>
            <p style={{fontSize: '1.25rem', marginBottom: '2rem'}}>
              📧 Email: info@hireautomationexperts.com
            </p>
            <p style={{fontSize: '1.1rem', color: '#64748b'}}>
              We're available 24/7 for consultations and will respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ContactPage