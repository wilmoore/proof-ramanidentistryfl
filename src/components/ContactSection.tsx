const BOOK_URL = 'https://book2.getweave.com/d2aa7293-77cb-4c21-927d-5d0ad0182283/request-appointment?source=WEBSITE'
const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=10333+North+Military+Trail%2C+Suite+B%2C++Palm+Beach+Gardens%2C+FL+33410&destination_place_id=ChIJyzy_pFPV3ogRQ7b9moSibbU'

export function ContactSection() {
  return (
    <section className="bg-primary text-white section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map placeholder */}
          <div className="aspect-video bg-primary-light rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 text-white/50 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-white/50">Map</p>
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-display mb-6">
              <span className="block text-lg font-normal mb-2">Our</span>
              Office
            </h2>

            <div className="space-y-4 mb-8">
              <p className="text-white/90">
                10333 North Military Trail, Suite B<br />
                Palm Beach Gardens, FL 33410
              </p>

              <p className="text-white/90 font-semibold">
                (561) 776-3116
              </p>

              <div className="text-white/80">
                <p>Monday - Thursday: 8:00 AM - 5:00 PM</p>
                <p>Friday: 8:00 AM - 1:00 PM</p>
                <p>Saturday - Sunday: Emergency</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-accent hover:text-white font-semibold transition-colors"
              >
                Directions
              </a>
              <a
                href={BOOK_URL}
                className="inline-block bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded font-semibold transition-colors text-center"
              >
                Make an Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
