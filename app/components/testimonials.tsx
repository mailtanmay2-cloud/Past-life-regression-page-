'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Testimonials() {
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
      transition: { duration: 0.6 },
    },
  }

  const testimonials = [
    {
      name: 'Priya M.',
      city: 'Mumbai',
      rating: 5,
      quote: 'The session was life-changing. I finally understood why I had this unexplainable fear of water. In my past life, I had drowned. Just knowing this gave me so much peace. I\'m already planning my second session.',
    },
    {
      name: 'Rajesh K.',
      city: 'Bangalore',
      rating: 5,
      quote: 'I was skeptical, but Shri Rudrayogi\'s approach was scientific and deeply spiritual. The memories I accessed felt incredibly real. I see my marriage differently now. Healing has started.',
    },
    {
      name: 'Ananya P.',
      city: 'Delhi',
      rating: 5,
      quote: 'After years of therapy, nothing shifted my relationship with my father. Through regression, I saw our soul contract. He was my teacher in this life. That understanding released so much anger.',
    },
  ]

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Background Image (subtle) */}
      <div className="absolute inset-0 opacity-5 z-0">
        <Image
          src="/images/testimonials-bg.jpg"
          alt="Testimonials background"
          fill
          className="object-cover"
          quality={80}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            Stories of Transformation
          </h2>
          <p className="section-subtitle">
            Real experiences from souls who embarked on their past life journey.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="sacred-card"
              style={{ backgroundImage: 'linear-gradient(to bottom right, rgba(159, 122, 234, 0.1), transparent)' }}
            >
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lg" style={{ color: '#d4a017' }}>
                    ★
                  </span>
                ))}
              </div>

              <p className="leading-relaxed mb-6 italic" style={{ color: '#1a0d3d', opacity: 0.8 }}>
                "{testimonial.quote}"
              </p>

              <div className="pt-4" style={{ borderTop: '1px solid rgba(159, 122, 234, 0.2)' }}>
                <p className="font-bold" style={{ color: '#6b46c1' }}>
                  {testimonial.name}
                </p>
                <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.6 }}>
                  {testimonial.city}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            Every soul's journey is unique. Your transformation awaits. <br className="hidden md:block" />
            <span className="font-semibold" style={{ color: '#d4a017' }}>Take the first step today.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
