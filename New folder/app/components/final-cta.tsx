'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function FinalCTA() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/final-cta-bg.jpg"
          alt="Cosmic galaxy - vastness of soul's journey"
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(45, 27, 105, 0.7)' }}></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Your Soul Has a Story.
          <br />
          Are You Ready to Hear It?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed text-white"
          style={{ color: '#9f7aea' }}
        >
          Every session is a doorway to understanding. Every memory is a lesson. Every insight is a step toward wholeness.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-lg mb-12 max-w-2xl mx-auto text-white"
          style={{ opacity: 0.8 }}
        >
          The time to look inward is now. The answers you seek are waiting within you.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.open('https://calendly.com/rudrayogi/past-life-regression', '_blank')}
          className="px-10 py-4 text-xl rounded-lg font-semibold transition-all duration-200 text-white hover:shadow-lg"
          style={{ backgroundColor: '#d4a017', boxShadow: '0 0 30px rgba(212, 160, 23, 0.5)' }}
        >
          Book Now
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 space-y-4"
        >
          <p className="text-white" style={{ opacity: 0.7 }}>
            Questions? Reach out before booking.
          </p>
          <p className="font-semibold text-white" style={{ color: '#d4a017' }}>
            rudra.samagam@example.com
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll to top on click */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        viewport={{ once: true }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute bottom-8 right-8 z-10 p-3 rounded-full hover:shadow-lg transition-shadow text-xl"
        style={{ backgroundColor: '#d4a017', color: '#2d1b69' }}
      >
        ↑
      </motion.button>
    </section>
  )
}
