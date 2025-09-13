import React from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industries We Serve - AI Solutions Across Sectors',
  description: 'AI hosting and automation solutions for healthcare, finance, retail, manufacturing, technology, and more. Specialized AI implementations tailored for industry-specific challenges.',
  keywords: 'AI healthcare, finance automation, retail AI, manufacturing AI, technology solutions, industry AI applications',
  openGraph: {
    title: 'Industries We Serve - AI Solutions Across Sectors',
    description: 'AI hosting and automation solutions for healthcare, finance, retail, manufacturing, technology, and more.',
    url: 'https://hireautomationexperts.com/industries',
  },
}

const IndustriesPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Industries Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>
            <span className="highlight">AI Solutions</span> Tailored for 
            <span className="highlight"> Every Industry</span>
          </h1>
          <p>
            We understand that each industry has unique challenges and requirements. 
            Our AI expertise spans across multiple sectors, delivering customized automation 
            and intelligence solutions that drive real business impact.
          </p>
          <div className="hero-buttons">
            <Link href="/contact" className="btn-primary">
              Discuss Your Industry Needs
            </Link>
            <a href="#industries-overview" className="btn-secondary">
              Explore Sectors
            </a>
          </div>
        </div>
      </section>

      {/* Industries Overview */}
      <section id="industries-overview" className="section">
        <div className="container">
          <h2 className="section-title">Industries We Transform</h2>
          <p className="section-subtitle">
            Specialized AI solutions designed for the unique needs of your sector
          </p>
          
          <div className="services-grid">
            {/* Healthcare */}
            <div className="service-card">
              <div className="service-icon">
                <span>🏥</span>
              </div>
              <h3>Healthcare & Life Sciences</h3>
              <p>
                AI-powered solutions for medical imaging, patient data analysis, drug discovery, 
                clinical decision support, and healthcare automation to improve patient outcomes and operational efficiency.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Use Cases:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Medical image analysis & diagnostics</li>
                  <li>Electronic health record automation</li>
                  <li>Drug discovery & clinical trials</li>
                  <li>Patient risk assessment</li>
                </ul>
              </div>
            </div>

            {/* Financial Services */}
            <div className="service-card">
              <div className="service-icon">
                <span>🏦</span>
              </div>
              <h3>Financial Services</h3>
              <p>
                Advanced AI for fraud detection, algorithmic trading, risk assessment, compliance automation, 
                and customer service enhancement in banking, insurance, and fintech environments.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Applications:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Fraud detection & prevention</li>
                  <li>Algorithmic trading systems</li>
                  <li>Credit risk assessment</li>
                  <li>Regulatory compliance automation</li>
                </ul>
              </div>
            </div>

            {/* Retail & E-commerce */}
            <div className="service-card">
              <div className="service-icon">
                <span>🛒</span>
              </div>
              <h3>Retail & E-commerce</h3>
              <p>
                Personalized shopping experiences, inventory optimization, demand forecasting, 
                customer service automation, and supply chain intelligence for modern retail operations.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Solutions:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Personalized product recommendations</li>
                  <li>Inventory & demand forecasting</li>
                  <li>Customer service chatbots</li>
                  <li>Price optimization algorithms</li>
                </ul>
              </div>
            </div>

            {/* Manufacturing */}
            <div className="service-card">
              <div className="service-icon">
                <span>🏭</span>
              </div>
              <h3>Manufacturing & Industrial</h3>
              <p>
                Smart manufacturing solutions including predictive maintenance, quality control automation, 
                production optimization, and supply chain management for Industry 4.0 transformation.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Capabilities:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Predictive maintenance systems</li>
                  <li>Quality control automation</li>
                  <li>Production line optimization</li>
                  <li>Supply chain intelligence</li>
                </ul>
              </div>
            </div>

            {/* Technology & Software */}
            <div className="service-card">
              <div className="service-icon">
                <span>💻</span>
              </div>
              <h3>Technology & Software</h3>
              <p>
                AI integration for SaaS platforms, development automation, intelligent code generation, 
                user behavior analysis, and product optimization for technology companies.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Services:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>AI-powered product features</li>
                  <li>Development workflow automation</li>
                  <li>User analytics & insights</li>
                  <li>Intelligent content generation</li>
                </ul>
              </div>
            </div>

            {/* Education */}
            <div className="service-card">
              <div className="service-icon">
                <span>🎓</span>
              </div>
              <h3>Education & EdTech</h3>
              <p>
                Personalized learning platforms, automated grading systems, student performance analytics, 
                and educational content generation to enhance learning outcomes and institutional efficiency.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Solutions:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Personalized learning paths</li>
                  <li>Automated assessment systems</li>
                  <li>Student performance analytics</li>
                  <li>Intelligent tutoring systems</li>
                </ul>
              </div>
            </div>

            {/* Legal Services */}
            <div className="service-card">
              <div className="service-icon">
                <span>⚖️</span>
              </div>
              <h3>Legal Services</h3>
              <p>
                Document automation, legal research assistance, contract analysis, compliance monitoring, 
                and case management systems to streamline legal operations and improve accuracy.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Applications:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Contract analysis & review</li>
                  <li>Legal document automation</li>
                  <li>Case research assistance</li>
                  <li>Compliance monitoring</li>
                </ul>
              </div>
            </div>

            {/* Real Estate */}
            <div className="service-card">
              <div className="service-icon">
                <span>🏠</span>
              </div>
              <h3>Real Estate & PropTech</h3>
              <p>
                Property valuation models, market analysis automation, customer matching systems, 
                and property management solutions for real estate professionals and property technology companies.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Features:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Automated property valuation</li>
                  <li>Market trend analysis</li>
                  <li>Customer-property matching</li>
                  <li>Property management automation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Success Metrics */}
      <section className="section" style={{backgroundColor: '#f8fafc'}}>
        <div className="container">
          <h2 className="section-title">Proven Results Across Industries</h2>
          <p className="section-subtitle">
            Our AI solutions deliver measurable impact across diverse sectors
          </p>
          
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">85%</div>
              <h3>Operational Efficiency</h3>
              <p>Average improvement in operational efficiency achieved by our AI automation solutions across all industries.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">60%</div>
              <h3>Cost Reduction</h3>
              <p>Typical cost savings realized through intelligent process automation and AI-driven decision making.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">40%</div>
              <h3>Revenue Growth</h3>
              <p>Average revenue increase from AI-powered customer insights, personalization, and optimization strategies.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <h3>Accuracy Improvement</h3>
              <p>Enhanced accuracy in critical business processes through machine learning and predictive analytics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industry-Specific Approach */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Industry-Focused Methodology</h2>
          <p className="section-subtitle">
            Tailored strategies that address unique sector challenges and opportunities
          </p>
          
          <div className="services-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
            <div className="service-card">
              <h3>Deep Industry Research</h3>
              <p>
                We invest time understanding your industry's specific regulations, challenges, 
                and competitive landscape to design AI solutions that truly fit your sector's needs.
              </p>
            </div>
            
            <div className="service-card">
              <h3>Compliance & Security</h3>
              <p>
                Every solution is built with industry-specific compliance requirements in mind, 
                ensuring data security and regulatory adherence from day one.
              </p>
            </div>
            
            <div className="service-card">
              <h3>Scalable Architecture</h3>
              <p>
                Our AI solutions are designed to grow with your business, handling increasing 
                data volumes and expanding use cases as your organization evolves.
              </p>
            </div>
            
            <div className="service-card">
              <h3>Domain Expertise</h3>
              <p>
                Our team includes specialists with deep knowledge in various industries, 
                ensuring your AI implementation leverages sector-specific best practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Industry with AI?</h2>
          <p>
            Join industry leaders who are already leveraging AI to drive innovation, 
            improve efficiency, and create competitive advantages in their markets.
          </p>
          <div className="hero-buttons">
            <Link href="/contact" className="btn-white">
              Start Your Transformation
            </Link>
            <Link href="/services" className="btn-outline-white">
              Explore Our Solutions
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default IndustriesPage