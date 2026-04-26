'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20" style={{ backgroundColor: '#f5f0ff' }}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Mystical cosmic portal"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(45, 27, 105, 0.6)' }}></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl mb-4 font-medium"
          style={{ color: '#9f7aea' }}
        >
          पूर्व जन्म की यात्रा — Past Life Journey
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white"
        >
          Discover Who You Were.
          <br />
          Understand Who You Are.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed text-white"
        >
          Journey through your past lives to heal present relationships, release deep fears, and gain karmic clarity. Guided by Shri Rudrayogi, rooted in Vedic wisdom.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => scrollToSection('pricing')}
            className="px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 text-white hover:shadow-lg"
            style={{ backgroundColor: '#d4a017' }}
          >
            Book a Session
          </button>

          <button
            onClick={() => scrollToSection('how-it-works')}
            className="px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 border-2"
            style={{ borderColor: '#6b46c1', color: '#6b46c1' }}
          >
            How It Works
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-sm md:text-base mt-8 text-white"
          style={{ opacity: 0.7 }}
        >
          90-minute sessions via Zoom | Pre-session consultation included
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-2xl"
        style={{ color: '#d4a017' }}
      >
        ↓
      </motion.div>
    </section>
  )
}
