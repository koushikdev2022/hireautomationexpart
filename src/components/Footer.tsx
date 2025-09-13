import React from 'react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">AI</span>
              </div>
              <span className="text-lg font-heading font-bold">
                Hire Automation Experts
              </span>
            </div>
            <p className="text-secondary-300 text-sm leading-relaxed">
              Leading provider of AI hosting and automation services, specializing in LLM model building, 
              fine-tuning, deep learning solutions, and enterprise automation.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services#llm" className="text-secondary-300 hover:text-primary-400 transition-colors">LLM Model Building</Link></li>
              <li><Link href="/services#fine-tuning" className="text-secondary-300 hover:text-primary-400 transition-colors">Model Fine-tuning</Link></li>
              <li><Link href="/services#deep-learning" className="text-secondary-300 hover:text-primary-400 transition-colors">Deep Learning</Link></li>
              <li><Link href="/services#rag" className="text-secondary-300 hover:text-primary-400 transition-colors">RAG Solutions</Link></li>
              <li><Link href="/services#automation" className="text-secondary-300 hover:text-primary-400 transition-colors">Automation Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-secondary-300 hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link href="/industries" className="text-secondary-300 hover:text-primary-400 transition-colors">Industries</Link></li>
              <li><Link href="/contact" className="text-secondary-300 hover:text-primary-400 transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-secondary-300 hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-secondary-300 hover:text-primary-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-semibold">Contact</h3>
            <div className="space-y-2 text-sm text-secondary-300">
              <p>Email: info@hireautomationexperts.com</p>
              <p>Available 24/7 for consultations</p>
              <p>Global AI solutions provider</p>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm">
              © {currentYear} Hire Automation Experts. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer