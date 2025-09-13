import React from 'react'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Leading AI Automation Experts',
  description: 'Learn about Hire Automation Experts team of AI specialists providing LLM model building, fine-tuning, deep learning, and automation solutions for businesses worldwide.',
  keywords: 'AI team, automation experts, AI consulting team, machine learning specialists',
  openGraph: {
    title: 'About Us - Leading AI Automation Experts',
    description: 'Learn about Hire Automation Experts team of AI specialists providing cutting-edge automation solutions.',
    url: 'https://hireautomationexperts.com/about',
  },
}

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="hero">
        <div className="container">
          <h1>
            About <span className="highlight">Hire Automation Experts</span>
          </h1>
          <p>
            We are a team of AI specialists dedicated to helping businesses transform 
            through intelligent automation and cutting-edge machine learning solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-subtitle">
            Empowering businesses with AI solutions that drive real value and competitive advantage
          </p>
          
          <div style={{textAlign: 'center', maxWidth: '800px', margin: '0 auto'}}>
            <p style={{fontSize: '1.1rem', lineHeight: '1.8', color: '#64748b'}}>
              We specialize in delivering enterprise-grade AI solutions including LLM model building, 
              fine-tuning, deep learning implementations, RAG systems, and comprehensive automation services. 
              Our team combines deep technical expertise with industry knowledge to create AI solutions 
              that transform how businesses operate.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutPage