import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'

const TESTIMONIALS = [
  {
    name: 'JEAN L.',
    text: 'Visited Ramani Dentistry today for my periodic teeth cleaning and check. Miranda does an excellent job. She is very efficient and conscientious. Dr. Ramani did the check-up and was very thorough. Both Miranda and Dr. Ramani are friendly and personable. Would recommend their services to anyone.',
  },
  {
    name: 'LEENA',
    text: "Dr Ramani and his whole team are fantastic!! I came in for my 6 month cleaning where Miranda took great care of me and my teeth. It was the most comfortable experience I've ever had at the dentist! Dr Ramani even made a 3D scan of my teeth to better evaluate my bite, alignment and color - something I've never had done before. I can't wait for my next appointment!",
  },
  {
    name: 'KATHY N.',
    text: "What a breath of fresh air to walk into an office with a warm and friendly vibe. Was super impressed with the new team. And hygienist Miranda is fantastic. Met the new dentist and he was such a genuine person. Not everyone enjoys going to the dentist, but this office makes it a great experience.",
  },
  {
    name: 'MARISSA R.',
    text: "Dr. Ramani is the perfect blend of professional, yet personable. He and his staff were amazing at explaining everything they did and why they thought necessary to do it. Ramani Dentisty has the newest technology that I hadn't seen before and a beautiful, welcoming office environment. 100% recommend this practice to anyone needing a dentist!!",
  },
  {
    name: 'KRISHNA S.',
    text: "Ramani Dentistry of Palm Beach Gardens is outstanding! The office is spotless and welcoming. Dr. Ramani is gentle, thorough, and explains everything clearly. The hygienists and staff are warm, professional, and efficient. I felt well cared for and left confident about my dental health. Highly recommend!",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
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

export function TestimonialsSection() {
  return (
    <section className="bg-gray-50 section-padding overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display text-primary">
            <span className="block text-lg font-normal mb-2">Words from</span>
            our patients
          </h2>
        </motion.div>

        {/* Testimonials grid with staggered animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-primary font-display text-lg">
                    {testimonial.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {testimonial.text}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation arrows */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4 mt-8"
        >
          <button className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
