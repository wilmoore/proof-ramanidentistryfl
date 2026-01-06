const TECHNOLOGIES = [
  'Trios 5 Digital Scanner – Ultra-accurate, goop-free digital impressions for crowns, bridges, nightguards, and smile design.',
  '3D CBCT Imaging – High-resolution, low-dose scans for precise diagnosis, implant planning, and predictable treatment outcomes. Every scan is reviewed by an outside oral & maxillofacial radiologist to ensure no pathologic findings are overlooked.',
  'Nomad Handheld X-Rays – Portable, low-dose radiography that allows fast, comfortable, and highly accurate imaging right at your chair - no repositioning, no wait.',
]

export function TechnologySection() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-display text-primary text-center mb-8">
            <span className="block text-lg font-normal mb-2">Advanced</span>
            Technology
          </h2>

          {/* Technology list */}
          <ul className="space-y-4 mb-8">
            {TECHNOLOGIES.map((tech, index) => (
              <li key={index} className="flex gap-3">
                <span className="text-accent mt-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span className="text-gray-700">{tech}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://www.ramanidentistryfl.com/patient-information/care-and-comfort/advanced-technology/"
              className="inline-block text-primary hover:text-accent font-semibold transition-colors"
            >
              Learn more <span className="sr-only">about Advanced Technology</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
