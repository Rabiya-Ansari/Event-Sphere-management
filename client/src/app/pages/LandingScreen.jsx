import React from 'react'
import Hero from '../blocks/Hero'
import Events from './Events'
import About from './About'
import HowItWorks from './HowItWork'
import Testimonials from './Testimonials'
import CtaSection from './CtaSection'



const LandingScreen = () => {
  return (
    <>
      <>
        <Hero />
        <About />
        <Events />
        <HowItWorks />
        <CtaSection />
        <Testimonials />
      </>
    </>
  )
}

export default LandingScreen