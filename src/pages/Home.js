import React from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Portfolio from '../components/Portfolio/Portfolio';
import Projects from '../components/Projects/Projects';
import TestimonialsCarousel from '../components/Testimonials/TestimonialsCarousel';
import CTASection from '../components/CTA/CTASection';
import Contact from '../components/Contact/Contact';

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Projects />
      <TestimonialsCarousel />
      <CTASection />
      <Contact />
    </>
  );
}

export default Home;