import React from 'react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container-custom section-padding">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-section">
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem'}}>
              <div style={{width: '2rem', height: '2rem', background: 'linear-gradient(135deg, #2563eb, #1e40af)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <span style={{color: 'white', fontWeight: 'bold'}}>AI</span>
              </div>
              <span style={{fontSize: '1.125rem', fontFamily: 'Poppins, sans-serif', fontWeight: 'bold'}}>
                Hire Automation Experts
              </span>
            </div>
            <p style={{fontSize: '0.875rem', lineHeight: '1.6'}}>
              Leading provider of AI hosting and automation services, specializing in LLM model building, 
              fine-tuning, deep learning solutions, and enterprise automation.
            </p>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><Link href="/services#llm">LLM Model Building</Link></li>
              <li><Link href="/services#fine-tuning">Model Fine-tuning</Link></li>
              <li><Link href="/services#deep-learning">Deep Learning</Link></li>
              <li><Link href="/services#rag">RAG Solutions</Link></li>
              <li><Link href="/services#automation">Automation Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact</h3>
            <div style={{fontSize: '0.875rem'}}>
              <p>Email: info@hireautomationexperts.com</p>
              <p>Available 24/7 for consultations</p>
              <p>Global AI solutions provider</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{fontSize: '0.875rem', color: '#94a3b8'}}>
            © {currentYear} Hire Automation Experts. All rights reserved.
          </p>
          <div className="footer-links">
            <Link href="/privacy" style={{fontSize: '0.875rem', color: '#94a3b8'}}>
              Privacy Policy
            </Link>
            <Link href="/terms" style={{fontSize: '0.875rem', color: '#94a3b8'}}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer