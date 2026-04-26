import Hero from './components/hero'
import WhatIsPLR from './components/what-is-plr'
import SignsSection from './components/signs-section'
import HowItWorks from './components/how-it-works'
import Benefits from './components/benefits'
import AboutGuide from './components/about-guide'
import Testimonials from './components/testimonials'
import Pricing from './components/pricing'
import FAQ from './components/faq'
import FinalCTA from './components/final-cta'

export default function Home() {
  return (
    <main className="w-full" style={{ backgroundColor: '#f5f0ff' }}>
      <Hero />
      <WhatIsPLR />
      <SignsSection />
      <HowItWorks />
      <Benefits />
      <AboutGuide />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </main>
  )
}
