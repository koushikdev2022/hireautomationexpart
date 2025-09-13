import React from 'react'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - Hire Automation Experts',
  description: 'Terms of service for Hire Automation Experts AI hosting and automation services.',
  openGraph: {
    title: 'Terms of Service - Hire Automation Experts',
    url: 'https://hireautomationexperts.com/terms',
  },
}

const TermsPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="section">
        <div className="container">
          <h1 style={{textAlign: 'center', marginBottom: '2rem'}}>Terms of Service</h1>
          <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <p>Terms of service content will be updated here.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default TermsPage