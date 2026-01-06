import { Logo } from './Logo'

const BOOK_URL = 'https://book2.getweave.com/d2aa7293-77cb-4c21-927d-5d0ad0182283/request-appointment?source=WEBSITE'

export function HeroSection() {
  return (
    <section className="relative bg-primary min-h-[400px] md:min-h-[450px] flex items-center overflow-hidden">
      {/* Background pattern - stylized R watermark with palm tree effect */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large R watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
          <span className="font-display text-[300px] md:text-[400px] font-bold text-white">R</span>
        </div>
        {/* Palm tree decorative element */}
        <svg
          className="absolute left-1/4 top-0 h-full w-auto opacity-10"
          viewBox="0 0 200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 400V200M100 200C60 180 20 150 10 100M100 200C140 180 180 150 190 100M100 200C80 160 60 100 80 50M100 200C120 160 140 100 120 50"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative container-custom py-16 md:py-20 text-center">
        {/* Logo centered */}
        <div className="flex justify-center mb-6 md:mb-8">
          <Logo variant="light" className="scale-110 md:scale-125" />
        </div>

        {/* Tagline */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display text-white mb-6 md:mb-8">
          Your Hometown Dentist, Redefined
        </h1>

        {/* CTA Button */}
        <a
          href={BOOK_URL}
          className="inline-block bg-accent hover:bg-accent-dark text-white px-6 md:px-8 py-3 md:py-4 rounded font-semibold transition-colors"
        >
          <span className="text-xs md:text-sm block">Learn more about</span>
          <span className="text-lg md:text-xl">Make an Appointment</span>
        </a>
      </div>
    </section>
  )
}
