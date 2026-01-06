import { Logo } from './Logo'

const SERVING_AREAS = [
  'Palm Beach Gardens FL',
  'West Palm Beach FL',
  'Jupiter FL',
  'Royal Palm Beach FL',
  'Stuart FL',
  'North Palm Beach FL',
]

const ABOUT_LINKS = [
  { label: 'Dr. Akhil Ramani', href: 'https://www.ramanidentistryfl.com/about-us/dr-akhil-ramani/' },
  { label: 'Advanced Technology', href: 'https://www.ramanidentistryfl.com/patient-information/care-and-comfort/advanced-technology/' },
  { label: 'Patient Reviews', href: 'https://www.ramanidentistryfl.com/about-us/patient-reviews/' },
  { label: 'Contact Us', href: 'https://www.ramanidentistryfl.com/contact-us/' },
]

const SERVICES_LINKS = [
  { label: 'Digital Dentistry', href: 'https://www.ramanidentistryfl.com/services/digital-dentistry/' },
  { label: 'Cosmetic Dentistry', href: 'https://www.ramanidentistryfl.com/services/cosmetic-dentistry/' },
  { label: 'Restorative Dentistry', href: 'https://www.ramanidentistryfl.com/services/restorative-dentistry/' },
]

const LEGAL_LINKS = [
  { label: 'Disclaimer', href: 'https://www.ramanidentistryfl.com/disclaimer' },
  { label: 'Site Map', href: 'https://www.ramanidentistryfl.com/sitemap' },
  { label: 'Privacy Policy', href: 'https://www.ramanidentistryfl.com/disclaimer' },
]

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and serving areas */}
          <div className="md:col-span-1">
            <Logo variant="light" className="mb-6" />
            <div>
              <h3 className="font-semibold mb-3">Proudly Serving</h3>
              <ul className="space-y-1 text-white/70 text-sm">
                {SERVING_AREAS.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-semibold mb-3 uppercase text-sm tracking-wider">About Us</h3>
            <ul className="space-y-2">
              {ABOUT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-3 uppercase text-sm tracking-wider">Services</h3>
            <ul className="space-y-2">
              {SERVICES_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empty column for spacing - matches source layout */}
          <div></div>
        </div>

        {/* Legal links */}
        <div className="border-t border-white/20 pt-6">
          <div className="flex flex-wrap gap-4 justify-center text-sm">
            {LEGAL_LINKS.map((link, index) => (
              <span key={link.label} className="flex items-center gap-4">
                <a
                  href={link.href}
                  className="text-white/50 hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
                {index < LEGAL_LINKS.length - 1 && (
                  <span className="text-white/30">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
