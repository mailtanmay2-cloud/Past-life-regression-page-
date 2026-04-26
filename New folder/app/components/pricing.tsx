'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 relative overflow-hidden" style={{ backgroundColor: '#f5f0ff' }}>
      {/* Background Image */}
      <div className="absolute inset-0 opacity-8 z-0">
        <Image
          src="/images/pricing-bg.jpg"
          alt="Peaceful lotus"
          fill
          className="object-cover"
          quality={80}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            Session Details & Pricing
          </h2>
          <p className="section-subtitle">
            Invest in your soul's clarity and healing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="sacred-card border-2 border-sacred-gold/50 shadow-2xl"
        >
          <div className="text-center mb-8">
            <p className="text-lg font-semibold mb-2" style={{ color: '#d4a017' }}>
              Single Session Package
            </p>
            <div className="text-6xl font-bold mb-2" style={{ color: '#6b46c1' }}>
              ₹4,999
            </div>
            <p style={{ color: '#1a0d3d', opacity: 0.7 }}>
              One 90-minute Zoom session
            </p>
          </div>

          <div className="pt-8 pb-8 mb-8" style={{ borderTop: '1px solid rgba(159, 122, 234, 0.3)' }}>
            <h3 className="text-xl font-bold mb-6 text-center" style={{ color: '#6b46c1' }}>
              What&apos;s Included
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0" style={{ color: '#d4a017' }}>✓</span>
                <div>
                  <p className="font-semibold" style={{ color: '#1a0d3d' }}>
                    Pre-Session Consultation (15 min)
                  </p>
                  <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                    Discuss your intentions, concerns, and what you hope to achieve
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0" style={{ color: '#d4a017' }}>✓</span>
                <div>
                  <p className="font-semibold" style={{ color: '#1a0d3d' }}>
                    Deep Regression Experience (60 min)
                  </p>
                  <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                    Guided journey into your past lives with expert facilitation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0" style={{ color: '#d4a017' }}>✓</span>
                <div>
                  <p className="font-semibold" style={{ color: '#1a0d3d' }}>
                    Session Recording
                  </p>
                  <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                    Your personal recording to revisit and deepen your insights
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0" style={{ color: '#d4a017' }}>✓</span>
                <div>
                  <p className="font-semibold" style={{ color: '#1a0d3d' }}>
                    Post-Session Integration Guide (15 min)
                  </p>
                  <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                    Personalized guidance on how to integrate your experience into daily life
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0" style={{ color: '#d4a017' }}>✓</span>
                <div>
                  <p className="font-semibold" style={{ color: '#1a0d3d' }}>
                    Follow-Up Support (30 days)
                  </p>
                  <p className="text-sm" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                    Email support for any questions arising after your session
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.open('https://calendly.com/rudrayogi/past-life-regression', '_blank')}
            className="w-full text-lg py-4 px-6 rounded-lg font-semibold transition-all duration-200 text-white hover:shadow-lg"
            style={{ backgroundColor: '#d4a017' }}
          >
            Book Your Session Now
          </motion.button>

          <p className="text-center text-sm mt-6" style={{ color: '#1a0d3d', opacity: 0.6 }}>
            Available via Zoom. Sessions run smoothly across all time zones.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(159, 122, 234, 0.2)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold mb-2" style={{ color: '#d4a017' }}>90 min</p>
              <p style={{ color: '#1a0d3d', opacity: 0.7 }}>Total Session Time</p>
            </div>
            <div>
              <p className="text-3xl font-bold mb-2" style={{ color: '#d4a017' }}>∞</p>
              <p style={{ color: '#1a0d3d', opacity: 0.7 }}>Lifetime Access to Recording</p>
            </div>
            <div>
              <p className="text-3xl font-bold mb-2" style={{ color: '#d4a017' }}>100%</p>
              <p style={{ color: '#1a0d3d', opacity: 0.7 }}>Satisfaction Guaranteed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
