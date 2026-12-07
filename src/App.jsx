import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Solutions from './components/Solutions.jsx'
import VideoShowcase from './components/VideoShowcase.jsx'
import ImageGallery from './components/ImageGallery.jsx'
import Industries from './components/Industries.jsx'
import Projects from './components/Projects.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import ContactCTA from './components/ContactCTA.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'
import './styles/global.css'
import './styles/components.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis
    let lenisTicker

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
      })

      lenis.on('scroll', ScrollTrigger.update)
      lenisTicker = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(lenisTicker)
      gsap.ticker.lagSmoothing(0)
    }

    const context = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.hero-copy', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'all',
      })

      gsap.from('.hero-visual', {
        x: 32,
        opacity: 0,
        duration: 1,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'all',
      })

      gsap.to('.hero-image', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.utils.toArray(
        '.section-heading, .about-copy, .solution-card, .industry-card, .project-card',
      ).forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        })
      })
    })

    return () => {
      context.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      if (lenis) {
        if (lenisTicker) gsap.ticker.remove(lenisTicker)
        lenis.destroy()
      }
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Solutions />
        <VideoShowcase />
        <ImageGallery />
        <Industries />
        <Projects />
        <WhyChooseUs />
        <ContactCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
