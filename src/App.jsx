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
import PageBanner from './components/PageBanner.jsx'
import ProductDetail from './components/ProductDetail.jsx'
import { solutions } from './data/solutions.js'
import './styles/global.css'
import './styles/components.css'

gsap.registerPlugin(ScrollTrigger)

const pageBanners = {
  '/about': {
    eyebrow: 'About UKANDA',
    title: 'Engineering Built',
    accentTitle: 'Around Your Process',
    description:
      'UKANDA develops customized software, electronic hardware, industrial automation, and specialized testing systems shaped around real operational requirements.',
    image: '/images/photo-1581092795360-fd1ca04f0952.jpg',
    imageAlt: 'UKANDA engineering workflow and industrial equipment',
    breadcrumb: 'About',
    primaryAction: { href: '#about', label: 'About UKANDA' },
    secondaryAction: { href: '#contact', label: 'Contact us' },
    scrollHref: '#about',
    scrollLabel: 'Discover our story',
    captionTitle: 'Practical industrial engineering',
    captionSubtitle: 'Software · Electronics · Testing',
    noteTitle: 'Built around requirements',
    noteSubtitle: 'Application-specific development',
  },
  '/products': {
    eyebrow: 'Products & Solutions',
    title: 'Purpose-Built',
    accentTitle: 'Engineering Systems',
    description:
      'Explore our customized software, embedded hardware, industrial automation, BMS testing, harness inspection, and traceability solutions.',
    image: '/images/photo-1518770660439-4636190af475.jpg',
    imageAlt: 'Electronic hardware and embedded control circuitry',
    breadcrumb: 'Products & Solutions',
    primaryAction: { href: '#solutions', label: 'Browse all solutions' },
    secondaryAction: { href: '#contact', label: 'Discuss a requirement' },
    scrollHref: '#solutions',
    scrollLabel: 'Explore solutions',
    captionTitle: 'Customized software & hardware',
    captionSubtitle: '08 core engineering solutions',
    noteTitle: 'Integrated end-to-end',
    noteSubtitle: 'From PCB & PLC to reporting UI',
  },
  '/industries': {
    eyebrow: 'Industries & Applications',
    title: 'Engineering for',
    accentTitle: 'Demanding Applications',
    description:
      'Supporting manufacturing lines, product and equipment testing, stores traceability, machine monitoring, battery systems, and harness inspection.',
    image: '/images/photo-1567789884554-0b844b597180.jpg',
    imageAlt: 'Industrial manufacturing and automation facility',
    breadcrumb: 'Industries',
    primaryAction: { href: '#industries', label: 'View applications' },
    secondaryAction: { href: '#contact', label: 'Talk to our team' },
    scrollHref: '#industries',
    scrollLabel: 'See applications',
    captionTitle: 'Tailored to plant workflows',
    captionSubtitle: 'Manufacturing · Testing · Traceability',
    noteTitle: 'Shop-floor ready',
    noteSubtitle: 'Reliable process visibility',
  },
  '/projects': {
    eyebrow: 'Project Showcase',
    title: 'Engineering Concepts',
    accentTitle: '& System Workflows',
    description:
      'Illustrative engineering setups demonstrating how UKANDA combines customized software, electronics, and testing hardware for industrial operations.',
    image: '/images/photo-1581092580497-e0d23cbdf1dc.jpg',
    imageAlt: 'Electrical control panel and industrial automation hardware',
    breadcrumb: 'Projects',
    primaryAction: { href: '#projects', label: 'Explore concepts' },
    secondaryAction: { href: '#contact', label: 'Plan a project' },
    scrollHref: '#projects',
    scrollLabel: 'View project concepts',
    captionTitle: 'Concept & workflow previews',
    captionSubtitle: 'BMS · Traceability · Monitoring',
    noteTitle: 'Custom project delivery',
    noteSubtitle: 'Designed around your setup',
  },
  '/images': {
    eyebrow: 'Image Gallery',
    title: 'Explore Our',
    accentTitle: 'Engineering Work',
    description:
      'Browse industrial automation, control panels, electronic hardware, testing systems, and manufacturing applications in one dedicated gallery.',
    image: '/images/photo-1581092795360-fd1ca04f0952.jpg',
    imageAlt: 'Industrial engineering and automation work',
    breadcrumb: 'Images',
    primaryAction: { href: '#images', label: 'View image gallery' },
    secondaryAction: { href: '/videos', label: 'Watch videos' },
    scrollHref: '#images',
    scrollLabel: 'Browse images',
    captionTitle: 'UKANDA image gallery',
    captionSubtitle: 'Automation · Hardware · Testing',
    noteTitle: 'Project media',
    noteSubtitle: 'Approved imagery coming soon',
  },
  '/videos': {
    eyebrow: 'Video Showcase',
    title: 'See Engineering',
    accentTitle: 'In Action',
    description:
      'Discover UKANDA capabilities through automation, control systems, and manufacturing application videos.',
    image: '/images/photo-1581092160562-40aa08e78837.jpg',
    imageAlt: 'Engineering system demonstration',
    breadcrumb: 'Videos',
    primaryAction: { href: '#videos', label: 'Watch videos' },
    secondaryAction: { href: '/images', label: 'View images' },
    scrollHref: '#videos',
    scrollLabel: 'Explore videos',
    captionTitle: 'UKANDA video showcase',
    captionSubtitle: 'Automation · Control · Manufacturing',
    noteTitle: 'Company videos',
    noteSubtitle: 'Approved footage coming soon',
  },
  '/contact': {
    eyebrow: 'Contact UKANDA',
    title: 'Let’s Talk About',
    accentTitle: 'Your Requirement',
    description:
      'Reach our engineering team in Chakan, Pune to discuss a customized software, electronic hardware, automation, or testing solution.',
    image: '/images/photo-1581092918056-0c4c3acd3789.jpg',
    imageAlt: 'Engineering equipment inspection and consultation',
    breadcrumb: 'Contact',
    primaryAction: { href: '#contact', label: 'Send an enquiry' },
    secondaryAction: { href: '/products', label: 'Explore solutions' },
    scrollHref: '#contact',
    scrollLabel: 'Go to contact form',
    captionTitle: 'UKANDA Electronics & Automation',
    captionSubtitle: 'Chakan, Pune · Maharashtra, India',
    noteTitle: 'Direct engineering support',
    noteSubtitle: 'Call, email, or send an enquiry',
  },
}

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const product = currentPath.startsWith('/products/')
    ? solutions.find((solution) => currentPath === `/products/${solution.slug}`)
    : null

  useEffect(() => {
    const pageTitle = product
      ? `${product.title} | UKANDA`
      : {
          '/': 'UKANDA | Customized Software, Hardware & Automation Solutions',
          '/home': 'UKANDA | Customized Software, Hardware & Automation Solutions',
          '/about': 'About UKANDA | Electronics & Automation',
          '/products': 'Products & Solutions | UKANDA',
          '/industries': 'Industries & Applications | UKANDA',
          '/projects': 'Projects | UKANDA',
          '/images': 'Images | UKANDA',
          '/videos': 'Videos | UKANDA',
          '/contact': 'Contact UKANDA | Electronics & Automation',
        }[currentPath] || 'Page not found | UKANDA'
    document.title = pageTitle
  }, [currentPath, product])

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

      const heroCopy = document.querySelector('.hero-copy')
      const heroVisual = document.querySelector('.hero-visual')
      const heroImage = document.querySelector('.hero-image')
      const heroSection = document.querySelector('.hero-section')

      if (heroCopy) {
        gsap.from(heroCopy, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'all',
        })
      }

      if (heroVisual) {
        gsap.from(heroVisual, {
          x: 32,
          opacity: 0,
          duration: 1,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'all',
        })
      }

      if (heroImage && heroSection) {
        gsap.to(heroImage, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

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

  let page
  if (currentPath === '/' || currentPath === '/home') {
    page = (
      <>
        <Hero />
        <About />
        <Solutions />
        <VideoShowcase />
        <ImageGallery />
        <Industries />
        <Projects />
        <WhyChooseUs />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/about') {
    page = (
      <>
        <PageBanner {...pageBanners['/about']} />
        <About />
        <ImageGallery />
        <WhyChooseUs />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/products') {
    page = (
      <>
        <PageBanner {...pageBanners['/products']} />
        <Solutions className="section-white" />
        <ImageGallery />
        <WhyChooseUs />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/industries') {
    page = (
      <>
        <PageBanner {...pageBanners['/industries']} />
        <Industries />
        <Solutions />
        <WhyChooseUs />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/projects') {
    page = (
      <>
        <PageBanner {...pageBanners['/projects']} />
        <Projects className="section-white" />
        <ImageGallery />
        <VideoShowcase />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/images') {
    page = (
      <>
        <PageBanner {...pageBanners['/images']} />
        <ImageGallery />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/videos') {
    page = (
      <>
        <PageBanner {...pageBanners['/videos']} />
        <VideoShowcase />
        <ContactCTA />
      </>
    )
  } else if (currentPath === '/contact') {
    page = (
      <>
        <PageBanner {...pageBanners['/contact']} />
        <ContactSection />
        <WhyChooseUs className="section-pale" />
        <ContactCTA />
      </>
    )
  } else if (product) {
    page = (
      <>
        <ProductDetail product={product} />
        <Solutions />
        <WhyChooseUs />
        <ContactCTA />
      </>
    )
  } else {
    page = (
      <>
        <PageBanner
          eyebrow="Page not found"
          title="We Couldn’t Find"
          accentTitle="That Page"
          description="The page you requested may have moved or does not exist. Explore our engineering solutions or return to the home page."
          image="/images/photo-1567789884554-0b844b597180.jpg"
          breadcrumb="404"
          primaryAction={{ href: '/', label: 'Return to home' }}
          secondaryAction={{ href: '/products', label: 'Browse solutions' }}
        />
        <ContactCTA />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>{page}</main>
      <Footer />
    </>
  )
}

export default App
