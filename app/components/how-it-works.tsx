'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function HowItWorks() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  const steps = [
    {
      num: '01',
      title: 'Consultation',
      description: 'Discuss your intentions, concerns, and what you hope to discover or heal through this regression.',
    },
    {
      num: '02',
      title: 'Deep Meditation',
      description: 'Enter a guided meditative state using breathing techniques and visualization rooted in Vedic practices.',
    },
    {
      num: '03',
      title: 'Regression Journey',
      description: 'Access memories and experiences from past lives. You remain aware and in control throughout.',
    },
    {
      num: '04',
      title: 'Integration & Healing',
      description: 'Receive guidance on how to integrate these insights into your present life for healing and growth.',
    },
  ]

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            How Your Regression Session Works
          </h2>
          <p className="section-subtitle">
            A 90-minute journey guided by Shri Rudrayogi, designed for your unique healing.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative"
            >
              {/* Connector line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-8 h-1" style={{ backgroundImage: 'linear-gradient(to right, #d4a017, transparent)' }}></div>
              )}

              <div className="sacred-card">
                <div className="text-5xl font-bold mb-3 opacity-30" style={{ color: '#d4a017' }}>
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#6b46c1' }}>
                  {step.title}
                </h3>
                <p style={{ color: '#1a0d3d', opacity: 0.7 }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Visual representation (if we wanted to add an image) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 rounded-xl overflow-hidden shadow-lg h-64 md:h-80 relative"
        >
          <Image
            src="/images/how-it-works-bg.jpg"
            alt="How it works visualization"
            fill
            className="object-cover"
            quality={80}
          />
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to top, rgba(45, 27, 105, 0.4), transparent)' }}></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-lg" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            Each session is personalized to your energy and intentions. <br className="hidden md:block" />
            <span className="font-semibold" style={{ color: '#6b46c1' }}>You are never forced.</span> You remain fully conscious and in control.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
