'use client'
import React, { useState } from 'react'
import Link from 'next/link'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="nav-bar">
      <div className="nav-container">
        {/* Logo */}
        <Link href="/" className="logo">
          <div className="logo-icon">
            <span>AI</span>
          </div>
          <span className="logo-text">
            Hire Automation Experts
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="nav-link"
            >
              {item.name}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation