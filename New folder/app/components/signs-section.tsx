'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function SignsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  const signs = [
    { title: 'Unexplained Fears', description: 'Deep phobias with no origin in this lifetime', icon: '😰' },
    { title: 'Recurring Dreams', description: 'Vivid dreams of unfamiliar times and places', icon: '🛏️' },
    { title: 'Instant Connections', description: 'Immediate familiarity with new people', icon: '🤝' },
    { title: 'Déjà Vu Moments', description: 'Frequent sense of "I\'ve been here before"', icon: '🔁' },
    { title: 'Emotional Patterns', description: 'Reactions that feel disproportionate to triggers', icon: '💭' },
    { title: 'Relationship Dynamics', description: 'Repeating patterns across different relationships', icon: '💕' },
  ]

  return (
    <section id="signs" className="py-24 px-4 sm:px-6 relative overflow-hidden" style={{ backgroundColor: '#f5f0ff' }}>
      {/* Background Image (subtle) */}
      <div className="absolute inset-0 opacity-5 z-0">
        <Image
          src="/images/signs-bg.jpg"
          alt="Spiritual energy"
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
            Signs You May Benefit from Past Life Regression
          </h2>
          <p className="section-subtitle">
            Recognize these patterns in your life? They may be echoes of your soul's unfinished journey.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {signs.map((sign, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="sacred-card group hover:border-sacred-gold/50"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {sign.icon}
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#6b46c1' }}>
                {sign.title}
              </h3>
              <p style={{ color: '#1a0d3d', opacity: 0.7 }}>
                {sign.description}
              </p>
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
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            These are not coincidences—they are your soul communicating with you. Past life regression provides the key to understanding and healing these patterns.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
