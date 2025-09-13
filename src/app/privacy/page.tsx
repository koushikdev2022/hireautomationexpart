import React from 'react'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Hire Automation Experts',
  description: 'Privacy policy for Hire Automation Experts AI hosting and automation services.',
  openGraph: {
    title: 'Privacy Policy - Hire Automation Experts',
    url: 'https://hireautomationexperts.com/privacy',
  },
}

const PrivacyPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="section">
        <div className="container">
          <h1 style={{textAlign: 'center', marginBottom: '2rem'}}>Privacy Policy</h1>
          <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <p>Privacy policy content will be updated here.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PrivacyPage