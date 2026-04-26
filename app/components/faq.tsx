'use client'

import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function FAQ() {
  const faqs = [
    {
      question: 'Is past life regression safe? Will I get stuck?',
      answer: 'Yes, it is completely safe. You remain conscious and in control throughout the session. Many people compare it to a lucid dream. You can open your eyes or stop at any moment. There\'s no risk of getting "stuck"—you\'ll naturally return to your waking state at the end of the session.',
    },
    {
      question: 'Do I need to believe in past lives for this to work?',
      answer: 'Not at all. Whether you view past lives as literal memories or as metaphorical access to your subconscious mind, the healing is real. Many skeptics have profound breakthroughs. What matters is your openness to the experience.',
    },
    {
      question: 'Will I remember what I experience?',
      answer: 'Most clients have vivid memories of their regression. Some remember fragments, like scenes from a movie. You\'ll also receive a recording of the session to revisit. Shri Rudrayogi guides the experience with clear guidance, so you\'ll retain clarity throughout.',
    },
    {
      question: 'I\'ve never meditated before. Will this work for me?',
      answer: 'Absolutely. You don\'t need prior meditation experience. Shri Rudrayogi guides you through every step, including relaxation and visualization. Even those who have never meditated often find it easier to enter the regression state because the process is so gently guided.',
    },
    {
      question: 'Is this against any religion or spiritual path?',
      answer: 'Past life regression complements most spiritual paths and religions. It\'s rooted in Vedic philosophy but is purely exploratory and non-dogmatic. Many clients integrate it with their existing faith without conflict. This is about understanding your soul, not replacing your beliefs.',
    },
    {
      question: 'Who should not do past life regression?',
      answer: 'While regression is generally safe, those currently in acute mental health crises, severe dissociation, or unmedicated psychosis may want to wait. Pregnant women can participate, though comfort is important. If you have concerns about your mental health, a brief pre-session chat with Shri Rudrayogi can clarify if it\'s right for you.',
    },
  ]

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle">
            Everything you need to know before your regression journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="sacred-card border-2 hover:border-sacred-lavender/60 transition-colors data-[state=open]:border-sacred-gold/50"
                style={{ borderColor: 'rgba(159, 122, 234, 0.3)' }}
              >
                <AccordionTrigger className="text-left font-semibold hover:transition-colors [&[data-state=open]>svg]:rotate-180" style={{ color: '#6b46c1' }}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed pt-4" style={{ color: '#1a0d3d', opacity: 0.8 }}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 rounded-xl border" style={{ backgroundColor: '#f5f0ff', borderColor: 'rgba(159, 122, 234, 0.2)' }}
        >
          <p className="text-lg mb-4" style={{ color: '#1a0d3d', opacity: 0.8 }}>
            Have a question not answered here?
          </p>
          <p style={{ color: '#1a0d3d', opacity: 0.7 }}>
            Feel free to reach out via email before booking, or ask during your pre-session consultation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
