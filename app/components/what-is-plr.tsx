'use client'

import { motion } from 'framer-motion'

export default function WhatIsPLR() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const cards = [
    {
      title: 'What It Is',
      description: 'Past life regression is a guided meditation that helps you access memories and experiences from your previous incarnations, rooted in the Vedic concept of atman—the eternal soul.',
      icon: '🌙',
    },
    {
      title: 'What Happens',
      description: 'Through deep relaxation and guided visualization, you enter an altered state where your subconscious reveals fragments of past lives. No hypnosis, no force—only gentle exploration.',
      icon: '✨',
    },
    {
      title: 'What You Experience',
      description: 'Clarity on recurring patterns, healing of unresolved relationships, understanding of karmic lessons, and a profound sense of continuity with your eternal self.',
      icon: '💫',
    },
  ]

  return (
    <section id="what-is-plr" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            What Is Past Life Regression?
          </h2>
          <p className="section-subtitle">
            Understand the ancient Vedic practice that bridges your present challenges with infinite wisdom from your soul's journey.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="sacred-card"
            >
              <div className="text-5xl mb-4">{card.icon}</div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#6b46c1' }}>
                {card.title}
              </h3>
              <p className="leading-relaxed" style={{ color: '#1a0d3d', opacity: 0.7 }}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-xl border"
          style={{ backgroundColor: 'rgba(159, 122, 234, 0.1)', borderColor: 'rgba(159, 122, 234, 0.3)' }}
        >
          <p className="text-center text-lg leading-relaxed" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            The foundation is <span className="font-semibold" style={{ color: '#6b46c1' }}>Vedic philosophy</span>: your <span className="font-semibold">atman</span> (soul) transcends a single lifetime. By accessing these memories, you recognize karmic patterns and choose healing over repetition.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
