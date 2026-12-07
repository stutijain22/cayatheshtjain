import React from 'react'
import Home from './Home'
import KnowYourRA from './KnowYourRA'
import TestimonialsPage from './TestimonialsPage'
import FAQSection from './FAQSection'
import PricingSection from './PricingSection'
import ContactSection from './ContactSection'
import WhyUs from './WhyUs'
import { ScrollProgress, TrustTicker } from './LandingExtras'
import EcosystemSection from './EcosystemSection'

// The home page: every section, top to bottom.
export default function HomeContent() {
  return (
    <>
      <ScrollProgress />
      <Home />
      <TrustTicker />
      <KnowYourRA />
      <WhyUs />
      <PricingSection />
      <FAQSection />
      <TestimonialsPage />
      <EcosystemSection />
      <ContactSection />
    </>
  )
}
