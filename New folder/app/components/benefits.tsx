'use client'

import { motion } from 'framer-motion'

export default function Benefits() {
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

  const benefits = [
    {
      icon: '🔮',
      title: 'Karmic Clarity',
      description: 'Understand the soul lessons you came to learn and the patterns you came to break. Gain perspective on why certain relationships and challenges appear in your life.',
    },
    {
      icon: '🕊️',
      title: 'Release of Deep Fears',
      description: 'Phobias, anxiety, and trauma often have roots in past lives. Regression helps you identify and release these blocks at their source.',
    },
    {
      icon: '💖',
      title: 'Healed Relationships',
      description: 'Understand your soul contracts with key people in your life. Transform relationships from reactive patterns to conscious, healing connections.',
    },
  ]

  return (
    <section id="benefits" className="py-24 px-4 sm:px-6" style={{ backgroundColor: '#f5f0ff' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            The Transformative Benefits
          </h2>
          <p className="section-subtitle">
            What you gain from understanding your soul's journey across lifetimes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="sacred-card border-2 hover:border-sacred-gold/60 transition-colors"
              style={{ borderColor: 'rgba(212, 160, 23, 0.3)' }}
            >
              <div className="text-6xl mb-4">{benefit.icon}</div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#d4a017' }}>
                {benefit.title}
              </h3>
              <p className="leading-relaxed" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(159, 122, 234, 0.2)' }}
        >
          <p className="text-center text-lg leading-relaxed" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            Most clients report a profound shift in how they view their challenges, relationships, and life direction. <br className="hidden md:block" />
            <span className="font-semibold" style={{ color: '#6b46c1' }}>The transformation begins the moment you choose to look inward.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
