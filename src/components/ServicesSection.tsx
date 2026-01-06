import { motion } from 'framer-motion'

const SERVICES = [
  {
    title: 'Digital Dentistry',
    description: 'Experience dentistry redefined through advanced technology. With tools like the Trios 5 scanner and 3D imaging, we provide faster, more accurate, and more comfortable care. From same-day diagnostics to precise treatment planning, digital dentistry ensures you get the best results - without the goop, guesswork, or stress.',
    href: 'https://www.ramanidentistryfl.com/services/digital-dentistry/',
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Beautiful smiles start with personalized artistry. From professional whitening to veneers and aesthetic bonding, we design smiles that look natural, balanced, and uniquely yours. Dr. Ramani combines advanced training with an eye for detail to deliver cosmetic results that elevate your confidence.',
    href: 'https://www.ramanidentistryfl.com/services/cosmetic-dentistry/',
  },
  {
    title: 'Restorative Dentistry',
    description: "Today's advanced dental treatments and materials can give you a healthier, more complete smile that can last you a lifetime. Your Palm Beach Gardens, FL Dentist, Dr. Ramani, can help revitalize and maintain your teeth and gums, giving you the smile you've always wanted.",
    href: 'https://www.ramanidentistryfl.com/services/restorative-dentistry/',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
}

export function ServicesSection() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">Services</span>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="text-center group"
            >
              <h3 className="text-xl font-display text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <a
                href={service.href}
                className="inline-block text-primary hover:text-accent font-semibold transition-colors group-hover:translate-x-1 duration-300"
              >
                <span className="text-sm block">Learn more about</span>
                <span>Learn More</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
