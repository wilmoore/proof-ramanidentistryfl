export function WelcomeSection() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom max-w-4xl text-center">
        <h1 className="text-3xl md:text-4xl font-display text-primary mb-2">
          <span className="block text-lg md:text-xl font-normal mb-2">Welcome to</span>
          Ramani Dentistry
        </h1>

        <h2 className="text-xl md:text-2xl font-display text-gray-600 mb-6">
          Dentist Palm Beach Gardens, Florida
        </h2>

        <p className="text-gray-700 leading-relaxed mb-8 text-lg">
          Dr. Ramani and staff are dedicated to providing you with a pleasant visit and results that you're proud to show off. Our administrative staff is ready to help you with questions about scheduling, financial policy and insurance, to make that part of the process as simple as possible.
        </p>

        <a
          href="https://www.ramanidentistryfl.com/patient-information/introduction/"
          className="inline-block text-primary hover:text-accent font-semibold transition-colors border-b-2 border-primary hover:border-accent pb-1"
        >
          Read More
        </a>
      </div>
    </section>
  )
}
