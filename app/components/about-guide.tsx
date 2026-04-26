'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutGuide() {
  return (
    <section id="about-guide" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            About Your Guide
          </h2>
          <p className="section-subtitle">
            Guided by a practitioner rooted in Vedic wisdom and dedicated to your soul's healing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image on the left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-lg h-80 md:h-96 relative"
          >
            <Image
              src="/images/what-is-plr-bg.jpg"
              alt="Shri Rudrayogi - Past Life Regression Guide"
              fill
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to top, rgba(45, 27, 105, 0.4), transparent)' }}></div>
          </motion.div>

          {/* Text on the right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-2" style={{ color: '#6b46c1' }}>
                  Shri Rudrayogi
                </h3>
                <p className="font-semibold text-lg mb-4" style={{ color: '#d4a017' }}>
                  Vedic Regression Facilitator & Spiritual Guide
                </p>
              </div>

              <p className="leading-relaxed text-lg" style={{ color: '#1a0d3d', opacity: 0.8 }}>
                With over a decade of practice in Vedic philosophy and consciousness work, Shri Rudrayogi specializes in guiding souls back through time to understand their karmic patterns and accelerate their spiritual evolution.
              </p>

              <p className="leading-relaxed text-lg" style={{ color: '#1a0d3d', opacity: 0.8 }}>
                Rooted in the ancient lineage of Vedic wisdom, his approach combines deep meditation, ancestral knowledge, and modern therapeutic understanding to create a safe, transformative space for each regression.
              </p>

              <div className="pt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-xl" style={{ color: '#d4a017' }}>✓</span>
                  <p style={{ color: '#1a0d3d', opacity: 0.8 }}><span className="font-semibold" style={{ color: '#6b46c1' }}>Certified in Vedic Studies</span> and consciousness disciplines</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl" style={{ color: '#d4a017' }}>✓</span>
                  <p style={{ color: '#1a0d3d', opacity: 0.8 }}><span className="font-semibold" style={{ color: '#6b46c1' }}>Trained in Regression Therapy</span> with focus on spiritual healing</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl" style={{ color: '#d4a017' }}>✓</span>
                  <p style={{ color: '#1a0d3d', opacity: 0.8 }}><span className="font-semibold" style={{ color: '#6b46c1' }}>1000+ successful sessions</span> with clients from 25+ countries</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl" style={{ color: '#d4a017' }}>✓</span>
                  <p style={{ color: '#1a0d3d', opacity: 0.8 }}><span className="font-semibold" style={{ color: '#6b46c1' }}>Dedicated to ethical practice</span> and non-judgemental guidance</p>
                </div>
              </div>

              <p className="italic pt-4" style={{ color: '#1a0d3d', opacity: 0.8, borderTop: '1px solid rgba(159, 122, 234, 0.3)' }}>
                "Your past is not your punishment. It is the canvas on which your soul chose to paint its lessons. Together, we read that canvas with compassion."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
