const SMILE_WELLNESS = {
  name: 'smile wellness',
  price: '$399/year',
  savings: '(savings of $84)',
  benefits: [
    'Two regular cleanings',
    'Two periodic exams',
    'Routine X-rays',
    '15% discount on all services',
    'One courtesy emergency exam',
  ],
}

const PERIO_WELLNESS = {
  name: 'PERIO wellness*',
  price: '$629/year',
  savings: '(savings of $148)',
  benefits: [
    'Three maintenance cleanings',
    'Two periodic exams',
    'Routine X-rays',
    '15% discount on all services',
    'One courtesy emergency exam',
  ],
  note: '*The need for Perio Wellness is based on doctor\'s recommendation',
}

const FAQS = [
  'Is it dental insurance?',
  'When does my plan start?',
  'What if I need additional treatment?',
  'Why is the Perio Wellness plan more expensive?',
]

export function SmilePlanSection() {
  return (
    <section className="bg-primary text-white section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display mb-4">
            <span className="block text-lg font-normal mb-2">No Insurance?</span>
            We Have You Covered!
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Affordable & comprehensive dental care designed to keep your smile healthy without the hassle of insurance.
          </p>
        </div>

        {/* Benefits */}
        <div className="max-w-2xl mx-auto mb-12">
          <p className="font-semibold mb-4">Benefits include:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              No waiting periods, deductibles or annual maximums
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Affordable preventative care
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Immediate discounts on additional treatments
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Peace of mind knowing your oral health is protected
            </li>
          </ul>
        </div>

        {/* Plans */}
        <div className="mb-12">
          <h3 className="text-2xl font-display text-center mb-8">Choose Your Ramani Smile Plan</h3>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Smile Wellness */}
            <div className="bg-white/10 rounded-lg p-6">
              <h4 className="text-xl font-bold uppercase mb-2">{SMILE_WELLNESS.name}</h4>
              <p className="text-2xl font-bold mb-1">{SMILE_WELLNESS.price}</p>
              <p className="text-accent text-sm mb-4">{SMILE_WELLNESS.savings}</p>
              <ul className="space-y-2">
                {SMILE_WELLNESS.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Perio Wellness */}
            <div className="bg-white/10 rounded-lg p-6">
              <h4 className="text-xl font-bold uppercase mb-2">{PERIO_WELLNESS.name}</h4>
              <p className="text-2xl font-bold mb-1">{PERIO_WELLNESS.price}</p>
              <p className="text-accent text-sm mb-4">{PERIO_WELLNESS.savings}</p>
              <ul className="space-y-2">
                {PERIO_WELLNESS.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="text-white/60 text-sm mt-4">{PERIO_WELLNESS.note}</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-display text-center mb-6">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-4 cursor-pointer hover:bg-white/20 transition-colors">
                {faq}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
