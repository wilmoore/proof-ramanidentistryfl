import { useState } from 'react'
import { Logo } from './Logo'

const BOOK_URL = 'https://book2.getweave.com/d2aa7293-77cb-4c21-927d-5d0ad0182283/request-appointment?source=WEBSITE'
const PHONE = '(561) 776-3116'
const PHONE_TEL = 'tel:15617763116'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Patient Information', href: '/patient-information/' },
  { label: 'Services', href: '/services/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Contact Us', href: '/contact-us/' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-primary text-white">
      {/* Top bar with address */}
      <div className="bg-primary-dark py-2">
        <div className="container-custom">
          <p className="text-sm text-center md:text-left">
            10333 North Military Trail, Suite B, Palm Beach Gardens, FL 33410
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo variant="light" />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white hover:text-accent transition-colors text-xs lg:text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={BOOK_URL}
              className="bg-accent hover:bg-accent-dark text-white px-5 py-2 rounded text-sm font-semibold transition-colors"
            >
              <span className="text-xs block">Learn more about</span>
              <span className="font-bold">book now</span>
            </a>
            <a
              href={PHONE_TEL}
              className="text-white hover:text-accent transition-colors"
            >
              <span className="text-xs block">Ramani Dentistry Phone Number</span>
              <span className="font-bold">{PHONE}</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-primary-light pt-4">
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-white hover:text-accent transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-primary-light mt-2">
                <a
                  href={BOOK_URL}
                  className="block bg-accent hover:bg-accent-dark text-white px-5 py-3 rounded text-center font-semibold mb-3"
                >
                  Book Now
                </a>
                <a
                  href={PHONE_TEL}
                  className="block text-center text-white"
                >
                  {PHONE}
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
