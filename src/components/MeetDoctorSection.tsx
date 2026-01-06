export function MeetDoctorSection() {
  return (
    <section className="bg-primary text-white section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image placeholder - would be doctor image */}
          <div className="aspect-square bg-primary-light rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <p className="text-white/50 text-sm">Doctor Photo</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-display mb-6">
              <span className="block text-lg font-normal mb-2">Meet the</span>
              Doctor
            </h2>

            <p className="text-white/90 leading-relaxed mb-8 text-lg">
              "Dr. Akhil Ramani is a proud Palm Beach Gardens native and Ivy-League trained dentist dedicated to delivering modern, patient-centered care. After completing the University of Pennsylvania's accelerated Bio-Dental program, he returned home to complete a residency at the West Palm Beach VA Medical Center. His mission is simple: modern dentistry, delivered with compassion, transparency, and excellence."
            </p>

            <a
              href="https://www.ramanidentistryfl.com/about-us/dr-akhil-ramani/"
              className="inline-block bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded font-semibold transition-colors"
            >
              <span className="text-sm block">Learn more about</span>
              <span>Meet Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
